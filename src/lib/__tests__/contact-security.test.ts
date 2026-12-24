import { beforeEach, describe, expect, test } from "bun:test";
import {
  checkMemoryRateLimit,
  resetMemoryRateLimiterForTests,
} from "../rate-limit";
import {
  contactPayloadSchema,
  escapeHtml,
  isAllowedOrigin,
  isBotSubmission,
  isValidRecruiterContact,
  sanitizeText,
} from "../validators";

describe("contact security validators", () => {
  test("isAllowedOrigin accepts configured prod origin and rejects spoofed origins", () => {
    expect(
      isAllowedOrigin(
        "https://arjunior.my.id",
        "https://arjunior.my.id",
        "production",
      ),
    ).toBe(true);
    expect(
      isAllowedOrigin(
        "https://www.arjunior.my.id",
        "https://arjunior.my.id",
        "production",
      ),
    ).toBe(true);
    expect(
      isAllowedOrigin(
        "https://arjunior-preview.vercel.app",
        "https://arjunior.my.id",
        "production",
        ["arjunior-preview.vercel.app"],
      ),
    ).toBe(true);
    expect(
      isAllowedOrigin(
        "https://arjunior.web.id",
        "https://arjunior.my.id",
        "production",
      ),
    ).toBe(false);
    expect(
      isAllowedOrigin(
        "https://arjunior.my.id.evil.example",
        "https://arjunior.my.id",
        "production",
      ),
    ).toBe(false);
    expect(
      isAllowedOrigin(
        "http://localhost:3000",
        "https://arjunior.my.id",
        "production",
      ),
    ).toBe(false);
    expect(
      isAllowedOrigin(
        "http://localhost:3000",
        "https://arjunior.my.id",
        "development",
      ),
    ).toBe(true);
    expect(isAllowedOrigin(null, "https://arjunior.my.id", "development")).toBe(
      false,
    );
  });

  test("isBotSubmission catches honeypot, rapid submit, and future timestamps", () => {
    const now = 1_700_000_000_000;
    expect(isBotSubmission("https://spam.example", now - 5000, now)).toBe(true);
    expect(isBotSubmission("", now - 1500, now)).toBe(true);
    expect(isBotSubmission("", now + 10_000, now)).toBe(true);
    expect(isBotSubmission("", now - 3000, now)).toBe(false);
  });

  test("sanitizeText strips HTML tags and control characters while keeping newlines", () => {
    expect(sanitizeText("<b>Halo</b>\u0000\nDunia")).toBe("Halo\nDunia");
    expect(escapeHtml("<script>\"a\"&'b'</script>")).toBe(
      "&lt;script&gt;&quot;a&quot;&amp;&#39;b&#39;&lt;/script&gt;",
    );
  });

  test("isValidRecruiterContact accepts valid emails and phone numbers, rejects junk", () => {
    expect(isValidRecruiterContact("hr@perusahaan.com")).toBe(true);
    expect(isValidRecruiterContact("081234567890")).toBe(true);
    expect(isValidRecruiterContact("+62 812-3456-7890")).toBe(true);
    expect(isValidRecruiterContact("628123456789")).toBe(true);
    expect(isValidRecruiterContact("abc")).toBe(false);
    expect(isValidRecruiterContact("not-an-email")).toBe(false);
    expect(isValidRecruiterContact("12345")).toBe(false);
  });

  test("contactPayloadSchema enforces strict keys, contact format, and max lengths", () => {
    const valid = contactPayloadSchema.safeParse({
      name: "Budi, PT Maju",
      contact: "hr@example.com",
      purpose: "cv_request",
      message: "Mohon kirimkan CV.",
      website_url: "",
      started_at: 1_700_000_000_000,
    });
    expect(valid.success).toBe(true);

    const extraKey = contactPayloadSchema.safeParse({
      name: "Budi",
      contact: "hr@example.com",
      purpose: "cv_request",
      started_at: 1_700_000_000_000,
      unexpected: true,
    });
    expect(extraKey.success).toBe(false);

    const tooLong = contactPayloadSchema.safeParse({
      name: "a".repeat(101),
      contact: "hr@example.com",
      purpose: "cv_request",
      started_at: 1_700_000_000_000,
    });
    expect(tooLong.success).toBe(false);
  });
});

describe("contact rate limiter fallback", () => {
  beforeEach(() => {
    resetMemoryRateLimiterForTests();
  });

  test("enforces 3 requests per hour per IP", () => {
    const t0 = 1_700_000_000_000;
    expect(checkMemoryRateLimit("1.1.1.1", t0).allowed).toBe(true);
    expect(checkMemoryRateLimit("1.1.1.1", t0 + 1000).allowed).toBe(true);
    expect(checkMemoryRateLimit("1.1.1.1", t0 + 2000).allowed).toBe(true);

    const fourth = checkMemoryRateLimit("1.1.1.1", t0 + 3000);
    expect(fourth.allowed).toBe(false);
    expect(fourth.reason).toBe("ip");

    // Different IP still allowed
    expect(checkMemoryRateLimit("2.2.2.2", t0 + 4000).allowed).toBe(true);
  });

  test("enforces global circuit breaker of 15 requests per hour", () => {
    const t0 = 1_700_000_000_000;
    for (let i = 0; i < 15; i++) {
      expect(checkMemoryRateLimit(`10.0.0.${i}`, t0 + i * 100).allowed).toBe(
        true,
      );
    }
    const sixteenth = checkMemoryRateLimit("10.0.0.99", t0 + 2000);
    expect(sixteenth.allowed).toBe(false);
    expect(sixteenth.reason).toBe("global");
  });
});
