(() => {
  const storageKey = "lafacultad_cookie_consent";
  const banner = document.getElementById("cookie-banner");
  const dataLayer = window.dataLayer = window.dataLayer || [];
  const advertisingDenied = {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  };
  let consent;
  let tagManagerStarted = false;

  function gtag() {
    dataLayer.push(arguments);
  }

  gtag("consent", "default", {
    ...advertisingDenied,
    analytics_storage: "denied",
    functionality_storage: "granted",
    security_storage: "granted",
  });

  try {
    consent = localStorage.getItem(storageKey);
  } catch {
    // Consent still works for this visit when browser storage is unavailable.
  }

  function loadAnalytics() {
    if (tagManagerStarted) return;
    tagManagerStarted = true;
    gtag("consent", "update", { ...advertisingDenied, analytics_storage: "granted" });
    dataLayer.push({ event: "gtm.js", "gtm.start": Date.now() });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtm.js?id=GTM-MLF7L6K8";
    document.head.append(script);
  }

  function clearAnalyticsCookies() {
    for (const cookie of document.cookie.split(";")) {
      const name = cookie.trim().split("=", 1)[0];
      if (!/^_ga(?:_[A-Za-z0-9_]+)?$/.test(name)) continue;
      document.cookie = `${name}=; Max-Age=0; Path=/`;
      if (location.hostname === "lafacultadbotilleria.cl" || location.hostname.endsWith(".lafacultadbotilleria.cl")) {
        document.cookie = `${name}=; Max-Age=0; Path=/; Domain=lafacultadbotilleria.cl`;
      }
    }
  }

  if (consent === "accepted") loadAnalytics();
  banner.hidden = consent === "accepted" || consent === "rejected";

  document.querySelectorAll("[data-cookie-consent]").forEach((button) => {
    button.addEventListener("click", () => {
      consent = button.dataset.cookieConsent;
      let saved = false;
      try {
        localStorage.setItem(storageKey, consent);
        saved = true;
      } catch {
        // The user's choice still applies to the current page.
      }

      banner.hidden = true;
      if (consent === "accepted") {
        loadAnalytics();
      } else if (tagManagerStarted) {
        gtag("consent", "update", { ...advertisingDenied, analytics_storage: "denied" });
        clearAnalyticsCookies();
        // Reload with the stored rejection to unload the third-party script.
        if (saved) location.reload();
      }
    });
  });

  document.querySelectorAll("[data-open-cookie-settings]").forEach((button) => {
    button.addEventListener("click", () => {
      banner.hidden = false;
      banner.querySelector("button").focus();
    });
  });

  document.addEventListener("click", (event) => {
    if (consent !== "accepted" || !(event.target instanceof Element)) return;
    const link = event.target.closest("a[data-contact]");
    if (!link) return;
    const method = link.dataset.contact;
    dataLayer.push({ event: `click_${method}`, contact_method: method, link_url: link.href });
  });

  document.querySelectorAll(".footer-map-card__map").forEach((details) => {
    const frame = details.querySelector("[data-map-src]");
    function loadMap() {
      if (details.open && frame.dataset.mapSrc) {
        frame.src = frame.dataset.mapSrc;
        delete frame.dataset.mapSrc;
      }
    }
    details.addEventListener("toggle", loadMap);
    loadMap();
  });
})();
