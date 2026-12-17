import type { Metadata, Viewport } from "next";
import "./globals.css";
import { withBase } from "@/lib/site-path";

export const metadata: Metadata = {
  metadataBase: undefined,
  title: "Kirthiggan Saravanan | AI Undergraduate & Aspiring AI Engineer",
  description:
    "Portfolio of Kirthiggan Saravanan, a final-year Bachelor of Artificial Intelligence (Honours) student at Universiti Teknologi Malaysia. Computer vision, machine learning and IoT projects, achievements and contact details.",
  keywords: ["Kirthiggan Saravanan", "AI engineer", "computer vision", "machine learning", "IoT", "UTM", "portfolio"],
  authors: [{ name: "Kirthiggan Saravanan" }],
  openGraph: {
    title: "Kirthiggan Saravanan | AI Undergraduate & Aspiring AI Engineer",
    description: "Building practical AI systems, from model to working prototype.",
    type: "website",
  },
  icons: {
    icon: withBase("/favicon.svg"),
    shortcut: withBase("/favicon.svg"),
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0d13",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
