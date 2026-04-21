import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VendasViz — Dashboard de Vendas",
  description: "Acompanhe suas vendas de forma simples e visual.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
