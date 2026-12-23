export type ScanRequest = { type: "SCAN_REQUEST" };
export type ScanResult  = { type: "SCAN_RESULT"; report: import("./scan-report").ScanReport };
export type ScanError   = { type: "SCAN_ERROR"; message: string };
export type ExtMessage  = ScanRequest | ScanResult | ScanError;
