const pedidosYaUrl =
  "https://www.pedidosya.cl/restaurantes/gran-concepcion/botilleria-bodegon-1126e0b7-1f08-488c-8bd8-b3b20c78984d-menu";

const uberEatsUrl =
  "https://www.ubereats.com/cl/store/bodegon-20-botilleria-minimarket-concepcion/HsXE_kgzUj2YQmas4KmzMw?diningMode=DELIVERY&effect=&pl=JTdCJTIyYWRkcmVzcyUyMiUzQSUyMkxpbmNveSVDMyVBMW4lMjAxNzI2JTIyJTJDJTIycmVmZXJlbmNlJTIyJTNBJTIyQ2hJSldZakpnYi0xYVpZUkJwZzBhZFQ4MHFNJTIyJTJDJTIycmVmZXJlbmNlVHlwZSUyMiUzQSUyMmdvb2dsZV9wbGFjZXMlMjIlMkMlMjJsYXRpdHVkZSUyMiUzQS0zNi44MTU0MjIzJTJDJTIybG9uZ2l0dWRlJTIyJTNBLTczLjA2MTI3MjQlN0Q%3D";

const whatsappUrl =
  "https://wa.me/56989351855?text=Hola%20La%20Facultad%2C%20quiero%20consultar%20por%20un%20pedido.";

const instagramUrl = "https://instagram.com/lafacultadbotilleria.cl";

const siteUrl = "https://lafacultadbotilleria.cl";
const stores = [
  {
    id: "freire",
    address: "Freire 1298",
    hours: "Abierto 24 horas",
    image: "/images/sucursal-freire-1088.webp",
    imageSmall: "/images/sucursal-freire-680.webp",
    width: 1088,
    height: 816,
    smallWidth: 680,
  },
  {
    id: "orompello",
    address: "Orompello 616",
    opens: "08:00",
    closes: "00:00",
    get hours() {
      return `Todos los días de ${this.opens} a ${this.closes}`;
    },
    image: "/images/sucursal-orompello.webp",
    imageSmall: "/images/sucursal-orompello-672.webp",
    width: 1344,
    height: 756,
    smallWidth: 672,
  },
] as const;

type Store = (typeof stores)[number];
const [freire, orompello] = stores;
const everyDay = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function mapQuery(store: Store) {
  return encodeURIComponent(`${store.address}, Concepción, Chile`);
}

function mapsUrl(store: Store) {
  return `https://www.google.com/maps/search/?api=1&query=${mapQuery(store)}`;
}

const fourLokoGreenImage =
  "https://retailtimes.co.uk/wp-content/uploads/2023/03/Four-Loko-Apple-min.png";

const minsalUrl = "https://www.minsal.cl/";
const minsalLogoUrl =
  "https://www.minsal.cl/wp-content/uploads/elementor/thumbs/Color_Minsal-rp6xm7imp76ddyzppcvn6ld6q9qfp3z67f0y0mlsvc.png";

const faqs = [
  {
    question: "¿Dónde hay una botillería 24 horas en Concepción?",
    answer:
      `Nuestra sucursal de ${freire.address}, Concepción, atiende las 24 horas, todos los días. ${orompello.address} abre ${orompello.hours.toLowerCase()}. La Facultad también es reconocida como Bodegón.`,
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
    question: "¿Dónde quedan las sucursales de La Facultad?",
    answer:
      "Ambas sucursales están en Concepción, en Freire 1298 y Orompello 616. Puedes reconocer los locales por sus fachadas y abrir la ruta en Google Maps.",
    link: { href: "#sucursales", label: "Ver fotos y ubicaciones" },
  },
];

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://lafacultadbotilleria.cl/#website",
      url: "https://lafacultadbotilleria.cl/",
      name: "La Facultad Botillería",
      alternateName: "La Facultad (Bodegón)",
      inLanguage: "es-CL",
    },
    {
      "@type": "WebPage",
      "@id": "https://lafacultadbotilleria.cl/#webpage",
      url: "https://lafacultadbotilleria.cl/",
      name: "La Facultad (Bodegón) | Botillería 24 horas en Concepción",
      description:
        "Botillería y minimarket en Concepción. Freire 1298 abre 24 horas. También en Orompello 616, con delivery en PedidosYa y Uber Eats.",
      isPartOf: { "@id": "https://lafacultadbotilleria.cl/#website" },
      about: { "@id": "https://lafacultadbotilleria.cl/#organization" },
      inLanguage: "es-CL",
    },
    {
      "@type": "Organization",
      "@id": "https://lafacultadbotilleria.cl/#organization",
      name: "Minimarket & Botillería La Facultad",
      alternateName: "Bodegón",
      url: "https://lafacultadbotilleria.cl/",
      logo: "https://lafacultadbotilleria.cl/images/favicon.png",
      image: "https://lafacultadbotilleria.cl/images/la-facultad-social.png",
      telephone: "+56989351855",
      sameAs: [instagramUrl],
    },
    {
      "@type": "LiquorStore",
      "@id": "https://lafacultadbotilleria.cl/#freire",
      name: "La Facultad Botillería — Freire",
      alternateName: "Bodegón Freire",
      url: `${siteUrl}#${freire.id}`,
      image: `${siteUrl}${freire.image}`,
      hasMap: mapsUrl(freire),
      parentOrganization: {
        "@id": "https://lafacultadbotilleria.cl/#organization",
      },
      telephone: "+56989351855",
      priceRange: "$$",
      currenciesAccepted: "CLP",
      paymentAccepted: "Efectivo, tarjetas y plataformas de delivery",
      address: {
        "@type": "PostalAddress",
        streetAddress: freire.address,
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
        dayOfWeek: everyDay,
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
      url: `${siteUrl}#${orompello.id}`,
      image: `${siteUrl}${orompello.image}`,
      hasMap: mapsUrl(orompello),
      parentOrganization: {
        "@id": "https://lafacultadbotilleria.cl/#organization",
      },
      telephone: "+56989351855",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: orompello.address,
        addressLocality: "Concepción",
        addressRegion: "Biobío",
        addressCountry: "CL",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: everyDay,
        opens: orompello.opens,
        closes: orompello.closes,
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
  ["Cervezas", "Nacionales, artesanales e importadas."],
  ["Destilados", "Pisco, whisky, ron, vodka y tequila."],
  ["Vinos", "Tintos, blancos y espumantes."],
  ["Mixers", "Energéticas, bebidas, hielo y más."],
  ["Minimarket", "Snacks y esenciales para todos los días."],
];

function StorePhoto({ store, featured = false, thumbnail = false }: {
  store: Store;
  featured?: boolean;
  thumbnail?: boolean;
}) {
  return (
    <img
      src={thumbnail ? store.imageSmall : store.image}
      srcSet={thumbnail ? undefined : `${store.imageSmall} ${store.smallWidth}w, ${store.image} ${store.width}w`}
      sizes={thumbnail ? undefined : "(max-width: 760px) calc(100vw - 32px), (max-width: 1220px) 48vw, 582px"}
      alt={thumbnail ? "" : `Fachada de La Facultad Botillería en ${store.address}, Concepción`}
      width={store.width}
      height={store.height}
      loading={featured ? "eager" : "lazy"}
      fetchPriority={featured ? "high" : undefined}
      decoding="async"
    />
  );
}

function StoreCard({ store }: { store: Store }) {
  return (
    <article className={`store-card store-card--${store.id}`} id={store.id}>
      <div className="store-card__image">
        <StorePhoto store={store} />
      </div>
      <div className="store-card__body">
        <div>
          <h3>{store.address}</h3>
          <address>Concepción, Región del Biobío</address>
          <p className="store-card__hours">{store.hours}</p>
        </div>
        <a className="store-card__directions" href={mapsUrl(store)} target="_blank" rel="noreferrer" aria-label={`Cómo llegar a ${store.address} en Google Maps`}>
          Cómo llegar
        </a>
      </div>
    </article>
  );
}

function FooterLocation({ store }: { store: Store }) {
  return (
    <article className="footer-map-card">
      <a className="footer-map-card__photo" href={`#${store.id}`} aria-label={`Ver la sucursal de ${store.address}`}>
        <StorePhoto store={store} thumbnail />
      </a>
      <div className="footer-map-card__info">
        <h3>{store.address}</h3>
        <span>{store.hours}</span>
        <a href={mapsUrl(store)} target="_blank" rel="noreferrer">Abrir en Google Maps</a>
      </div>
      <details className="footer-map-card__map">
        <summary>Ver mapa de {store.address}</summary>
        <iframe
          title={`Mapa de la sucursal ${store.address}`}
          data-map-src={`https://www.google.com/maps?q=${mapQuery(store)}&output=embed`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </details>
    </article>
  );
}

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
        <img src="/images/pedidosya-logo.png" alt="PedidosYa" />
        <strong>Pedir por PedidosYa</strong>
      </a>
      <a
        className="delivery-card delivery-card--uber"
        href={uberEatsUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Pedir en La Facultad por Uber Eats"
      >
        <img src="/images/uber-eats-logo-trimmed.png" alt="Uber Eats" />
        <strong>Pedir por Uber Eats</strong>
      </a>
      <button
        className="delivery-card delivery-card--rappi"
        type="button"
        disabled
        aria-label="Rappi estará disponible próximamente"
      >
        <img src="/images/rappi-logo-trimmed.png" alt="Rappi" />
        <strong>Próximamente en Rappi</strong>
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
            src="/images/la-facultad-horizontal.svg"
            alt="Minimarket y Botillería La Facultad — Del Buen Brindis"
          />
        </a>
        <nav aria-label="Navegación principal">
          <a href="#delivery">Pedir online</a>
          <a href="#productos">Productos</a>
          <a href="#sucursales">Sucursales</a>
          <a href="#preguntas" aria-label="Preguntas frecuentes">Preguntas</a>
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
            <h1 id="hero-title">Botillería y minimarket en Concepción</h1>
            <p className="hero__lead">
              Cervezas, vinos, destilados, energéticas, hielo y snacks. Pide por
              delivery o visítanos en Orompello 616 y en Freire 1298, nuestro local abierto 24 horas.
            </p>
            <div className="hero__actions">
              <a className="button button--light" href="#delivery">
                Elegir app de delivery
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
              <p><strong>La misma historia.</strong> La Facultad también se reconoce como Bodegón.</p>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__photo">
              <StorePhoto store={freire} featured />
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
              <h2 id="delivery-title">Delivery de botillería en Concepción</h2>
            </div>
            <p>
              Consulta el catálogo, el stock y la cobertura en PedidosYa o Uber Eats.
            </p>
          </div>
          <DeliveryButtons />
        </section>

        <section className="products-section" id="productos" aria-labelledby="products-title">
          <div className="section-intro">
            <div>
              <h2 id="products-title">Cervezas, destilados y minimarket</h2>
            </div>
            <p>
              Revisa algunos productos que vendemos. Los formatos y sabores
              disponibles se confirman en las apps de delivery.
            </p>
          </div>

          <div className="product-rail" tabIndex={0} role="region" aria-label="Productos destacados de La Facultad">
            {products.map((product) => (
              <article className={`product-card ${product.className}`} key={product.name}>
                <div className="product-card__image">
                  <img src={product.image} alt={product.name} loading="lazy" />
                </div>
                <p>{product.type}</p>
                <h3>{product.name}</h3>
                <a href="#delivery" aria-label={`Buscar ${product.name} en delivery`}>Buscar en delivery</a>
              </article>
            ))}
          </div>
          <p className="swipe-hint">Desliza para ver más productos</p>

          <div className="category-list" aria-label="Categorías de productos">
            {categories.map(([title, description]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="four-loko" aria-labelledby="four-loko-title">
          <div className="four-loko__image">
            <span className="four-loko__badge">Favorito de la previa</span>
            <img src={fourLokoGreenImage} alt="Lata verde de Four Loko sabor manzana" loading="lazy" />
          </div>
          <div className="four-loko__copy">
            <h2 id="four-loko-title">Four Loko en Concepción</h2>
            <p>
              Consulta sabores y disponibilidad en nuestras plataformas de delivery.
              Venta exclusiva para mayores de 18 años.
            </p>
            <a className="button button--light" href="#delivery">
              Buscar Four Loko
            </a>
          </div>
        </section>

        <section className="stores-section" id="sucursales" aria-labelledby="stores-title">
          <div className="section-intro">
            <div>
              <h2 id="stores-title">Sucursales en Concepción</h2>
            </div>
            <p>Visítanos en Freire 1298 u Orompello 616. Elige tu sucursal para abrir la ruta en Google Maps.</p>
          </div>

          <div className="store-grid">
            {stores.map((store) => <StoreCard key={store.id} store={store} />)}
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
                <p>{faq.answer} {faq.link && <a href={faq.link.href}>{faq.link.label}</a>}</p>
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
        <div className="footer-middle">
          <div>
            <h2>Visítanos</h2>
            {stores.map((store) => <a key={store.id} href={`#${store.id}`}>{store.address}</a>)}
          </div>
          <div>
            <h2>Pide online</h2>
            <a href={pedidosYaUrl} target="_blank" rel="noreferrer">PedidosYa</a>
            <a href={uberEatsUrl} target="_blank" rel="noreferrer">Uber Eats</a>
            <a href="tel:+56989351855" data-contact="phone">Llamar al +56 9 8935 1855</a>
          </div>
          <div className="footer-identity">
            <div className="footer-social">
              <SocialIcon href={instagramUrl} icon="/images/instagram.svg" label="Instagram de La Facultad" />
              <SocialIcon href={whatsappUrl} icon="/images/whatsapp.svg" label="WhatsApp de La Facultad" />
            </div>
            <div className="footer-legacy">
              <span>También conocidos como</span>
              <img
                src="/images/bodegon-logo-web.webp"
                alt="Logo de Bodegón, identidad histórica de La Facultad"
                loading="lazy"
              />
            </div>
          </div>
        </div>
        <div className="footer-map-grid" aria-label="Ubicaciones de La Facultad en Google Maps">
          {stores.map((store) => <FooterLocation key={store.id} store={store} />)}
        </div>
        <div className="footer-responsible">
          <p>Venta de alcohol solo para mayores de 18 años. Si vas a beber, hazlo con responsabilidad.</p>
          <a href={minsalUrl} target="_blank" rel="noreferrer" aria-label="Visitar sitio del Ministerio de Salud de Chile">
            <img src={minsalLogoUrl} alt="Ministerio de Salud de Chile" loading="lazy" />
            <span>Información oficial de salud</span>
          </a>
        </div>
        <div className="footer-bottom">
          <p>
            <a href="/privacy.html">Privacidad y cookies</a>
            <button type="button" className="cookie-settings-link" data-open-cookie-settings>
              Configurar cookies
            </button>
          </p>
          <p>© {new Date().getFullYear()} Minimarket & Botillería La Facultad · Concepción, Chile</p>
        </div>
      </footer>
    </>
  );
}
