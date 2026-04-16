import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Гидромоторы и гидронасосы Bosch Rexroth — ПромСтройМаш",
  description:
    "Поставляем оригинальные гидромоторы и гидронасосы Bosch Rexroth. На рынке с 2010 года. Гарантия 12 месяцев, подбор под технику, доставка по России.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
