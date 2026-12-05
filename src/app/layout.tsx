import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: "Aryan Dandwekar · AI Engineer",
  description:
    "Aryan Dandwekar is an AI Engineer and MS AI student at San José State University building generative audio, multi-agent RAG and computer vision systems.",
  openGraph: {
    title: "Aryan Dandwekar · AI Engineer",
    description: "Generative AI, audio ML, multi-agent RAG and computer vision. MS AI @ SJSU.",
    images: ["/images/aryan.webp"],
    type: "website",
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
