import { describe, it, expect } from "vitest";
import { toSlug } from "../index";

describe("toSlug", () => {
  it("lowercases and hyphenates a title", () => {
    expect(toSlug("  Hello, Deep Modules!  ")).toBe("hello-deep-modules");
  });

  it("turns a spaced & into and", () => {
    expect(toSlug("Salt & Pepper")).toBe("salt-and-pepper");
  });

  it("turns an unspaced & into and", () => {
    expect(toSlug("R&D")).toBe("r-and-d");
  });

  it("turns every & in a title into and", () => {
    expect(toSlug("Fish & Chips & Peas")).toBe("fish-and-chips-and-peas");
  });
});
