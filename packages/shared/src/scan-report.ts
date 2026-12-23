import { z } from "zod";
import { ViolationSchema, SeveritySchema } from "./violation";

export const ScanReportSchema = z.object({
  id: z.string().optional(),     // assigned by backend later
  url: z.string(),
  timestamp: z.string().datetime(),
  violations: z.array(ViolationSchema),
  summary: z.object({
    total: z.number().int().nonnegative(),
    bySeverity: z.record(SeveritySchema, z.number().int().nonnegative()),
  }),
});
export type ScanReport = z.infer<typeof ScanReportSchema>;
