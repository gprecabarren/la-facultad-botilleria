import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://lafacultadbotilleria.cl"),
  title: "La Facultad (Bodegón) | Botillería 24 horas en Concepción",
  description:
    "La Facultad (Bodegón) es botillería y minimarket 24 horas en Concepción. Pide cervezas, vinos, destilados, energéticas, hielo y snacks por delivery.",
  alternates: {
    canonical: "/",
    languages: { "es-CL": "/" },
  },
  keywords: [
    "botillería Concepción",
    "minimarket Concepción",
    "botillería 24 horas Concepción",
    "alcohol delivery Concepción",
    "La Facultad Bodegón",
    "Bodegón Concepción",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
  manifest: "/site.webmanifest",
  verification: {
    google: "eYcqZ9RgN6KqYbaOr9Y5uIwlR_RFePVdcVAyWubS8UM",
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: "/",
    siteName: "La Facultad (Bodegón)",
    title: "La Facultad (Bodegón) | Botillería 24 horas en Concepción",
    description:
      "Botillería y minimarket 24 horas en Concepción. Cervezas, vinos, destilados, energéticas, hielo, snacks y delivery.",
    images: [
      {
        url: "/images/la-facultad-social.png",
        width: 1256,
        height: 1256,
        alt: "Logo oficial de Minimarket y Botillería La Facultad, Concepción",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "La Facultad (Bodegón) | Botillería 24 horas en Concepción",
    description:
      "Botillería y minimarket 24 horas en Concepción. Cervezas, vinos, destilados, hielo, snacks y delivery.",
    images: ["/images/la-facultad-social.png"],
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
