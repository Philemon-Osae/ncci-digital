import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import "./pages.css";

const headingFont = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading-loaded",
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body-loaded",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#087AA8",
};

export const metadata: Metadata = {
  title: {
    default: "New Creation Chapel International | NCCI",
    template: "%s | NCCI",
  },
  description:
    "Welcome to New Creation Chapel International. Discover our church, ministries, sermons, events and opportunities to grow in Christ.",
  applicationName: "NCCI Digital",
  keywords: [
    "New Creation Chapel International",
    "NCCI",
    "Church in Accra",
    "Christian Ministry",
    "Tesano Church",
  ],
  openGraph: {
    title: "New Creation Chapel International",
    description:
      "A place of worship, spiritual growth, fellowship and transformation.",
    type: "website",
    locale: "en_GH",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}