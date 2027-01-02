import { describe, expect, it } from "vitest";
import { commits } from "@/data/commits";

describe("commits data", () => {
  // The year counter and the commit animation in index.css assume ten consecutive years.
  it("has ten consecutive years", () => {
    expect(commits.map((c) => c.year)).toEqual(Array.from({ length: 10 }, (_, i) => 2018 + i));
  });
});
