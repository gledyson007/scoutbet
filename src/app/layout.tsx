import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./global.css";
import Navbar from "../components/Navbar"; // <-- Sua nova importação

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ScoutBet | Radar de Valor",
  description: "Estatísticas que se transformam em Greens.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <Navbar /> {/* <-- Menu global no topo */}
        {children}
      </body>
    </html>
  );
}