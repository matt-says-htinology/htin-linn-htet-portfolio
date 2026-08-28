import { describe, it, expect } from "vitest";
import { slugify } from "./utils";

describe("slugify", () => {
  it("lowercases and hyphenates", () => {
    expect(slugify("My Portfolio Site")).toBe("my-portfolio-site");
  });

  it("removes special characters", () => {
    expect(slugify("Next.js & React!")).toBe("nextjs-react");
  });

  it("collapses duplicate hyphens", () => {
    expect(slugify("Hello -- World")).toBe("hello-world");
  });
});