import { describe, it, expect } from "vitest";
import { toSlug } from "../index";

describe("toSlug", () => {
  it("lowercases and hyphenates a title", () => {
    expect(toSlug("  Hello, Deep Modules!  ")).toBe("hello-deep-modules");
  });

  it("leaves a slug of exactly 60 characters unchanged", () => {
    const title = `${"a".repeat(29)} ${"b".repeat(30)}`;
    expect(toSlug(title)).toBe(`${"a".repeat(29)}-${"b".repeat(30)}`);
    expect(toSlug(title)).toHaveLength(60);
  });

  it("cuts a longer slug at the last hyphen, without splitting a word", () => {
    const slug = toSlug("word ".repeat(30));
    expect(slug).toBe(Array(12).fill("word").join("-"));
    expect(slug).toHaveLength(59);
    expect(slug.endsWith("-")).toBe(false);
  });

  it("cuts to exactly 60 when the 61st character is a hyphen", () => {
    const title = `${"a".repeat(29)} ${"b".repeat(30)} ccc`;
    expect(toSlug(title)).toBe(`${"a".repeat(29)}-${"b".repeat(30)}`);
  });

  it("cuts a word that would run past 60 back to the previous hyphen", () => {
    const title = `${"a".repeat(29)} ${"b".repeat(31)}`;
    expect(toSlug(title)).toBe("a".repeat(29));
  });

  it("cuts a first word longer than 60 characters at 60", () => {
    expect(toSlug("a".repeat(80))).toBe("a".repeat(60));
  });

  it("cuts a long first word at 60 even when more words follow", () => {
    expect(toSlug(`${"a".repeat(80)} tail`)).toBe("a".repeat(60));
  });
});
