import { describe, it, expect } from "vitest";
import { F, generateContours } from "../../lib/contour";

describe("Contour Map Generator (contour.ts)", () => {
  it("calculates hill elevation field function F(x, y)", () => {
    // F21 (U-B07): pinned value at the peak of the first hill. The neighbouring hills add to it (1.194, not 1).
    // The old check (> 0.5) would pass after most changes to the hills. Update this number only when the hills change on purpose.
    const v = F(1150, 330);
    expect(v).toBeCloseTo(1.1938, 3);
  });

  it("generates valid SVG contour paths and elevation labels", () => {
    const svgContent = generateContours();
    expect(svgContent).toContain('<path class="');
    expect(svgContent).toContain("elv");
  });

  it("has the design's line counts: 15 contour paths (12 thin, 3 thick) and 3 labels", () => {
    // design/hero.html draws levels 1 to 15; every fourth level is thick and labelled.
    const svgContent = generateContours();
    expect(svgContent.match(/<path /g)?.length).toBe(15);
    expect(svgContent.match(/class="ct2"/g)?.length).toBe(3);
    expect(svgContent.match(/class="elv"/g)?.length).toBe(3);
  });
});
