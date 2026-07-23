import { describe, expect, it } from "vitest";
import { isExternal, targetProps } from "./links";

describe("isExternal", () => {
  it("treats an in-page anchor as internal", () => {
    expect(isExternal("#contact")).toBe(false);
  });

  it("treats a mailto as internal", () => {
    expect(isExternal("mailto:someone@example.com")).toBe(false);
  });

  it("treats an http URL as external", () => {
    expect(isExternal("https://github.com/Brandon-Hale")).toBe(true);
  });
});

describe("targetProps", () => {
  it("opens external destinations in a new tab", () => {
    expect(targetProps("https://x.com/Brandon__Hale")).toEqual({
      target: "_blank",
      rel: "noreferrer",
    });
  });

  it("adds nothing to an in-page anchor", () => {
    expect(targetProps("#experience")).toEqual({});
  });
});
