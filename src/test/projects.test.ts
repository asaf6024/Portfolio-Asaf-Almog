/// <reference types="node" />
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";

describe("projects data", () => {
  it("has unique titles", () => {
    const titles = projects.map((p) => p.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("points at images that exist in public/", () => {
    const local = projects.map((p) => p.image).filter((src) => src.startsWith("/img/"));
    expect(local.filter((src) => !existsSync(resolve("public", `.${src}`)))).toEqual([]);
  });
});
