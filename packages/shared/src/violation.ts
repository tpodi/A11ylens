import { z } from "zod";

export const SeveritySchema = z.enum(["critical", "serious", "moderate", "minor"]);
export type Severity = z.infer<typeof SeveritySchema>;

export const ViolationSchema = z.object({
  ruleId: z.string(),            // axe rule id, e.g. "image-alt"
  impact: SeveritySchema,
  help: z.string(),
  helpUrl: z.string().url(),
  description: z.string(),
  selector: z.string(),          // CSS selector of the offending element
  html: z.string(),              // element snippet
  wcagTags: z.array(z.string()), // e.g. ["wcag2a","wcag111"]
});
export type Violation = z.infer<typeof ViolationSchema>;
