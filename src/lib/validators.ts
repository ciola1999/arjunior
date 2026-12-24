import { z } from "zod";

export const CONTACT_PURPOSES = [
  "cv_request",
  "job_offer",
  "tech_discussion",
] as const;

export type ContactPurpose = (typeof CONTACT_PURPOSES)[number];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^(08\d{8,12}|(\+?62)8\d{8,12}|\+\d{9,15})$/;

export function isValidRecruiterContact(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 100) return false;
  if (EMAIL_RE.test(trimmed)) return true;
  const compactPhone = trimmed.replaceAll(/[\s\-().]/g, "");
  return PHONE_RE.test(compactPhone);
}

export const contactPayloadSchema = z
  .object({
    name: z.string().trim().min(2).max(100),
    contact: z.string().trim().min(3).max(100).refine(isValidRecruiterContact, {
      message: "Invalid email or WhatsApp number",
    }),
    purpose: z.enum(CONTACT_PURPOSES),
    message: z.string().trim().max(1000).optional().default(""),
    turnstileToken: z.string().trim().max(2048).optional().default(""),
    website_url: z.string().max(200).optional().default(""),
    started_at: z.number().finite(),
  })
  .strict();

export type ContactPayload = z.infer<typeof contactPayloadSchema>;

/**
 * Strips HTML tags and non-printable control characters while keeping newlines.
 */
export function sanitizeText(value: string): string {
  let stripped = "";
  let inTag = false;
  for (let i = 0; i < value.length; i++) {
    const ch = value[i];
    if (ch === "<") {
      inTag = true;
      continue;
    }
    if (ch === ">" && inTag) {
      inTag = false;
      continue;
    }
    if (inTag) continue;
    const code = ch.charCodeAt(0);
    if (
      code === 9 ||
      code === 10 ||
      code === 13 ||
      (code >= 32 && code !== 127)
    ) {
      stripped += ch;
    }
  }
  return stripped.trim();
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function normalizeOrigin(raw: string | undefined): string | null {
  if (!raw) return null;
  try {
    return new URL(raw).origin;
  } catch {
    return null;
  }
}

export function isAllowedOrigin(
  originHeader: string | null,
  siteUrl: string | undefined,
  nodeEnv: string | undefined,
  extraAllowedHosts: Array<string | undefined> = [],
): boolean {
  if (!originHeader) return false;
  const parsedOrigin = normalizeOrigin(originHeader);
  if (!parsedOrigin) return false;

  const allowed = new Set<string>([
    "https://arjunior.my.id",
    "https://www.arjunior.my.id",
  ]);
  const primaryOrigin = normalizeOrigin(siteUrl);
  if (primaryOrigin) {
    allowed.add(primaryOrigin);
    try {
      const parsed = new URL(primaryOrigin);
      if (parsed.protocol === "https:") {
        if (parsed.hostname.startsWith("www.")) {
          allowed.add(`https://${parsed.hostname.slice(4)}`);
        } else {
          allowed.add(`https://www.${parsed.hostname}`);
        }
      }
    } catch {
      // Ignore malformed siteUrl
    }
  }

  for (const host of extraAllowedHosts) {
    const trimmed = host?.trim();
    if (!trimmed) continue;
    const withProtocol =
      trimmed.startsWith("http://") || trimmed.startsWith("https://")
        ? trimmed
        : `https://${trimmed}`;
    const normalized = normalizeOrigin(withProtocol);
    if (normalized) allowed.add(normalized);
  }

  if (nodeEnv !== "production") {
    allowed.add("http://localhost:3000");
    allowed.add("http://127.0.0.1:3000");
  }

  return allowed.has(parsedOrigin);
}

export const MIN_FILL_DURATION_MS = 2000;

export function isBotSubmission(
  websiteUrl: string | undefined,
  startedAt: number,
  nowMs: number = Date.now(),
): boolean {
  if (typeof websiteUrl === "string" && websiteUrl.trim().length > 0) {
    return true;
  }
  if (!Number.isFinite(startedAt) || startedAt <= 0) {
    return true;
  }
  if (startedAt > nowMs + 5000) {
    return true;
  }
  return nowMs - startedAt < MIN_FILL_DURATION_MS;
}

export function getPurposeLabelId(purpose: ContactPurpose): string {
  switch (purpose) {
    case "cv_request":
      return "Permintaan CV";
    case "job_offer":
      return "Tawaran Kerja";
    case "tech_discussion":
      return "Diskusi Teknis";
  }
}
