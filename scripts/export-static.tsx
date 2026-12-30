import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import Home from "../app/page";

const page = renderToStaticMarkup(<Home />);
const gtmId = "GTM-MLF7L6K8";
const title = "La Facultad (Bodegón) | Botillería 24 horas en Concepción";
const description = "Botillería y minimarket en Concepción. Freire 1298 abre 24 horas y también estamos en Orompello 616. Pide cervezas, vinos y destilados por delivery.";

const consentBootstrap = `window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  functionality_storage: 'granted',
  security_storage: 'granted',
  wait_for_update: 500
});
window.lafacultadTrack = function(eventName, params) {
  var payload = Object.assign({ event: eventName }, params || {});
  window.dataLayer.push(payload);
  gtag('event', eventName, params || {});
};`;

const cookieScript = `(function () {
  var storageKey = 'lafacultad_cookie_consent';
  var banner = document.getElementById('cookie-banner');
  function setConsent(status) {
    var granted = status === 'accepted';
    gtag('consent', 'update', {
      analytics_storage: granted ? 'granted' : 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    localStorage.setItem(storageKey, status);
    window.dataLayer.push({ event: 'cookie_consent_update', consent_status: status });
    if (banner) banner.hidden = true;
  }
  var saved = localStorage.getItem(storageKey);
  if (saved) setConsent(saved);
  if (banner && !saved) banner.hidden = false;
  document.querySelectorAll('[data-cookie-consent]').forEach(function (button) {
    button.addEventListener('click', function () { setConsent(button.dataset.cookieConsent); });
  });
  document.querySelectorAll('[data-open-cookie-settings]').forEach(function (button) {
    button.addEventListener('click', function () {
      localStorage.removeItem(storageKey);
      if (banner) banner.hidden = false;
    });
  });
  document.addEventListener('click', function (event) {
    var link = event.target.closest('[data-contact]');
    if (!link || !link.dataset.contact) return;
    window.lafacultadTrack('click_' + link.dataset.contact, {
      contact_method: link.dataset.contact,
      link_url: link.href
    });
  });
}());`;

const document = `<!doctype html>
<html lang="es-CL">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#040b13" />
    <meta name="color-scheme" content="dark" />
    <meta name="description" content="${description}" />
    <meta name="author" content="Minimarket & Botillería La Facultad" />
    <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
    <meta name="googlebot" content="index,follow,max-image-preview:large" />
    <meta name="geo.region" content="CL-BI" />
    <meta name="geo.placename" content="Concepción" />
    <meta name="format-detection" content="telephone=yes" />
    <meta name="google-site-verification" content="eYcqZ9RgN6KqYbaOr9Y5uIwlR_RFePVdcVAyWubS8UM" />

    <link rel="canonical" href="https://lafacultadbotilleria.cl/" />
    <link rel="alternate" hreflang="es-CL" href="https://lafacultadbotilleria.cl/" />
    <link rel="alternate" hreflang="x-default" href="https://lafacultadbotilleria.cl/" />
    <link rel="icon" type="image/png" sizes="192x192" href="/images/favicon-192.png" />
    <link rel="apple-touch-icon" href="/images/favicon-192.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Inter:wght@400;500;600;700;800&family=Roboto+Slab:wght@700;800;900&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="/app/globals.css" />
    <script>${consentBootstrap}</script>
    <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');</script>

    <meta property="og:type" content="website" />
    <meta property="og:locale" content="es_CL" />
    <meta property="og:site_name" content="La Facultad (Bodegón)" />
    <meta property="og:url" content="https://lafacultadbotilleria.cl/" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="https://lafacultadbotilleria.cl/images/la-facultad-social.png" />
    <meta property="og:image:secure_url" content="https://lafacultadbotilleria.cl/images/la-facultad-social.png" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1256" />
    <meta property="og:image:height" content="1256" />
    <meta property="og:image:alt" content="Logo oficial de Minimarket y Botillería La Facultad, Concepción" />

    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="https://lafacultadbotilleria.cl/images/la-facultad-social.png" />
    <meta name="twitter:image:alt" content="Logo oficial de La Facultad Botillería" />

    <title>${title}</title>
  </head>
  <body>
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    ${page}
    <aside id="cookie-banner" class="cookie-banner" role="dialog" aria-label="Preferencias de cookies" aria-live="polite" hidden>
      <p><strong>Cookies de analítica</strong> Usamos Google Analytics solo si las aceptas para entender el uso del sitio y mejorar la atención. <a href="/privacy.html">Ver política</a></p>
      <div class="cookie-actions">
        <button type="button" class="cookie-reject" data-cookie-consent="rejected">Rechazar</button>
        <button type="button" class="cookie-accept" data-cookie-consent="accepted">Aceptar analítica</button>
      </div>
    </aside>
    <script>${cookieScript}</script>
  </body>
</html>`;

await writeFile(resolve(process.cwd(), "index.html"), document, "utf8");

const privacyDocument = `<!doctype html>
<html lang="es-CL">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="index,follow" />
    <meta name="description" content="Política de privacidad y cookies de La Facultad Botillería, Concepción." />
    <link rel="canonical" href="https://lafacultadbotilleria.cl/privacy.html" />
    <link rel="icon" type="image/png" sizes="192x192" href="/images/favicon-192.png" />
    <link rel="stylesheet" href="/app/globals.css" />
    <title>Privacidad y cookies | La Facultad Botillería</title>
  </head>
  <body class="privacy-page">
    <main class="privacy-content">
      <a class="privacy-back" href="/">Volver a La Facultad</a>
      <p class="eyebrow">La Facultad · Concepción</p>
      <h1>Política de privacidad y cookies</h1>
      <p class="privacy-lead">Actualizada el 10 de agosto de 2026. Esta política explica qué datos se usan al navegar en la web de Minimarket &amp; Botillería La Facultad.</p>
      <h2>Responsable y contacto</h2>
      <p>Minimarket &amp; Botillería La Facultad opera en Freire 1298 y Orompello 616, Concepción, Chile. Para consultas sobre privacidad escríbenos por <a href="https://wa.me/56989351855" target="_blank" rel="noreferrer">WhatsApp</a>.</p>
      <h2>Datos que tratamos</h2>
      <p>La web no crea cuentas ni solicita formularios personales. Si eliges contactarnos por WhatsApp, teléfono o redes sociales, la conversación se gestiona en la plataforma que hayas elegido y bajo sus propios términos.</p>
      <h2>Google Analytics y Tag Manager</h2>
      <p>Con tu autorización, usamos Google Analytics 4 mediante Google Tag Manager para medir visitas, ciudad aproximada, fuentes de tráfico, páginas vistas y acciones de contacto. La información se usa para mejorar el sitio y la atención. No activamos publicidad personalizada ni compartimos datos para esos fines.</p>
      <h2>Cookies y tus preferencias</h2>
      <p>Las cookies de analítica permanecen desactivadas por defecto. Puedes aceptarlas o rechazarlas en el aviso inicial y cambiar tu elección desde «Configurar cookies» al pie de la <a href="/">página principal</a>. Tu preferencia se guarda localmente en el navegador.</p>
      <h2>Conservación y seguridad</h2>
      <p>Conservamos los datos analíticos el tiempo configurado en Google Analytics y aplicamos medidas razonables para limitar el acceso. No envíes datos sensibles por los canales de contacto.</p>
      <h2>Actualizaciones</h2>
      <p>Podremos actualizar esta política si cambian el sitio o los servicios de medición. Te recomendamos revisarla periódicamente.</p>
    </main>
  </body>
</html>`;
await writeFile(resolve(process.cwd(), "privacy.html"), privacyDocument, "utf8");
