import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inovart | Detalhes que transformam ambientes",
  description: "Puxadores, dobradiças e ferragens para projetos que valorizam cada detalhe.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
