import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Mohamed Lehdhane | Cybersecurity & Digital Trust Engineering Student",
  description:
    "Portfolio of Mohamed Lehdhane, a cybersecurity and digital trust engineering student focused on network security, cyber defense, and secure software.",
  openGraph: {
    title: "Mohamed Lehdhane | Cybersecurity & Digital Trust",
    description:
      "Explore Mohamed Lehdhane's cybersecurity, software engineering, and network security work.",
    type: "website",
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
        {children}
      </body>
    </html>
  );
}
