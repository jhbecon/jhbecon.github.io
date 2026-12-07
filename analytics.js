// Shared Google Analytics and Cloudflare tracking for every page.
(function () {
  const googleMeasurementId = "G-9NV4M9EZWN";
  const cloudflareToken = "04356dd884c04549ae9d5acd5ff8bae5";

  if (googleMeasurementId) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", googleMeasurementId);

    const googleTag = document.createElement("script");
    googleTag.async = true;
    googleTag.src = "https://www.googletagmanager.com/gtag/js?id=" +
      encodeURIComponent(googleMeasurementId);
    document.head.appendChild(googleTag);
  }

  if (!cloudflareToken) {
    return;
  }

  const beacon = document.createElement("script");
  beacon.defer = true;
  beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
  beacon.setAttribute(
    "data-cf-beacon",
    JSON.stringify({ token: cloudflareToken })
  );

  document.head.appendChild(beacon);
})();
