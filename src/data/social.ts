export type SocialPlatform = "instagram" | "tiktok";

export interface SocialLinkItem {
  id: SocialPlatform;
  label: string;
  href: string | null;
}

function parseSafeHttpsUrl(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

/**
 * Privacy-by-Design: Only Instagram and TikTok may be exposed publicly.
 * TODO: Set NEXT_PUBLIC_INSTAGRAM_URL and NEXT_PUBLIC_TIKTOK_URL in Vercel env.
 */
export function getPublicSocialLinks(): SocialLinkItem[] {
  return [
    {
      id: "instagram",
      label: "Instagram",
      href: parseSafeHttpsUrl(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    },
    {
      id: "tiktok",
      label: "TikTok",
      href: parseSafeHttpsUrl(process.env.NEXT_PUBLIC_TIKTOK_URL),
    },
  ];
}
