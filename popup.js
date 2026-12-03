const DEFAULT_SITES = { tokopedia: true, toco: true };
const DEFAULTS = { enabled: true, brightness: 100, contrast: 100, sites: DEFAULT_SITES };

const $ = (id) => document.getElementById(id);
const els = {
  enabled: $("enabled"),
  siteTokopedia: $("siteTokopedia"),
  siteToco: $("siteToco"),
  brightness: $("brightness"),
  contrast: $("contrast"),
  brightnessVal: $("brightnessVal"),
  contrastVal: $("contrastVal"),
  controls: $("controls"),
  reset: $("reset"),
};

function normalizeState(saved) {
  return {
    ...DEFAULTS,
    ...saved,
    sites: { ...DEFAULT_SITES, ...(saved && saved.sites ? saved.sites : {}) },
  };
}

function render(state) {
  els.enabled.checked = state.enabled;
  els.siteTokopedia.checked = state.sites.tokopedia;
  els.siteToco.checked = state.sites.toco;
  els.brightness.value = state.brightness;
  els.contrast.value = state.contrast;
  els.brightnessVal.textContent = state.brightness + "%";
  els.contrastVal.textContent = state.contrast + "%";
  els.controls.classList.toggle("disabled", !state.enabled);
}

function save(partial) {
  chrome.storage.sync.set(partial);
}

function saveSites() {
  save({
    sites: {
      tokopedia: els.siteTokopedia.checked,
      toco: els.siteToco.checked,
    },
  });
}

chrome.storage.sync.get(DEFAULTS, (saved) => render(normalizeState(saved)));

// Sinkron jika diubah lewat pintasan keyboard saat popup terbuka
chrome.storage.onChanged.addListener(() => {
  chrome.storage.sync.get(DEFAULTS, (saved) => render(normalizeState(saved)));
});

els.enabled.addEventListener("change", () => save({ enabled: els.enabled.checked }));
els.siteTokopedia.addEventListener("change", saveSites);
els.siteToco.addEventListener("change", saveSites);
els.brightness.addEventListener("input", () => {
  els.brightnessVal.textContent = els.brightness.value + "%";
  save({ brightness: Number(els.brightness.value) });
});
els.contrast.addEventListener("input", () => {
  els.contrastVal.textContent = els.contrast.value + "%";
  save({ contrast: Number(els.contrast.value) });
});
els.reset.addEventListener("click", () => {
  save({
    brightness: DEFAULTS.brightness,
    contrast: DEFAULTS.contrast,
    sites: { ...DEFAULT_SITES },
  });
});
