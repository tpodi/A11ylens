// MV3 module service worker.
// Day 2: clicking the toolbar icon opens the side panel.
// Day 3: forward SCAN_REQUEST from the side panel to the active tab's content script.

chrome.sidePanel
  .setPanelBehavior({ openPanelOnActionClick: true })
  .catch((err) => console.error("[A11yLens] setPanelBehavior failed", err));
