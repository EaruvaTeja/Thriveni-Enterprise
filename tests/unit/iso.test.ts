import { describe, it, expect } from "vitest";
import { P, pts, OX, OY, S, buildEraser, buildHouse, type LayerKey, type ShapeNode } from "../../lib/iso";

const SHAPE_TAGS = ["polygon", "polyline", "line", "circle", "text"];
const count = (nodes: ShapeNode[]): number =>
  nodes.reduce((n, node) => n + (SHAPE_TAGS.includes(node.tag) ? 1 : 0) + count(node.children ?? []), 0);
const layer = (key: string) => buildHouse().find((n) => n.props["data-k"] === key)!;
const transformOf = (key: string, selected: LayerKey = "cons") => {
  const node = buildHouse(selected).find((n) => n.props["data-k"] === key)!;
  return (node.props.style as Record<string, string>).transform;
};
const classOf = (key: string, selected: LayerKey = "cons") =>
  buildHouse(selected).find((n) => n.props["data-k"] === key)!.props.className as string;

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

describe("Hero house drawing (buildHouse, ported from design/hero.html)", () => {
  it("draws the layers in the design's order", () => {
    expect(buildHouse().map((n) => n.props["data-k"])).toEqual(["web", "sun", "acc", "plan", "cons", "solar"]);
  });

  it("has the same number of shapes per layer as the design script", () => {
    // Counted from the design's script: web 12, sun 10 (with hit circle), accounts 17,
    // drawings 13, construction 19, solar 33.
    const expected: Record<string, number> = { web: 12, sun: 10, acc: 17, plan: 13, cons: 19, solar: 33 };
    for (const [key, n] of Object.entries(expected)) expect(count([layer(key)]), key).toBe(n);
    expect(count(buildHouse())).toBe(104);
  });

  it("labels the five layers with the design's names", () => {
    const labels = buildHouse()
      .flatMap((g) => g.children![0].children!.filter((c) => c.props.className === "lb"))
      .map((t) => t.text);
    expect(labels).toEqual(["Websites", "Accounts", "Drawings", "Construction", "Solar"]);
  });

  it("starts with Construction selected, as the design does after its first selection", () => {
    expect(classOf("cons")).toBe("ly on");
    expect(classOf("acc")).toBe("ly dim");
    expect(classOf("web")).toBe("ly dim");
    expect(transformOf("acc")).toBe("translateY(0px)");
    expect(transformOf("plan")).toBe("translateY(-20px)");
    expect(transformOf("cons")).toBe("translateY(-40px)");
    expect(transformOf("solar")).toBe("translateY(-110px)");
    expect(transformOf("web")).toBe("translateY(-6px)");
    expect(transformOf("sun")).toBe("translateY(-6px)");
  });

  it("moves the layers the same way when another layer is selected", () => {
    // Solar selected: solar is the top layer, nothing lies above it.
    expect(transformOf("solar", "solar")).toBe("translateY(-60px)");
    expect(transformOf("sun", "solar")).toBe("translateY(-30px)");
    expect(classOf("sun", "solar")).toBe("ly on");
    // Websites selected: it lifts 30 px, the stack does not move up.
    expect(transformOf("web", "web")).toBe("translateY(-30px)");
    expect(transformOf("solar", "web")).toBe("translateY(-60px)");
  });

  it("has the sun's 30 px hit circle, so the sun is easy to hover", () => {
    const sun = layer("sun");
    const hit = sun.children![0].children!.find((c) => c.props.className === "hit");
    expect(hit?.tag).toBe("circle");
    expect(hit?.props.r).toBe(30);
  });

  it("makes the eraser from the house without the hit circle (103 shapes, as the design)", () => {
    const eraser = buildEraser();
    expect(count(eraser)).toBe(103);
    expect(JSON.stringify(eraser)).not.toContain('"hit"');
    expect(eraser.map((g) => g.props.className)).toEqual(["ly", "ly", "ly", "ly", "ly", "ly"]);
  });
});
