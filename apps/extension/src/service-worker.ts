// MV3 module service worker.
// Clicking the toolbar icon opens the side panel.
// Guard the API: it is Chrome 114+ and absent in some Chromium forks.

if (chrome.sidePanel?.setPanelBehavior) {
  chrome.sidePanel
    .setPanelBehavior({ openPanelOnActionClick: true })
    .catch((err) => console.error("[A11yLens] setPanelBehavior failed", err));
} else {
  console.warn("[A11yLens] chrome.sidePanel API unavailable; panel opens via toolbar menu");
}
