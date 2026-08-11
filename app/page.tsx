const pedidosYaUrl =
  "https://www.pedidosya.cl/restaurantes/gran-concepcion/botilleria-bodegon-1126e0b7-1f08-488c-8bd8-b3b20c78984d-menu";

const uberEatsUrl =
  "https://www.ubereats.com/cl/store/bodegon-20-botilleria-minimarket-concepcion/HsXE_kgzUj2YQmas4KmzMw?diningMode=DELIVERY&effect=&pl=JTdCJTIyYWRkcmVzcyUyMiUzQSUyMkxpbmNveSVDMyVBMW4lMjAxNzI2JTIyJTJDJTIycmVmZXJlbmNlJTIyJTNBJTIyQ2hJSldZakpnYi0xYVpZUkJwZzBhZFQ4MHFNJTIyJTJDJTIycmVmZXJlbmNlVHlwZSUyMiUzQSUyMmdvb2dsZV9wbGFjZXMlMjIlMkMlMjJsYXRpdHVkZSUyMiUzQS0zNi44MTU0MjIzJTJDJTIybG9uZ2l0dWRlJTIyJTNBLTczLjA2MTI3MjQlN0Q%3D";

const whatsappUrl =
  "https://wa.me/56989351855?text=Hola%20La%20Facultad%2C%20quiero%20consultar%20por%20un%20pedido.";

const instagramUrl = "https://instagram.com/lafacultadbotilleria.cl";

const freireMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Freire+1298,+Concepcion";

const orompelloMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Orompello+616,+Concepcion";

const fourLokoGreenImage =
  "https://retailtimes.co.uk/wp-content/uploads/2023/03/Four-Loko-Apple-min.png";

const minsalUrl = "https://www.minsal.cl/";
const minsalLogoUrl =
  "https://www.minsal.cl/wp-content/uploads/elementor/thumbs/Color_Minsal-rp6xm7imp76ddyzppcvn6ld6q9qfp3z67f0y0mlsvc.png";

const faqs = [
  {
    question: "¿Dónde hay una botillería 24 horas en Concepción?",
    answer:
      "Nuestra sucursal de Freire 1298, Concepción, atiende las 24 horas, todos los días. Antes nos conocías como Bodegón; hoy somos Minimarket & Botillería La Facultad.",
  },
  {
    question: "¿Cómo pedir alcohol a domicilio en Concepción?",
    answer:
      "Puedes comprar desde los botones de PedidosYa o Uber Eats de este sitio. Rappi estará disponible próximamente. También puedes consultar productos y atención por WhatsApp.",
  },
  {
    question: "¿Qué productos vende La Facultad Botillería?",
    answer:
      "Encontrarás cervezas, vinos, piscos, whisky, vodka, ron, tequila, espumantes, bebidas energéticas, mixers, hielo, snacks y productos de minimarket.",
  },
  {
    question: "¿Cuáles son las sucursales de La Facultad en Concepción?",
    answer:
      "Estamos en Freire 1298 y Orompello 616, ambas en Concepción. En la sección de sucursales puedes abrir la ubicación de cada local en Google Maps.",
  },
];

faqs[0] = {
  question: "\u00BFD\u00F3nde hay una botiller\u00EDa 24 horas en Concepci\u00F3n?",
  answer:
    "Nuestra sucursal de Freire 1298, Concepci\u00F3n, atiende las 24 horas, todos los d\u00EDas. Tambi\u00E9n nos encuentras en Orompello 616, Concepci\u00F3n; consulta su horario directamente por WhatsApp. Antes nos conoc\u00EDas como Bodeg\u00F3n; hoy somos Minimarket & Botiller\u00EDa La Facultad.",
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://lafacultadbotilleria.cl/#website",
      url: "https://lafacultadbotilleria.cl/",
      name: "La Facultad Botillería",
      inLanguage: "es-CL",
    },
    {
      "@type": "Organization",
      "@id": "https://lafacultadbotilleria.cl/#organization",
      name: "Minimarket & Botillería La Facultad",
      alternateName: "Bodegón",
      url: "https://lafacultadbotilleria.cl/",
      logo: "https://lafacultadbotilleria.cl/images/la-facultad-horizontal-trimmed.png",
      image: "https://lafacultadbotilleria.cl/images/la-facultad-social.png",
      telephone: "+56989351855",
      sameAs: [instagramUrl],
    },
    {
      "@type": "LiquorStore",
      "@id": "https://lafacultadbotilleria.cl/#freire",
      name: "La Facultad Botillería — Freire",
      alternateName: "Bodegón Freire",
      url: "https://lafacultadbotilleria.cl/#sucursales",
      image: "https://lafacultadbotilleria.cl/images/sucursal-freire.webp",
      parentOrganization: {
        "@id": "https://lafacultadbotilleria.cl/#organization",
      },
      telephone: "+56989351855",
      priceRange: "$$",
      currenciesAccepted: "CLP",
      paymentAccepted: "Efectivo, tarjetas y plataformas de delivery",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Freire 1298",
        addressLocality: "Concepción",
        addressRegion: "Biobío",
        postalCode: "4030621",
        addressCountry: "CL",
      },
      areaServed: {
        "@type": "City",
        name: "Concepción",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
      potentialAction: {
        "@type": "OrderAction",
        target: [pedidosYaUrl, uberEatsUrl],
      },
    },
    {
      "@type": ["LiquorStore", "ConvenienceStore"],
      "@id": "https://lafacultadbotilleria.cl/#orompello",
      name: "La Facultad Botillería — Orompello",
      alternateName: "Bodegón Orompello",
      url: "https://lafacultadbotilleria.cl/#sucursales",
      parentOrganization: {
        "@id": "https://lafacultadbotilleria.cl/#organization",
      },
      telephone: "+56989351855",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Orompello 616",
        addressLocality: "Concepción",
        addressRegion: "Biobío",
        addressCountry: "CL",
      },
      areaServed: {
        "@type": "City",
        name: "Concepción",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://lafacultadbotilleria.cl/#preguntas-frecuentes",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

const products = [
  {
    name: "Four Loko Blue",
    type: "Bebida alcohólica",
    image: "/images/producto-four-loko-blue.png",
    className: "product-card--blue",
  },
  {
    name: "Pisco Mistral Nobel",
    type: "Piscos & destilados",
    image: "/images/producto-mistral-nobel.webp",
    className: "product-card--red",
  },
  {
    name: "Kunstmann Torobayo",
    type: "Cervezas",
    image: "/images/producto-kunstmann-torobayo.png",
    className: "product-card--cream",
  },
  {
    name: "Corona Extra",
    type: "Cervezas importadas",
    image: "/images/producto-corona-extra.png",
    className: "product-card--navy",
  },
  {
    name: "Red Bull",
    type: "Energéticas & mixers",
    image: "/images/producto-red-bull.png",
    className: "product-card--gold",
  },
];

const categories = [
  ["01", "Cervezas", "Nacionales, artesanales e importadas."],
  ["02", "Destilados", "Pisco, whisky, ron, vodka y tequila."],
  ["03", "Vinos", "Tintos, blancos y espumantes."],
  ["04", "Mixers", "Energéticas, bebidas, hielo y más."],
  ["05", "Minimarket", "Snacks y esenciales para todos los días."],
];

function SocialIcon({
  href,
  icon,
  label,
}: {
  href: string;
  icon: string;
  label: string;
}) {
  return (
    <a
      className="social-icon"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
    >
      <img src={icon} alt="" aria-hidden="true" />
    </a>
  );
}

function DeliveryButtons() {
  return (
    <div className="delivery-grid">
      <a
        className="delivery-card delivery-card--pedidosya"
        href={pedidosYaUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Pedir en La Facultad por PedidosYa"
      >
        <span className="delivery-card__eyebrow">Delivery disponible</span>
        <img src="/images/pedidosya-logo.png" alt="PedidosYa" />
        <strong>Pedir ahora <span aria-hidden="true">↗</span></strong>
      </a>
      <a
        className="delivery-card delivery-card--uber"
        href={uberEatsUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Pedir en La Facultad por Uber Eats"
      >
        <span className="delivery-card__eyebrow">Delivery disponible</span>
        <img src="/images/uber-eats-logo-trimmed.png" alt="Uber Eats" />
        <strong>Pedir ahora <span aria-hidden="true">↗</span></strong>
      </a>
      <button
        className="delivery-card delivery-card--rappi"
        type="button"
        disabled
        aria-label="Rappi estará disponible próximamente"
      >
        <span className="delivery-card__eyebrow">Próximamente</span>
        <img src="/images/rappi-logo-trimmed.png" alt="Rappi" />
        <strong>Muy pronto</strong>
      </button>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <header className="site-header">
        <a className="header-brand" href="#inicio" aria-label="La Facultad, inicio">
          <img
            src="/images/la-facultad-horizontal-trimmed.png"
            alt="Minimarket y Botillería La Facultad — Del Buen Brindis"
          />
        </a>
        <nav aria-label="Navegación principal">
          <a href="#delivery">Pedir online</a>
          <a href="#productos">Productos</a>
          <a href="#sucursales">Sucursales</a>
          <a href="#preguntas">Preguntas</a>
        </nav>
        <div className="header-social" aria-label="Redes y contacto">
          <SocialIcon href={instagramUrl} icon="/images/instagram.svg" label="Instagram de La Facultad" />
          <SocialIcon href={whatsappUrl} icon="/images/whatsapp.svg" label="WhatsApp de La Facultad" />
        </div>
      </header>

      <main id="contenido">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero__content">
            <p className="eyebrow">Minimarket & Botillería · Concepción</p>
            <h1 id="hero-title">Botillería 24 horas y delivery en Concepción</h1>
            <p className="hero__lead">
              Cervezas frías, vinos, destilados, energéticas, hielo, snacks y
              minimarket. Pide online o visítanos en Freire y Orompello.
            </p>
            <div className="hero__actions">
              <a className="button button--light" href="#delivery">
                Elegir app de delivery <span aria-hidden="true">↓</span>
              </a>
              <a className="button button--outline" href="#sucursales">
                Ver sucursales
              </a>
            </div>
            <div className="hero__facts" aria-label="Información destacada">
              <p><strong>24 hrs</strong><span>Sucursal Freire 1298</span></p>
              <p><strong>2 locales</strong><span>En Concepción</span></p>
              <p><strong>4,7</strong><span>Calificación en Google</span></p>
            </div>
            <div className="legacy-note">
              <div className="legacy-note__logo" aria-hidden="true">
                <img src="/images/bodegon-logo.png" alt="" loading="lazy" />
              </div>
              <p><strong>La misma historia.</strong> Antes nos conocias como Bodegon.</p>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__photo">
              <img
                src="/images/sucursal-freire.webp"
                alt="Fachada de Minimarket y Botillería La Facultad, antes Bodegón, en Freire 1298"
              />
              <div className="hero__photo-label">
                <span className="live-dot" aria-hidden="true" />
                Freire 1298 · abierto 24 horas
              </div>
            </div>
          </div>
        </section>

        <section className="delivery-section" id="delivery" aria-labelledby="delivery-title">
          <div className="section-intro section-intro--delivery">
            <div>
              <p className="eyebrow">Lo más importante: tu pedido</p>
              <h2 id="delivery-title">Pide La Facultad en tu app favorita</h2>
            </div>
            <p>
              Acceso directo al catálogo disponible de nuestra botillería y
              minimarket en Concepción.
            </p>
          </div>
          <DeliveryButtons />
        </section>

        <section className="products-section" id="productos" aria-labelledby="products-title">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Favoritos de la botillería</p>
              <h2 id="products-title">Algo para cada brindis</h2>
            </div>
            <p>
              Explora algunas categorías habituales. El stock, formatos y sabores
              disponibles se consultan directamente en nuestras apps de delivery.
            </p>
          </div>

          <div className="product-rail" aria-label="Productos destacados de La Facultad">
            {products.map((product) => (
              <article className={`product-card ${product.className}`} key={product.name}>
                <div className="product-card__image">
                  <img src={product.image} alt={product.name} loading="lazy" />
                </div>
                <p>{product.type}</p>
                <h3>{product.name}</h3>
                <a href="#delivery">Buscar en delivery <span aria-hidden="true">→</span></a>
              </article>
            ))}
          </div>
          <p className="swipe-hint">Desliza para ver más productos <span aria-hidden="true">→</span></p>

          <div className="category-list" aria-label="Categorías de productos">
            {categories.map(([number, title, text]) => (
              <article key={number}>
                <span>{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="four-loko" aria-labelledby="four-loko-title">
          <div className="four-loko__image">
            <span className="four-loko__badge">Favorito de la previa</span>
            <img src={fourLokoGreenImage} alt="Four Loko Green" loading="lazy" />
          </div>
          <div className="four-loko__copy">
            <p className="eyebrow">Four Loko en Concepción</p>
            <h2 id="four-loko-title">La previa se encuentra en La Facultad</h2>
            <p>
              Consulta sabores y disponibilidad en nuestras plataformas de delivery.
              Venta exclusiva para mayores de 18 años.
            </p>
            <a className="button button--light" href="#delivery">
              Buscar Four Loko <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section className="stores-section" id="sucursales" aria-labelledby="stores-title">
          <div className="section-intro">
            <div>
              <p className="eyebrow">Botillería en Concepción</p>
              <h2 id="stores-title">Dos sucursales, una misma Facultad</h2>
            </div>
            <p>Encuentra tu local más cercano y abre la ruta directamente en Google Maps.</p>
          </div>

          <div className="store-grid">
            <article className="store-card">
              <div className="store-card__image">
                <img
                  src="/images/sucursal-freire.webp"
                  alt="Sucursal La Facultad Botillería en Freire 1298, Concepción"
                  loading="lazy"
                />
                <span>Abierto 24 horas</span>
              </div>
              <div className="store-card__body">
                <p>Sucursal 01</p>
                <h3>Freire 1298</h3>
                <address>Concepción, Región del Biobío</address>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Freire+1298,+Concepci%C3%B3n"
                  target="_blank"
                  rel="noreferrer"
                >
                  Cómo llegar <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>

            <article className="store-card">
              <div className="store-card__placeholder">
                <img src="/images/la-facultad-horizontal-trimmed.png" alt="" aria-hidden="true" />
                <p>Foto de Orompello próximamente</p>
              </div>
              <div className="store-card__body">
                <p>Sucursal 02</p>
                <h3>Orompello 616</h3>
                <address>Concepción, Región del Biobío</address>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Orompello+616,+Concepci%C3%B3n"
                  target="_blank"
                  rel="noreferrer"
                >
                  Cómo llegar <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          </div>
        </section>

        <section className="contact-strip" aria-labelledby="contact-title">
          <div>
            <p className="eyebrow">¿Buscas un producto?</p>
            <h2 id="contact-title">Consulta directamente por WhatsApp</h2>
          </div>
          <a className="whatsapp-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
            <img src="/images/whatsapp.svg" alt="" aria-hidden="true" />
            <span><small>Escríbenos ahora</small><strong>+56 9 8935 1855</strong></span>
          </a>
        </section>

        <section className="faq-section" id="preguntas" aria-labelledby="faq-title">
          <div className="faq-heading">
            <p className="eyebrow">Información útil</p>
            <h2 id="faq-title">Preguntas frecuentes sobre La Facultad</h2>
            <p>Botillería, delivery, horarios y sucursales en Concepción.</p>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>
                  <span>{faq.question}</span><b aria-hidden="true">+</b>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <a
        className="floating-whatsapp"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Escribir por WhatsApp a La Facultad"
      >
        <img src="/images/whatsapp.svg" alt="" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      <footer className="site-footer">
        <div className="footer-top">
          <a href="#inicio" className="footer-brand" aria-label="Volver al inicio">
            <img
              src="/images/la-facultad-horizontal-trimmed.png"
              alt="Minimarket y Botillería La Facultad"
            />
          </a>
          <div className="footer-top__actions">
            <div className="footer-crest">
              <img src="/images/la-facultad-logo.png" alt="Escudo oficial de La Facultad" loading="lazy" />
            </div>
            <div className="footer-social">
              <SocialIcon href={instagramUrl} icon="/images/instagram.svg" label="Instagram de La Facultad" />
              <SocialIcon href={whatsappUrl} icon="/images/whatsapp.svg" label="WhatsApp de La Facultad" />
            </div>
          </div>
        </div>
        <div className="footer-middle">
          <div>
            <h3>Visítanos</h3>
            <a href="#sucursales">Freire 1298 · Orompello 616</a>
          </div>
          <div>
            <h3>Pide online</h3>
            <a href={pedidosYaUrl} target="_blank" rel="noreferrer">PedidosYa</a>
            <a href={uberEatsUrl} target="_blank" rel="noreferrer">Uber Eats</a>
            <a href="tel:+56989351855" data-contact="phone">Llamar al +56 9 8935 1855</a>
          </div>
          <div className="footer-legacy">
            <span>Antes nos conocías como</span>
            <img
              src="/images/bodegon-logo.png"
              alt="Bodegón, nombre anterior de La Facultad"
              loading="lazy"
            />
          </div>
        </div>
        <div className="footer-map-grid" aria-label="Ubicaciones de La Facultad en Google Maps">
          <article className="footer-map-card">
            <iframe
              title="Mapa de la sucursal Freire 1298"
              src="https://www.google.com/maps?q=Freire+1298,+Concepcion,+Chile&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div>
              <p>Sucursal 01</p>
              <h3>Freire 1298</h3>
              <span>Abierto 24 horas</span>
              <a href={freireMapsUrl} target="_blank" rel="noreferrer">Abrir en Google Maps <span aria-hidden="true">↗</span></a>
            </div>
          </article>
          <article className="footer-map-card">
            <iframe
              title="Mapa de la sucursal Orompello 616"
              src="https://www.google.com/maps?q=Orompello+616,+Concepcion,+Chile&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div>
              <p>Sucursal 02</p>
              <h3>Orompello 616</h3>
              <span>Concepcion, Biobio</span>
              <a href={orompelloMapsUrl} target="_blank" rel="noreferrer">Abrir en Google Maps <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        </div>
        <div className="footer-responsible">
          <p>Venta de alcohol solo para mayores de 18 anos. Si vas a beber, hazlo con responsabilidad.</p>
          <a href={minsalUrl} target="_blank" rel="noreferrer" aria-label="Visitar sitio del Ministerio de Salud de Chile">
            <img src={minsalLogoUrl} alt="Ministerio de Salud de Chile" loading="lazy" />
            <span>Informacion oficial de salud</span>
          </a>
        </div>
        <div className="footer-bottom">
          <p>
            <a href="/privacy.html">Privacidad y cookies</a>
            <button type="button" className="cookie-settings-link" data-open-cookie-settings>
              Configurar cookies
            </button>
          </p>
          <p>© 2026 Minimarket & Botillería La Facultad · Concepción, Chile</p>
          <p>Venta de alcohol solo para mayores de 18 años. Consume con responsabilidad.</p>
        </div>
      </footer>
    </>
  );
}
