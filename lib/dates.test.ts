import { describe, expect, it } from "vitest";
import { formatMonth, formatRange } from "./dates";

describe("formatMonth", () => {
  it("formats a month to abbreviated month and year", () => {
    expect(formatMonth("2026-04")).toBe("Apr 2026");
  });

  it("formats January correctly", () => {
    expect(formatMonth("2024-01")).toBe("Jan 2024");
  });

  it("formats December correctly", () => {
    expect(formatMonth("2023-12")).toBe("Dec 2023");
  });

  it("returns a bare year unchanged", () => {
    expect(formatMonth("2026")).toBe("2026");
  });
});

describe("formatRange", () => {
  it("joins start and end with an em dash", () => {
    expect(formatRange("2024-07", "2026-04")).toBe("Jul 2024 — Apr 2026");
  });

  it("renders a null end as Present", () => {
    expect(formatRange("2026-04", null)).toBe("Apr 2026 — Present");
  });

  it("collapses a single month to one label", () => {
    expect(formatRange("2024-02", "2024-02")).toBe("Feb 2024");
  });
});
