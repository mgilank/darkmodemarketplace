const DEFAULT_SITES = { tokopedia: true, toco: true };
const DEFAULTS = { enabled: true, brightness: 100, contrast: 100, sites: DEFAULT_SITES };

chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "toggle-dark-mode") return;
  const saved = await chrome.storage.sync.get(DEFAULTS);
  await chrome.storage.sync.set({ enabled: !saved.enabled });
});

chrome.runtime.onInstalled.addListener(async () => {
  const saved = await chrome.storage.sync.get(null);
  await chrome.storage.sync.set({
    ...DEFAULTS,
    ...saved,
    sites: { ...DEFAULT_SITES, ...(saved.sites || {}) },
  });
});
