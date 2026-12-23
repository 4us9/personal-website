import type { Metadata } from "next";
import { Fugaz_One, Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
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

// Fugaz One draws "f" with a loop below the line, so that one letter comes from Kanit Bold Italic.
// The file holds only "f". A fallback font here would take over every other letter.
const kanitF = localFont({
  src: "./fonts/kanit-f.woff2",
  weight: "400",
  variable: "--font-kanit-f",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+66" }],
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
      className={`${geistSans.variable} ${geistMono.variable} ${fugaz.variable} ${kanitF.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
