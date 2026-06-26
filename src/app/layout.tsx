import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "OmniFlow AI | Enterprise AI-Driven Data Automation Platform",
  description: "Automate your data pipeline with AI. Seamlessly orchestrate, transform, and forecast your data workflows with our end-to-end secure, real-time analytics platform.",
  keywords: ["data pipeline", "AI automation", "real-time analytics", "data orchestration", "predictive forecasting", "SaaS data platform"],
  authors: [{ name: "OmniFlow AI Team" }],
  openGraph: {
    title: "OmniFlow AI | Enterprise AI-Driven Data Automation",
    description: "Automate your data pipeline with AI. Real-time analytics, secure API integrations, and predictive forecasting for modern enterprise data teams.",
    url: "https://omniflow.ai",
    siteName: "OmniFlow AI",
    images: [
      {
        url: "https://omniflow.ai/og-image.png",
        width: 1200,
        height: 630,
        alt: "OmniFlow AI Dashboard Mockup",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OmniFlow AI | Enterprise AI Data Automation",
    description: "Automate your data pipeline with AI. Real-time analytics, secure API integrations, and predictive forecasting.",
    images: ["https://omniflow.ai/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-dark-bg text-gray-100 font-sans selection:bg-brand-purple/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
