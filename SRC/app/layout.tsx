
import type { Metadata } from "next";
import "./globals.css";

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
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
