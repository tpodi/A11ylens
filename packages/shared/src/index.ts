// Public API for @a11ylens/shared.
// Consumers import from the package root, never from subpaths:
//   import { ScanReportSchema, type ScanReport } from "@a11ylens/shared";

export {
  SeveritySchema,
  ViolationSchema,
  type Severity,
  type Violation,
} from "./violation";

export {
  ScanReportSchema,
  type ScanReport,
} from "./scan-report";

export type {
  ScanRequest,
  ScanResult,
  ScanError,
  ExtMessage,
} from "./messages";
