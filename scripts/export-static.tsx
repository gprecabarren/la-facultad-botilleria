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
    <meta name="theme-color" content="#06192e" />
    <meta name="description" content="La Facultad, antes Bodegón: botillería y minimarket en Concepción. Cervezas, destilados, vinos, snacks y delivery por PedidosYa y Uber Eats." />
    <meta name="keywords" content="botillería Concepción, minimarket Concepción, botillería 24 horas Concepción, delivery alcohol Concepción, La Facultad botillería, Bodegón Concepción, cervezas Concepción" />
    <meta name="robots" content="index,follow" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="es_CL" />
    <meta property="og:site_name" content="La Facultad Botillería" />
    <meta property="og:title" content="La Facultad | Botillería y Minimarket en Concepción" />
    <meta property="og:description" content="El buen brindis empieza aquí. Pide cervezas, destilados, vinos y más en Concepción." />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="La Facultad | Botillería y Minimarket en Concepción" />
    <meta name="twitter:description" content="Cervezas, destilados, vinos, snacks y delivery en Concepción." />
    <link rel="icon" href="/images/la-facultad-logo.png" />
    <link rel="stylesheet" href="/app/globals.css" />
    <title>La Facultad | Botillería y Minimarket 24 horas en Concepción</title>
  </head>
  <body>${page}</body>
</html>`;

await writeFile(resolve(process.cwd(), "index.html"), document, "utf8");
