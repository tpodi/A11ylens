// Content script stub. Day 3 replaces this with axe-core scanning.
console.debug("[A11yLens] content script loaded");

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message && message.type === "SCAN_REQUEST") {
    sendResponse({ type: "SCAN_ERROR", message: "scan not implemented yet" });
  }
  return false;
});
