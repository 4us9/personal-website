import type { Metadata } from "next";
import { Fugaz_One, Geist, Geist_Mono } from "next/font/google";
import { metadata as site } from "@/content/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fugaz = Fugaz_One({
  weight: "400",
  variable: "--font-fugaz",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: {
    type: "website",
    url: "/",
    title: site.title,
    description: site.description,
    images: [site.image],
  },
  twitter: {
    card: "summary",
    title: site.title,
    description: site.description,
    images: [site.image],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // One Sec adds an attribute to <html> before React hydrates.
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${fugaz.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
