import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  checkContactRateLimit,
  checkMemoryRateLimit,
  extractClientIp,
} from "@/lib/rate-limit";
import {
  contactPayloadSchema,
  escapeHtml,
  getPurposeLabelId,
  isAllowedOrigin,
  isBotSubmission,
  sanitizeText,
} from "@/lib/validators";

const RELAY_TIMEOUT_MS = 8000;

async function verifyTurnstile(
  token: string,
  remoteIp: string,
): Promise<{ ok: boolean; skipped?: boolean }> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    // Allow skipping Turnstile only in non-production local environments.
    if (process.env.NODE_ENV !== "production") {
      return { ok: true, skipped: true };
    }
    return { ok: false };
  }

  if (!token) {
    return { ok: false };
  }

  try {
    const body = new URLSearchParams({
      secret,
      response: token,
    });
    if (remoteIp && remoteIp !== "unknown") {
      body.set("remoteip", remoteIp);
    }
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
        signal: AbortSignal.timeout(RELAY_TIMEOUT_MS),
      },
    );
    if (!res.ok) {
      console.error("[contact] turnstile siteverify HTTP", res.status);
      return { ok: false };
    }
    const data = (await res.json()) as {
      success?: boolean;
      "error-codes"?: string[];
    };
    if (data.success !== true) {
      console.error(
        "[contact] turnstile rejected:",
        data["error-codes"] ?? "unknown",
      );
      return { ok: false };
    }
    return { ok: true };
  } catch (err) {
    console.error("[contact] turnstile fetch error:", err);
    return { ok: false };
  }
}

type RelayOutcome = { status: "sent" } | { status: "skipped" };

async function sendEmailViaResend(params: {
  name: string;
  contact: string;
  purposeLabel: string;
  message: string;
  ip: string;
}): Promise<RelayOutcome> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  if (!apiKey || !from || !to) {
    return { status: "skipped" };
  }

  const resend = new Resend(apiKey);
  const safeName = escapeHtml(params.name);
  const safeContact = escapeHtml(params.contact);
  const safePurpose = escapeHtml(params.purposeLabel);
  const safeMessage = params.message
    ? escapeHtml(params.message).replaceAll("\n", "<br />")
    : "<em>(tidak ada pesan tambahan)</em>";
  const safeIp = escapeHtml(params.ip);

  // Strictly no auto-reply to sender; Arjunior replies manually to control CV distribution.
  const { error } = await resend.emails.send({
    from,
    to,
    subject: `[arjunior.my.id] ${params.purposeLabel} - ${params.name}`,
    html: [
      "<h2>Permintaan Baru dari Portofolio arjunior.my.id</h2>",
      `<p><strong>Nama &amp; Instansi:</strong> ${safeName}</p>`,
      `<p><strong>Kontak Balasan:</strong> ${safeContact}</p>`,
      `<p><strong>Keperluan:</strong> ${safePurpose}</p>`,
      `<p><strong>Pesan:</strong><br />${safeMessage}</p>`,
      `<hr /><p><small>IP pengirim: ${safeIp}</small></p>`,
    ].join("\n"),
  });

  if (error) {
    throw new Error(`Resend error: ${error.message}`);
  }

  return { status: "sent" };
}

async function sendTelegramNotification(
  plainText: string,
): Promise<RelayOutcome> {
  const rawToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!rawToken || !chatId) {
    return { status: "skipped" };
  }

  // Strip accidental "bot" prefix if pasted directly from a URL
  const token = rawToken.replace(/^bot/i, "");

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: plainText,
      disable_web_page_preview: true,
    }),
    signal: AbortSignal.timeout(RELAY_TIMEOUT_MS),
  });

  if (!res.ok) {
    const errBody = (await res.json().catch(() => null)) as {
      description?: string;
    } | null;
    throw new Error(
      `Telegram HTTP ${res.status}: ${errBody?.description ?? "unknown"}`,
    );
  }
  return { status: "sent" };
}

async function sendFonnteNotification(
  plainText: string,
): Promise<RelayOutcome> {
  const token = process.env.FONNTE_TOKEN?.trim();
  const rawTarget = process.env.FONNTE_TARGET_NUMBER?.trim();
  if (!token || !rawTarget) {
    return { status: "skipped" };
  }

  const target = rawTarget.replaceAll(/[^\d]/g, "");
  const formBody = new URLSearchParams({
    target,
    message: plainText,
    countryCode: "62",
  });

  const res = await fetch("https://api.fonnte.com/send", {
    method: "POST",
    headers: {
      Authorization: token,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: formBody,
    signal: AbortSignal.timeout(RELAY_TIMEOUT_MS),
  });

  if (!res.ok) {
    throw new Error(`Fonnte HTTP ${res.status}`);
  }
  const data = (await res.json().catch(() => null)) as {
    status?: boolean;
    reason?: string;
  } | null;
  if (data && data.status === false) {
    throw new Error(`Fonnte rejected: ${data.reason ?? "unknown"}`);
  }
  return { status: "sent" };
}

export async function POST(request: Request) {
  // Layer 1: Origin Check
  const origin = request.headers.get("origin");
  if (
    !isAllowedOrigin(
      origin,
      process.env.NEXT_PUBLIC_SITE_URL,
      process.env.NODE_ENV,
      [
        process.env.VERCEL_URL,
        process.env.VERCEL_BRANCH_URL,
        process.env.VERCEL_PROJECT_PRODUCTION_URL,
      ],
    )
  ) {
    console.error("[contact] forbidden origin:", origin);
    return NextResponse.json(
      { ok: false, error: "Forbidden origin" },
      { status: 403 },
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload" },
      { status: 400 },
    );
  }

  // Layer 2: Honeypot & Timing Check (return fake 200 OK without triggering notifications)
  const rawRecord =
    rawBody && typeof rawBody === "object"
      ? (rawBody as Record<string, unknown>)
      : {};
  const honeypot =
    typeof rawRecord.website_url === "string" ? rawRecord.website_url : "";
  const startedAt =
    typeof rawRecord.started_at === "number" ? rawRecord.started_at : 0;

  if (isBotSubmission(honeypot, startedAt)) {
    return NextResponse.json({ ok: true, id: "accepted" }, { status: 200 });
  }

  // Layer 3: Strict Zod Validation & Sanitization
  const parsed = contactPayloadSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed",
        fields: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const clientIp = extractClientIp(request);

  // Layer 4: Cloudflare Turnstile Verification
  const turnstileResult = await verifyTurnstile(
    parsed.data.turnstileToken,
    clientIp,
  );
  if (!turnstileResult.ok) {
    return NextResponse.json(
      { ok: false, error: "Security verification failed" },
      { status: 400 },
    );
  }

  // Layer 5: Distributed Rate Limiting (Per-IP 3/hr & Global Circuit Breaker 15/hr)
  let rateLimit: Awaited<ReturnType<typeof checkContactRateLimit>>;
  try {
    rateLimit = await checkContactRateLimit(clientIp);
  } catch (err) {
    console.error(
      "[contact] upstash rate-limit error, using fallback:",
      err instanceof Error ? err.message : "unknown",
    );
    rateLimit = checkMemoryRateLimit(clientIp);
  }
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests" },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      },
    );
  }

  const cleanName = sanitizeText(parsed.data.name);
  const cleanContact = sanitizeText(parsed.data.contact);
  const cleanMessage = sanitizeText(parsed.data.message);
  const purposeLabel = getPurposeLabelId(parsed.data.purpose);

  const plainText = [
    "Permintaan Baru | arjunior.my.id",
    `Keperluan: ${purposeLabel}`,
    `Nama & Instansi: ${cleanName}`,
    `Kontak Balasan: ${cleanContact}`,
    `Pesan: ${cleanMessage || "(tidak ada pesan tambahan)"}`,
    `IP: ${clientIp}`,
  ].join("\n");

  const results = await Promise.allSettled([
    sendEmailViaResend({
      name: cleanName,
      contact: cleanContact,
      purposeLabel,
      message: cleanMessage,
      ip: clientIp,
    }),
    sendTelegramNotification(plainText),
    sendFonnteNotification(plainText),
  ]);

  const channelNames = ["resend", "telegram", "fonnte"] as const;
  const summary: Record<string, string> = {};
  results.forEach((result, idx) => {
    const name = channelNames[idx];
    if (result.status === "fulfilled") {
      summary[name] = result.value.status;
    } else {
      summary[name] = "failed";
      const msg =
        result.reason instanceof Error
          ? result.reason.message
          : "unknown error";
      console.error(`[contact] channel ${name} failed:`, msg);
    }
  });
  console.info("[contact] relay summary:", summary);

  const sentCount = results.filter(
    (r) => r.status === "fulfilled" && r.value.status === "sent",
  ).length;
  const rejectedCount = results.filter((r) => r.status === "rejected").length;

  if (sentCount > 0) {
    return NextResponse.json({ ok: true, id: "delivered" }, { status: 200 });
  }

  if (rejectedCount > 0) {
    return NextResponse.json(
      { ok: false, error: "Notification relay unavailable" },
      { status: 502 },
    );
  }

  // All channels skipped (no env credentials configured)
  if (process.env.NODE_ENV !== "production") {
    return NextResponse.json({ ok: true, id: "dev-dry-run" }, { status: 200 });
  }

  console.error("[contact] no notification channels configured in production");
  return NextResponse.json(
    { ok: false, error: "Notification channels not configured" },
    { status: 503 },
  );
}
