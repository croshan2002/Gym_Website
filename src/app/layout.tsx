import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";

const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IRON FORGE — Premium Gym & Fitness Club",
  description:
    "Strength, boxing, HIIT and personal training. Open 5 AM – 11 PM. Book your free trial session at IRON FORGE.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${anton.variable} ${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
