import { describe, expect, it } from "vitest";
import { accent, collectTodos, hasTodo, strong, todo } from "./types";

describe("hasTodo", () => {
  it("is false for a finished string", () => {
    expect(hasTodo("Associate Software Engineer")).toBe(false);
  });

  it("is false for segments containing only strong runs", () => {
    expect(hasTodo(["Engineer at ", strong("RAC"), "."])).toBe(false);
  });

  it("is false for segments containing only accent runs", () => {
    expect(hasTodo(["It ", accent("demoed well"), "."])).toBe(false);
  });

  it("is true when a todo segment is present", () => {
    expect(hasTodo(["Started ", todo("[start date]")])).toBe(true);
  });

  it("is true when a todo segment is mixed with strong runs", () => {
    expect(hasTodo([strong("RAC"), " · ", todo("[dates]")])).toBe(true);
  });

  it("is false for an empty segment list", () => {
    expect(hasTodo([])).toBe(false);
  });
});

describe("collectTodos", () => {
  it("finds nothing in fully finished content", () => {
    expect(collectTodos({ title: "Engineer", tags: ["React"] })).toEqual([]);
  });

  it("reports the path and text of each gap", () => {
    const found = collectTodos({ role: { title: [todo("[job title]")] } }, "content");
    expect(found).toEqual(["content.role.title[0]: [job title]"]);
  });

  it("does not treat strong or accent runs as gaps", () => {
    expect(collectTodos({ lede: [strong("RAC"), accent("bird")] })).toEqual([]);
  });
});
