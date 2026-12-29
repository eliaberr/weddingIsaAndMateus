import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import MotionProvider from "@/components/layout/MotionProvider";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Izabelly & Matheus — Nosso Casamento",
  description:
    "Izabelly e Matheus celebram o casamento em 16 de novembro de 2025 no Recanto Sheike, em Itu/SP. Acompanhe os detalhes, confirme sua presença e conheça nossa lista de presentes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${montserrat.variable} ${cormorant.variable}`}
    >
      <body className="font-sans antialiased bg-[var(--bg-canvas)] text-[var(--ink-primary)] selection:bg-[#E5C5AE]/60 selection:text-[#312D24]">
        <MotionProvider>
          <NavBar />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
