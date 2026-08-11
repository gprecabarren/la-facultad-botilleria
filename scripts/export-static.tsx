import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import Home from "../app/page";

const page = renderToStaticMarkup(<Home />);
const gtmId = "GTM-MLF7L6K8";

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
    <meta name="description" content="La Facultad es botillería y minimarket 24 horas en Concepción. Pide cervezas, vinos, destilados, energéticas, hielo y snacks por PedidosYa o Uber Eats." />
    <meta name="keywords" content="botillería Concepción, minimarket Concepción, botillería 24 horas Concepción, alcohol delivery Concepción, La Facultad Botillería, Bodegón Concepción, cervezas Concepción, licorería Concepción" />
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
    <link rel="icon" type="image/png" href="/images/favicon.png" />
    <link rel="apple-touch-icon" href="/images/favicon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Inter:wght@400;500;600;700;800&family=Roboto+Slab:wght@700;800;900&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="/app/globals.css" />
    <script>${consentBootstrap}</script>
    <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');</script>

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
  <body>
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    ${page}
    <aside id="cookie-banner" class="cookie-banner" role="dialog" aria-label="Preferencias de cookies" aria-live="polite" hidden>
      <p><strong>Cookies de analitica</strong> Usamos Google Analytics solo si las aceptas para entender el uso del sitio y mejorar la atencion. <a href="/privacy.html">Ver politica</a></p>
      <div class="cookie-actions">
        <button type="button" class="cookie-reject" data-cookie-consent="rejected">Rechazar</button>
        <button type="button" class="cookie-accept" data-cookie-consent="accepted">Aceptar analitica</button>
      </div>
    </aside>
    <script>${cookieScript}</script>
  </body>
</html>`;

const seoDocument = document
  .replace(
    /<meta name="description" content="[^"]*" \/>/,
    '<meta name="description" content="La Facultad, antes Bodegon, es botilleria y minimarket 24 horas en Concepcion. Pide cervezas, vinos, destilados, energeticas, hielo y snacks por delivery." />',
  )
  .replace(
    /<meta name="keywords" content="[^"]*" \/>/,
    '<meta name="keywords" content="botilleria Concepcion, minimarket Concepcion, botilleria 24 horas Concepcion, alcohol delivery Concepcion, La Facultad Botilleria, antes Bodegon, Bodegon Concepcion, cervezas Concepcion" />',
  )
  .replace(
    /<meta property="og:site_name" content="[^"]*" \/>/,
    '<meta property="og:site_name" content="La Facultad (antes Bodegon)" />',
  )
  .replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    '<meta property="og:title" content="La Facultad (antes Bodegon) | Botilleria 24 horas en Concepcion" />',
  )
  .replace(
    /<meta property="og:description" content="[^"]*" \/>/,
    '<meta property="og:description" content="Botilleria y minimarket en Concepcion. La Facultad, antes Bodegon, con delivery de cervezas, vinos, destilados, energeticas, hielo y snacks." />',
  )
  .replace(
    /<meta name="twitter:title" content="[^"]*" \/>/,
    '<meta name="twitter:title" content="La Facultad (antes Bodegon) | Botilleria 24 horas en Concepcion" />',
  )
  .replace(
    /<meta name="twitter:description" content="[^"]*" \/>/,
    '<meta name="twitter:description" content="Botilleria, minimarket y delivery en Concepcion. La Facultad, antes Bodegon." />',
  )
  .replace(
    /<title>[^<]*<\/title>/,
    '<title>La Facultad (antes Bodegon) | Botilleria 24 horas en Concepcion</title>',
  );

await writeFile(resolve(process.cwd(), "index.html"), seoDocument, "utf8");

const privacyDocument = `<!doctype html>
<html lang="es-CL"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><meta name="robots" content="index,follow" /><meta name="description" content="PolÃ­tica de privacidad y cookies de La Facultad BotillerÃ­a, ConcepciÃ³n." /><link rel="canonical" href="https://lafacultadbotilleria.cl/privacy.html" /><link rel="icon" type="image/png" href="/images/favicon.png" /><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin /><link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Inter:wght@400;500;600;700;800&family=Roboto+Slab:wght@700;800;900&display=swap" rel="stylesheet" /><link rel="stylesheet" href="/app/globals.css" /><title>Privacidad y cookies | La Facultad BotillerÃ­a</title></head><body class="privacy-page"><main class="privacy-content"><a class="privacy-back" href="/">â Volver a La Facultad</a><p class="eyebrow">LA FACULTAD â¢ CONCEPCIÃN</p><h1>PolÃ­tica de privacidad y cookies</h1><p class="privacy-lead">Actualizada el 10 de agosto de 2026. Esta polÃ­tica explica quÃ© datos se usan al navegar en la web de Minimarket &amp; BotillerÃ­a La Facultad.</p><h2>Responsable y contacto</h2><p>Minimarket &amp; BotillerÃ­a La Facultad opera en Freire 1298 y Orompello 616, ConcepciÃ³n, Chile. Para consultas sobre privacidad escrÃ­benos por <a href="https://wa.me/56989351855" target="_blank" rel="noreferrer">WhatsApp</a>.</p><h2>Datos que tratamos</h2><p>La web no crea cuentas ni solicita formularios personales. Si eliges contactarnos por WhatsApp, telÃ©fono o redes sociales, la conversaciÃ³n se gestiona en la plataforma que hayas elegido y bajo sus propios tÃ©rminos.</p><h2>Google Analytics y Tag Manager</h2><p>Con tu autorizaciÃ³n, usamos Google Analytics 4 mediante Google Tag Manager para medir visitas, ciudad aproximada, fuentes de trÃ¡fico, pÃ¡ginas vistas y acciones de contacto. La informaciÃ³n se usa para mejorar el sitio y la atenciÃ³n; no activamos publicidad personalizada ni compartimos datos para esos fines.</p><h2>Cookies y tus preferencias</h2><p>Las cookies de analÃ­tica permanecen desactivadas por defecto. Puedes aceptarlas o rechazarlas en el aviso inicial y cambiar tu elecciÃ³n desde el enlace âConfigurar cookiesâ del pie de pÃ¡gina. Tu preferencia se guarda localmente en el navegador.</p><h2>ConservaciÃ³n y seguridad</h2><p>Conservamos los datos analÃ­ticos el tiempo configurado en Google Analytics y aplicamos medidas razonables para limitar el acceso. No envÃ­es datos sensibles por los canales de contacto.</p><h2>Actualizaciones</h2><p>Podremos actualizar esta polÃ­tica si cambian el sitio o los servicios de mediciÃ³n. Te recomendamos revisarla periÃ³dicamente.</p></main></body></html>`;
const privacyDocumentSafe = `<!doctype html>
<html lang="es-CL"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><meta name="robots" content="index,follow" /><meta name="description" content="Politica de privacidad y cookies de La Facultad Botilleria, Concepcion." /><link rel="canonical" href="https://lafacultadbotilleria.cl/privacy.html" /><link rel="icon" type="image/png" href="/images/favicon.png" /><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin /><link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Inter:wght@400;500;600;700;800&family=Roboto+Slab:wght@700;800;900&display=swap" rel="stylesheet" /><link rel="stylesheet" href="/app/globals.css" /><title>Privacidad y cookies | La Facultad Botilleria</title></head><body class="privacy-page"><main class="privacy-content"><a class="privacy-back" href="/">&larr; Volver a La Facultad</a><p class="eyebrow">LA FACULTAD &bull; CONCEPCION</p><h1>Politica de privacidad y cookies</h1><p class="privacy-lead">Actualizada el 10 de agosto de 2026. Esta politica explica que datos se usan al navegar en la web de Minimarket &amp; Botilleria La Facultad.</p><h2>Responsable y contacto</h2><p>Minimarket &amp; Botilleria La Facultad opera en Freire 1298 y Orompello 616, Concepcion, Chile. Para consultas sobre privacidad escribenos por <a href="https://wa.me/56989351855" target="_blank" rel="noreferrer">WhatsApp</a>.</p><h2>Datos que tratamos</h2><p>La web no crea cuentas ni solicita formularios personales. Si eliges contactarnos por WhatsApp, telefono o redes sociales, la conversacion se gestiona en la plataforma que hayas elegido y bajo sus propios terminos.</p><h2>Google Analytics y Tag Manager</h2><p>Con tu autorizacion, usamos Google Analytics 4 mediante Google Tag Manager para medir visitas, ciudad aproximada, fuentes de trafico, paginas vistas y acciones de contacto. La informacion se usa para mejorar el sitio y la atencion; no activamos publicidad personalizada ni compartimos datos para esos fines.</p><h2>Cookies y tus preferencias</h2><p>Las cookies de analitica permanecen desactivadas por defecto. Puedes aceptarlas o rechazarlas en el aviso inicial y cambiar tu eleccion desde el enlace &ldquo;Configurar cookies&rdquo; del pie de pagina. Tu preferencia se guarda localmente en el navegador.</p><h2>Conservacion y seguridad</h2><p>Conservamos los datos analiticos el tiempo configurado en Google Analytics y aplicamos medidas razonables para limitar el acceso. No envies datos sensibles por los canales de contacto.</p><h2>Actualizaciones</h2><p>Podremos actualizar esta politica si cambian el sitio o los servicios de medicion. Te recomendamos revisarla periodicamente.</p></main></body></html>`;
await writeFile(resolve(process.cwd(), "privacy.html"), privacyDocumentSafe, "utf8");
