import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Desafio Costas Sem Dor - Nova Jornada",
  description:
    "Participe do Desafio Costas Sem Dor e descubra uma rotina prática para fortalecer a coluna em 21 dias."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="font-sans text-slate-900 bg-sand">{children}</body>
    </html>
  );
}
