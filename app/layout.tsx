import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aashni Khurana | Research Scientist & Analytical Chemist",
  description:
    "Portfolio of Aashni Khurana — Research Scientist at UC San Diego Health specializing in analytical chemistry, HPLC method development, nanoparticle therapeutics, and GMP-regulated pharmaceutical research.",
  keywords: ["Analytical Chemist", "Research Scientist", "HPLC", "GMP", "Nanoparticle", "UC San Diego Health"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
