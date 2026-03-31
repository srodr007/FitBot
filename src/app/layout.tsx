import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fitbot — Tu entrenador personal en WhatsApp",
  description:
    "Fitbot es una inteligencia artificial integrada en WhatsApp que actúa como tu entrenador personal. Entrenamientos personalizados, seguimiento continuo y hábitos saludables, todo desde tu chat.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
