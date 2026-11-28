import { describe, it, expect } from "vitest";
import { P, pts, OX, OY, S } from "../../lib/iso";

describe("Isometric Math (iso.ts)", () => {
  it("calculates origin point correctly at (0,0,0)", () => {
    const point = P(0, 0, 0);
    expect(point).toEqual([OX, OY]);
  });

  it("calculates projected coordinates for a given x, y, z", () => {
    const point = P(1, 1, 1);
    expect(point[0]).toBeCloseTo(OX);
    expect(point[1]).toBeCloseTo(OY + 1 * 0.5 * S * 2 - 1 * S);
  });

  it("formats points string correctly for SVG polygon", () => {
    const pointsString = pts([
      [0, 0, 0],
      [1, 0, 0],
    ]);
    expect(pointsString).toContain("330.0,430.0");
  });
});
