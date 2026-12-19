import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import {
  PERSON_NAME,
  SITE_URL,
} from "./site-config";
import { LanguageProvider } from "./i18n/LanguageProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${PERSON_NAME} | Cybersecurity & Digital Trust Engineering Student`,
  description:
    "Mohamed Lehdhane studies Cybersecurity & Digital Trust engineering at ENSAJ, with a focus on networking and information security. Explore his projects and technical skills.",
  keywords: [
    PERSON_NAME,
    "Cybersecurity",
    "Digital Trust",
    "ENSAJ",
    "Networking",
    "Information Security",
    "Cyber Defense",
    "Engineering Student",
    "Projects",
    "Technical Skills",
  ],
  authors: [{ name: PERSON_NAME, url: SITE_URL }],
  creator: PERSON_NAME,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${PERSON_NAME} | Cybersecurity & Digital Trust Engineering Student`,
    description:
      "Cybersecurity & Digital Trust engineering student at ENSAJ. Explore Mohamed Lehdhane's networking, information security projects, and technical skills.",
    type: "website",
    url: SITE_URL,
    siteName: PERSON_NAME,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${PERSON_NAME} — Cybersecurity & Digital Trust, ENSAJ`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PERSON_NAME} | Cybersecurity & Digital Trust Engineering Student`,
    description:
      "Cybersecurity & Digital Trust engineering student at ENSAJ. Explore projects, networking, and information security.",
    images: [
      {
        url: "/opengraph-image",
        alt: `${PERSON_NAME} — Cybersecurity & Digital Trust, ENSAJ`,
      },
    ],
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0A0A0A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
