const videoSize = document.getElementById("videoSize");
const hideShorts = document.getElementById("hideShorts");
const sizeText = document.getElementById("sizeText");

function showSize() {
  sizeText.value = `${videoSize.value} px`;
}

videoSize.addEventListener("input", () => {
  showSize();
  chrome.storage.local.set({ videoSize: videoSize.valueAsNumber });
});

hideShorts.addEventListener("change", () => {
  chrome.storage.local.set({ hideShorts: hideShorts.checked });
});

chrome.storage.local.get(DEFAULTS).then((settings) => {
  videoSize.value = settings.videoSize;
  showSize();
  hideShorts.checked = settings.hideShorts;
});
