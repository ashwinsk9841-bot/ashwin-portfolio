import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ashwin | AI, Machine Learning & Generative AI Portfolio",
  description:
    "Portfolio of Ashwin, a Computer Science and Engineering student exploring Artificial Intelligence, Machine Learning, Generative AI and frontend development.",
  keywords: [
    "Ashwin",
    "Artificial Intelligence",
    "Machine Learning",
    "Generative AI",
    "Frontend Development",
    "Portfolio"
  ],
  openGraph: {
    title: "Ashwin | AI, Machine Learning & Generative AI Portfolio",
    description:
      "Exploring Artificial Intelligence, Machine Learning, Generative AI and frontend development through internships, communities and projects.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
