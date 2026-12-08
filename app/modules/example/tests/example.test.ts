import { describe, it, expect } from "vitest";
import { toSlug } from "../index";

describe("toSlug", () => {
  it("lowercases and hyphenates a title", () => {
    expect(toSlug("  Hello, Deep Modules!  ")).toBe("hello-deep-modules");
  });

  it("drops a straight apostrophe inside a word", () => {
    expect(toSlug("Don't Panic")).toBe("dont-panic");
  });

  it("drops a curly apostrophe inside a word", () => {
    expect(toSlug("Don’t Panic")).toBe("dont-panic");
  });

  it("drops curly apostrophes next to spaces", () => {
    expect(toSlug("Rock ’n’ Roll")).toBe("rock-n-roll");
  });
});
