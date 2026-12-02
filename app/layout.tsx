import type { Metadata } from "next";
import "./globals.css";
import "./storefront.css";
import "./catalog.css";

export const metadata: Metadata = {
  title: "Inovart Puxadores | Detalhes que transformam ambientes",
  description:
    "Conheça a coleção Inovart de puxadores, dobradiças e ferragens. Explore produtos em 3D e monte seu pedido.",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
