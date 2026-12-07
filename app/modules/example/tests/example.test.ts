import { describe, it, expect } from "vitest";
import { toSlug } from "../index";

describe("toSlug", () => {
  it("lowercases and hyphenates a title", () => {
    expect(toSlug("  Hello, Deep Modules!  ")).toBe("hello-deep-modules");
  });

  it("keeps accented letters as their plain letters", () => {
    expect(toSlug("Café Crème")).toBe("cafe-creme");
  });

  it("transliterates rings and umlauts on capitals and lowercase", () => {
    expect(toSlug("Ångström Über")).toBe("angstrom-uber");
  });

  it("leaves plain ASCII titles with digits unchanged", () => {
    expect(toSlug("Lesson 12: Intro to SQL")).toBe("lesson-12-intro-to-sql");
  });
});
