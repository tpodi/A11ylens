export default {
  manifest_version: 3,
  name: "A11yLens",
  version: "0.0.1",
  description: "Scan the current page for WCAG 2.2 A/AA accessibility violations.",
  permissions: ["activeTab", "scripting", "storage", "sidePanel"],
  action: {
    default_title: "Scan page for accessibility issues",
  },
  side_panel: {
    default_path: "src/sidepanel/sidepanel.html",
  },
  background: {
    service_worker: "src/service-worker.ts",
    type: "module",
  },
};
