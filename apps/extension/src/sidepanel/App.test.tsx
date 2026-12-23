import { describe, it, expect } from "vitest";
import { App } from "./App";

describe("App", () => {
  it("is exported as a function component", () => {
    expect(typeof App).toBe("function");
  });
});
