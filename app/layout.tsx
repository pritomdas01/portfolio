import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";

// Light, tight grotesk close to the reference's Saans feel.
const sans = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Pritom Das | Builder",
  description:
    "Developer and designer from Chittagong, Bangladesh building AI-powered products for students.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
