import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "La Facultad | Botillería y Minimarket 24 horas en Concepción",
  description:
    "La Facultad, antes Bodegón: botillería y minimarket en Concepción. Cervezas, destilados, vinos, snacks y delivery por PedidosYa y Uber Eats.",
  keywords: [
    "botillería Concepción",
    "minimarket Concepción",
    "botillería 24 horas Concepción",
    "delivery alcohol Concepción",
    "La Facultad botillería",
    "Bodegón Concepción",
    "cervezas Concepción",
  ],
  robots: { index: true, follow: true },
  icons: {
    icon: "/images/la-facultad-logo.png",
    apple: "/images/la-facultad-logo.png",
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: "La Facultad Botillería",
    title: "La Facultad | Botillería y Minimarket en Concepción",
    description:
      "El buen brindis empieza aquí. Pide cervezas, destilados, vinos y más en Concepción.",
  },
  twitter: {
    card: "summary_large_image",
    title: "La Facultad | Botillería y Minimarket en Concepción",
    description: "Cervezas, destilados, vinos, snacks y delivery en Concepción.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL">
      <body>{children}</body>
    </html>
  );
}
