import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import Home from "../app/page";

const page = renderToStaticMarkup(<Home />);

const document = `<!doctype html>
<html lang="es-CL">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#040b13" />
    <meta name="color-scheme" content="dark" />
    <meta name="description" content="La Facultad es botillería y minimarket 24 horas en Concepción. Pide cervezas, vinos, destilados, energéticas, hielo y snacks por PedidosYa o Uber Eats." />
    <meta name="keywords" content="botillería Concepción, minimarket Concepción, botillería 24 horas Concepción, alcohol delivery Concepción, La Facultad Botillería, Bodegón Concepción, cervezas Concepción, licorería Concepción" />
    <meta name="author" content="Minimarket & Botillería La Facultad" />
    <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
    <meta name="googlebot" content="index,follow,max-image-preview:large" />
    <meta name="geo.region" content="CL-BI" />
    <meta name="geo.placename" content="Concepción" />
    <meta name="format-detection" content="telephone=yes" />

    <link rel="canonical" href="https://lafacultadbotilleria.cl/" />
    <link rel="alternate" hreflang="es-CL" href="https://lafacultadbotilleria.cl/" />
    <link rel="alternate" hreflang="x-default" href="https://lafacultadbotilleria.cl/" />
    <link rel="icon" type="image/png" href="/images/favicon.png" />
    <link rel="apple-touch-icon" href="/images/favicon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Inter:wght@400;500;600;700;800&family=Roboto+Slab:wght@700;800;900&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="/app/globals.css" />

    <meta property="og:type" content="website" />
    <meta property="og:locale" content="es_CL" />
    <meta property="og:site_name" content="La Facultad Botillería" />
    <meta property="og:url" content="https://lafacultadbotilleria.cl/" />
    <meta property="og:title" content="La Facultad | Botillería 24 horas en Concepción" />
    <meta property="og:description" content="Botillería y minimarket en Concepción. Delivery de cervezas, vinos, destilados, energéticas, hielo y snacks." />
    <meta property="og:image" content="https://lafacultadbotilleria.cl/images/la-facultad-social.png" />
    <meta property="og:image:secure_url" content="https://lafacultadbotilleria.cl/images/la-facultad-social.png" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1256" />
    <meta property="og:image:height" content="1256" />
    <meta property="og:image:alt" content="Logo oficial de Minimarket y Botillería La Facultad, Concepción" />

    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="La Facultad | Botillería 24 horas en Concepción" />
    <meta name="twitter:description" content="Botillería, minimarket y delivery en Concepción. Pide por PedidosYa o Uber Eats." />
    <meta name="twitter:image" content="https://lafacultadbotilleria.cl/images/la-facultad-social.png" />
    <meta name="twitter:image:alt" content="Logo oficial de La Facultad Botillería" />

    <title>Botillería 24 horas en Concepción | La Facultad Minimarket</title>
  </head>
  <body>${page}</body>
</html>`;

await writeFile(resolve(process.cwd(), "index.html"), document, "utf8");
