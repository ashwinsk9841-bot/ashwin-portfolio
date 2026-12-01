import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ashwin | AI, Machine Learning & Generative AI Portfolio",
  description:
    "Portfolio of Ashwin, a Computer Science and Engineering student exploring Artificial Intelligence, Machine Learning, Generative AI and frontend development through intelligent, AI-powered applications.",
  keywords: [
    "Ashwin",
    "Artificial Intelligence",
    "Machine Learning",
    "Generative AI",
    "Frontend Development",
    "AI Engineer",
    "Portfolio"
  ],
  authors: [{ name: "Ashwin" }],
  creator: "Ashwin",
  openGraph: {
    title: "Ashwin | AI, Machine Learning & Generative AI Portfolio",
    description:
      "Exploring Artificial Intelligence, Machine Learning, Generative AI and frontend development through intelligent, AI-powered applications.",
    type: "website",
    siteName: "Ashwin Portfolio",
    locale: "en_IN"
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashwin | AI, Machine Learning & Generative AI Portfolio",
    description:
      "Exploring Artificial Intelligence, Machine Learning, Generative AI and frontend development through intelligent, AI-powered applications."
  }
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
