import { describe, it, expect } from "vitest";
import { F, generateContours } from "../../lib/contour";

describe("Contour Map Generator (contour.ts)", () => {
  it("calculates hill elevation field function F(x, y)", () => {
    const v = F(1150, 330);
    expect(v).toBeGreaterThan(0.5);
  });

  it("generates valid SVG contour paths and elevation labels", () => {
    const svgContent = generateContours();
    expect(svgContent).toContain('<path class="');
    expect(svgContent).toContain("elv");
  });
});
