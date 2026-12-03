(() => {
  "use strict";

  const DEFAULT_SITES = { tokopedia: true, toco: true };
  const DEFAULTS = { enabled: true, brightness: 100, contrast: 100, sites: DEFAULT_SITES };
  const root = document.documentElement;
  const siteKey = location.hostname === "toco.id" || location.hostname.endsWith(".toco.id")
    ? "toco"
    : "tokopedia";

  function normalizeState(saved) {
    return {
      ...DEFAULTS,
      ...saved,
      sites: { ...DEFAULT_SITES, ...(saved && saved.sites ? saved.sites : {}) },
    };
  }

  function isActive(state) {
    return Boolean(state.enabled && state.sites[siteKey]);
  }

  function apply(state) {
    if (isActive(state)) {
      root.setAttribute("data-tkp-dark", "on");
      root.style.setProperty("--tkp-brightness", String(state.brightness / 100));
      root.style.setProperty("--tkp-contrast", String(state.contrast / 100));
    } else {
      root.removeAttribute("data-tkp-dark");
      root.style.removeProperty("--tkp-brightness");
      root.style.removeProperty("--tkp-contrast");
    }
  }

  // Terapkan default secepat mungkin (document_start) agar tidak ada flash putih,
  // lalu sesuaikan dengan pengaturan tersimpan.
  apply(DEFAULTS);

  chrome.storage.sync.get(DEFAULTS, (saved) => apply(normalizeState(saved)));

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "sync") return;
    chrome.storage.sync.get(DEFAULTS, (saved) => apply(normalizeState(saved)));
  });

  // Tokopedia & Toco adalah SPA; pastikan atribut tidak hilang jika <html> di-reset.
  new MutationObserver(() => {
    chrome.storage.sync.get(DEFAULTS, (saved) => {
      const state = normalizeState(saved);
      const isOn = root.getAttribute("data-tkp-dark") === "on";
      if (isActive(state) !== isOn) apply(state);
    });
  }).observe(root, { attributes: true, attributeFilter: ["data-tkp-dark"] });
})();
