const pedidosYaUrl =
  "https://www.pedidosya.cl/restaurantes/gran-concepcion/botilleria-bodegon-1126e0b7-1f08-488c-8bd8-b3b20c78984d-menu";

const uberEatsUrl =
  "https://www.ubereats.com/cl/store/bodegon-20-botilleria-minimarket-concepcion/HsXE_kgzUj2YQmas4KmzMw?diningMode=DELIVERY&effect=&pl=JTdCJTIyYWRkcmVzcyUyMiUzQSUyMkxpbmNveSVDMyVBMW4lMjAxNzI2JTIyJTJDJTIycmVmZXJlbmNlJTIyJTNBJTIyQ2hJSldZakpnYi0xYVpZUkJwZzBhZFQ4MHFNJTIyJTJDJTIycmVmZXJlbmNlVHlwZSUyMiUzQSUyMmdvb2dsZV9wbGFjZXMlMjIlMkMlMjJsYXRpdHVkZSUyMiUzQS0zNi44MTU0MjIzJTJDJTIybG9uZ2l0dWRlJTIyJTNBLTczLjA2MTI3MjQlN0Q%3D";

const whatsappUrl =
  "https://wa.me/56989351855?text=Hola%20La%20Facultad%2C%20quiero%20consultar%20por%20un%20pedido.";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "#organization",
      name: "Minimarket & Botillería La Facultad (Bodegón)",
      alternateName: "La Facultad Botillería",
      url: "/",
      logo: "/images/la-facultad-logo.png",
      telephone: "+56989351855",
      sameAs: ["https://instagram.com/lafacultadbotilleria.cl"],
    },
    {
      "@type": "LiquorStore",
      "@id": "#freire",
      name: "La Facultad Botillería · Freire",
      image: "/images/sucursal-freire.webp",
      parentOrganization: { "@id": "#organization" },
      telephone: "+56989351855",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Freire 1298",
        addressLocality: "Concepción",
        addressRegion: "Biobío",
        postalCode: "4030621",
        addressCountry: "CL",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: -36.825,
        longitude: -73.055,
      },
      areaServed: "Concepción, Chile",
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
    },
    {
      "@type": "ConvenienceStore",
      "@id": "#orompello",
      name: "La Facultad Botillería · Orompello",
      parentOrganization: { "@id": "#organization" },
      telephone: "+56989351855",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Orompello 616",
        addressLocality: "Concepción",
        addressRegion: "Biobío",
        addressCountry: "CL",
      },
      areaServed: "Concepción, Chile",
    },
  ],
};

const categories = [
  {
    number: "01",
    title: "Cervezas frías",
    text: "Latas, botellas, formatos grandes, nacionales e importadas para cada junta.",
  },
  {
    number: "02",
    title: "Destilados & vinos",
    text: "Whisky, ron, vodka, pisco, tequila, espumantes y vinos para celebrar bien.",
  },
  {
    number: "03",
    title: "Energéticas & mixers",
    text: "Todo para armar el brindis: bebidas, hielo, energéticas y acompañamientos.",
  },
  {
    number: "04",
    title: "Minimarket",
    text: "Snacks, helados, básicos del día a día, limpieza y mucho más, cuando lo necesitas.",
  },
];

const faqs = [
  {
    question: "¿La Facultad es una botillería en Concepción?",
    answer:
      "Sí. La Facultad es minimarket y botillería en Concepción, antes conocida como Bodegón. Tenemos sucursales en Freire 1298 y Orompello 616.",
  },
  {
    question: "¿Cómo hago un pedido a domicilio?",
    answer:
      "Puedes pedir por PedidosYa o Uber Eats. También puedes escribirnos por WhatsApp para consultar disponibilidad, productos y atención.",
  },
  {
    question: "¿Qué venden en La Facultad?",
    answer:
      "Tenemos un catálogo amplio de cervezas, destilados, vinos, espumantes, bebidas, energéticas, hielo, snacks y productos de minimarket.",
  },
];

function DeliveryButtons({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`delivery-buttons${compact ? " delivery-buttons--compact" : ""}`}>
      <a
        className="delivery-button delivery-button--pedidosya"
        href={pedidosYaUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Pedir por PedidosYa, abre en una nueva pestaña"
      >
        <img src="/images/pedidosya-logo.png" alt="PedidosYa" />
        <span>Pide ahora</span>
      </a>
      <a
        className="delivery-button delivery-button--uber"
        href={uberEatsUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Pedir por Uber Eats, abre en una nueva pestaña"
      >
        <img src="/images/uber-eats-logo.png" alt="Uber Eats" />
        <span>Pide ahora</span>
      </a>
      <button
        className="delivery-button delivery-button--rappi"
        type="button"
        disabled
        aria-describedby="rappi-hint"
      >
        <img src="/images/rappi-logo.png" alt="Rappi" />
        <span id="rappi-hint">Pronto</span>
      </button>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="La Facultad, inicio">
          <img src="/images/la-facultad-logo.png" alt="La Facultad" />
          <span>
            <strong>LA FACULTAD</strong>
            <small>Minimarket & Botillería</small>
          </span>
        </a>
        <nav aria-label="Navegación principal">
          <a href="#delivery">Pide online</a>
          <a href="#sucursales">Sucursales</a>
          <a href="#productos">Productos</a>
        </nav>
        <a className="header-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">
          <span aria-hidden="true">◉</span> WhatsApp
        </a>
      </header>

      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero__pattern" aria-hidden="true" />
        <div className="hero__content">
          <p className="eyebrow">Concepción, Chile · Todos los días</p>
          <h1 id="hero-title">
            El buen brindis <em>empieza</em> aquí.
          </h1>
          <p className="hero__lead">
            Botillería y minimarket en Concepción. Cervezas, destilados, vinos,
            snacks y lo que necesitas, a un pedido de distancia.
          </p>
          <div className="hero__status">
            <span className="status-dot" aria-hidden="true" /> Atención 24 horas en Freire
          </div>
          <div className="hero__actions">
            <a className="button button--gold" href="#delivery">
              Pedir a domicilio <span aria-hidden="true">→</span>
            </a>
            <a className="button button--ghost" href={whatsappUrl} target="_blank" rel="noreferrer">
              Hablar por WhatsApp
            </a>
          </div>
        </div>
        <div className="hero__marks" aria-label="La Facultad, antes Bodegón">
          <div className="seal-ring">
            <img src="/images/la-facultad-logo.png" alt="Logo La Facultad" />
          </div>
          <p>Antes Bodegón</p>
          <img className="legacy-logo" src="/images/bodegon-logo.png" alt="Logo histórico Bodegón" />
        </div>
      </section>

      <section className="delivery-section" id="delivery" aria-labelledby="delivery-title">
        <div className="section-heading section-heading--center">
          <p className="eyebrow">Delivery en Concepción</p>
          <h2 id="delivery-title">Tu pedido, como te quede más cómodo.</h2>
          <p>
            Elige tu app favorita y recibe tus favoritos de botillería y minimarket.
          </p>
        </div>
        <DeliveryButtons />
        <p className="delivery-note">Rappi estará disponible próximamente.</p>
      </section>

      <section className="products-section" id="productos" aria-labelledby="products-title">
        <div className="section-heading">
          <p className="eyebrow">El catálogo de la casa</p>
          <h2 id="products-title">Más que una botillería.</h2>
          <p>
            Un surtido pensado para la previa, una celebración o resolver lo esencial del día.
          </p>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <article className="category-card" key={category.number}>
              <span>{category.number}</span>
              <h3>{category.title}</h3>
              <p>{category.text}</p>
              <a href="#delivery">Ver opciones de delivery <b aria-hidden="true">↗</b></a>
            </article>
          ))}
        </div>
      </section>

      <section className="four-loko" aria-labelledby="four-loko-title">
        <div className="four-loko__copy">
          <p className="eyebrow">Favorito de la previa</p>
          <h2 id="four-loko-title">Una junta sin plan. <em>Four Loko</em> en la mesa.</h2>
          <p>
            Encuentra tus bebidas favoritas y arma la noche con delivery en Concepción.
          </p>
          <a className="button button--dark" href="#delivery">
            Encuéntralo en delivery <span aria-hidden="true">→</span>
          </a>
          <small>Venta de alcohol solo para mayores de 18 años. Consume con responsabilidad.</small>
        </div>
        <div className="four-loko__art" aria-label="Lata Four Loko">
          <span className="burst burst--one" aria-hidden="true">✦</span>
          <span className="burst burst--two" aria-hidden="true">✦</span>
          <img src="/images/four-loko-can.png" alt="Lata Four Loko" />
          <p>La previa se aprueba.</p>
        </div>
      </section>

      <section className="stores-section" id="sucursales" aria-labelledby="stores-title">
        <div className="section-heading section-heading--center">
          <p className="eyebrow">Dos sucursales en Concepción</p>
          <h2 id="stores-title">Cerca cuando lo necesitas.</h2>
        </div>
        <div className="store-grid">
          <article className="store-card store-card--photo">
            <div className="store-card__image">
              <img src="/images/sucursal-freire.webp" alt="Exterior de la sucursal La Facultad en Freire 1298, Concepción" />
              <span>24 HRS</span>
            </div>
            <div className="store-card__body">
              <p className="store-card__label">Sucursal 01</p>
              <h3>Freire 1298</h3>
              <p>Concepción, Biobío · Atención 24 horas.</p>
              <a href="https://www.google.com/maps/search/?api=1&query=Freire+1298,+Concepción" target="_blank" rel="noreferrer">
                Cómo llegar <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
          <article className="store-card store-card--placeholder">
            <div className="photo-placeholder">
              <span aria-hidden="true">⌑</span>
              <p>Próxima foto de sucursal</p>
              <small>Espacio reservado para Orompello</small>
            </div>
            <div className="store-card__body">
              <p className="store-card__label">Sucursal 02</p>
              <h3>Orompello 616</h3>
              <p>Concepción, Biobío · Consulta horarios y disponibilidad.</p>
              <a href="https://www.google.com/maps/search/?api=1&query=Orompello+616,+Concepción" target="_blank" rel="noreferrer">
                Cómo llegar <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="contact-strip" aria-labelledby="contact-title">
        <p className="eyebrow">¿Buscas algo específico?</p>
        <h2 id="contact-title">Escríbenos y te ayudamos.</h2>
        <p>Consulta por productos, stock o atención de tu sucursal más cercana.</p>
        <a className="button button--gold" href={whatsappUrl} target="_blank" rel="noreferrer">
          +56 9 8935 1855 <span aria-hidden="true">→</span>
        </a>
      </section>

      <section className="faq-section" aria-labelledby="faq-title">
        <div className="section-heading">
          <p className="eyebrow">Preguntas frecuentes</p>
          <h2 id="faq-title">La Facultad te responde.</h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}<span aria-hidden="true">+</span></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-brand">
          <img src="/images/la-facultad-logo.png" alt="La Facultad" />
          <div>
            <strong>LA FACULTAD</strong>
            <p>Minimarket & Botillería</p>
          </div>
        </div>
        <div className="footer-links">
          <a href="https://instagram.com/lafacultadbotilleria.cl" target="_blank" rel="noreferrer">Instagram</a>
          <a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href="#sucursales">Sucursales</a>
        </div>
        <div className="footer-legal">
          <p>La Facultad · Antes Bodegón · Concepción, Chile</p>
          <p>Venta de alcohol solo para mayores de 18 años.</p>
        </div>
      </footer>
    </main>
  );
}
