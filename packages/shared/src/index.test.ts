import { describe, it, expect } from "vitest";
import { ScanReportSchema, ViolationSchema } from "./index";

describe("shared barrel", () => {
  it("re-exports schemas from the package root", () => {
    expect(typeof ViolationSchema.parse).toBe("function");
    expect(typeof ScanReportSchema.parse).toBe("function");
  });
});
