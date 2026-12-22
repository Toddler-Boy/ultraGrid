const root = document.documentElement;

async function apply() {
  const settings = await chrome.storage.local.get(DEFAULTS);
  root.style.setProperty("--home-grid-video-size", `${settings.videoSize}px`);
  root.toggleAttribute("home-grid-hide-shorts", settings.hideShorts);
}

chrome.storage.onChanged.addListener(apply);
apply();
