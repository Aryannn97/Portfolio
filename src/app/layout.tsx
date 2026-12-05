import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

const SITE = "https://aryan-dandwekar-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  alternates: { canonical: "/" },
  authors: [{ name: "Aryan Dandwekar", url: "https://www.linkedin.com/in/aryandandwekar/" }],
  creator: "Aryan Dandwekar",
  publisher: "Aryan Dandwekar",
  title: "Aryan Dandwekar · AI Engineer",
  description:
    "Aryan Dandwekar is an AI Engineer and MS AI student at San José State University building generative audio, multi-agent RAG and computer vision systems.",
  openGraph: {
    title: "Aryan Dandwekar · AI Engineer",
    description: "Real-Time Voice Cloning, Computer Vision, Multi-Agent RAG and Reinforcement Learning. Ask my AI anything. MS AI @ SJSU.",
    url: SITE,
    siteName: "Aryan Dandwekar",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Aryan Dandwekar · AI Engineer portfolio" }],
    type: "article",
    publishedTime: "2026-12-05T00:00:00.000Z",
    authors: ["https://www.linkedin.com/in/aryandandwekar/"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aryan Dandwekar · AI Engineer",
    description: "Real-Time Voice Cloning, Computer Vision, Multi-Agent RAG and Reinforcement Learning. Ask my AI anything.",
    images: ["/og.png"],
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#0a0e1a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable} ${jetbrains.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
