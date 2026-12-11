import { describe, expect, it } from "vitest";
import { unorderedList } from "./unorderedList";

describe("unorderedList", () => {
  it("leaves an empty list item ready for typing", () => {
    expect(unorderedList("", 0, 0)).toEqual({ value: "- ", start: 2, end: 2 });
  });
  it("marks the current line when the caret is inside text", () => {
    expect(unorderedList("one\ntwo", 5, 5)).toEqual({ value: "one\n- two", start: 7, end: 7 });
  });
  it("marks selected lines and leaves the following line alone", () => {
    expect(unorderedList("a\nb\nc", 0, 4)).toEqual({ value: "- a\n- b\nc", start: 2, end: 8 });
  });
});
