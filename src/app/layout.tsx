import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://arjunior.my.id";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#09090B" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Arjunior | Spesialis Operasional, Administrasi & Digital",
  description:
    "Portofolio profesional Arjunior dari Bekasi, Indonesia. Spesialis operasional, administrasi, dan promosi digital dengan nilai tambah pengembangan sistem internal lintas platform.",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Arjunior | Spesialis Operasional, Administrasi & Digital",
    description:
      "Portofolio profesional Arjunior. Spesialis operasional, administrasi, dan promosi digital dengan kemampuan rekayasa sistem internal (Web, Desktop, Android).",
    images: [
      {
        url: "/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Arjunior Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arjunior | Spesialis Operasional, Administrasi & Digital",
    description:
      "Portofolio profesional Arjunior. Spesialis operasional, administrasi, dan promosi digital dengan nilai tambah pengembangan sistem internal.",
    images: ["/images/og-image.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-dvh bg-bg text-fg antialiased">
        <a href="#main-content" className="skip-link">
          Langsung ke konten utama
        </a>
        <AppProviders>{children}</AppProviders>
        <Analytics />
      </body>
    </html>
  );
}
