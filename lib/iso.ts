// Isometric drawing of the hero house, ported from the script in design/hero.html (plan 7.1, T3.1.2).
// Every shape, number and class name follows the design. The server renders the result.

export type LayerKey = "solar" | "cons" | "plan" | "acc" | "web";
export type AllLayerKey = LayerKey | "sun";

import { serviceByIsoKey } from "../content/services";

export const STACK: LayerKey[] = ["acc", "plan", "cons", "solar"];
export const KEYS: LayerKey[] = ["solar", "cons", "plan", "acc", "web"];

export const S = 34;
export const OX = 330;
export const OY = 430;

export function P(x: number, y: number, z: number): [number, number] {
  return [
    OX + (x - y) * 0.866 * S,
    OY + (x + y) * 0.5 * S - z * S,
  ];
}

export function pts(a: [number, number, number][]): string {
  return a
    .map((p) => {
      const q = P(p[0], p[1], p[2]);
      return `${q[0].toFixed(1)},${q[1].toFixed(1)}`;
    })
    .join(" ");
}

type Vec3 = [number, number, number];

/** One SVG element of the drawing. `props` use React names (className, fontSize, style). */
export interface ShapeNode {
  tag: "g" | "line" | "polyline" | "polygon" | "circle" | "text";
  props: Record<string, string | number | Record<string, string>>;
  children?: ShapeNode[];
  text?: string;
}

const Y = -5.4; // depth of the website window and the sun, in front of the house

/** A layer group. `selected` decides its place in the exploded view, as the design's pick() does. */
function layerGroup(key: AllLayerKey, selected: LayerKey, offset: number, children: ShapeNode[]): ShapeNode {
  const on = key === selected || (key === "sun" && selected === "solar");
  const dim = !on;
  return {
    tag: "g",
    props: {
      className: `ly${on ? " on" : ""}${dim ? " dim" : ""}`,
      "data-k": key,
      style: { transform: `translateY(${offset}px)` },
    },
    children: [{ tag: "g", props: { className: "in" }, children }],
  };
}

/** Builds the whole house, with the layer named by `selected` pulled out of the stack. */
export function buildHouse(selected: LayerKey = "cons"): ShapeNode[] {
  const out: ShapeNode[] = [];
  const selIndex = STACK.indexOf(selected);

  // Position of a stacked layer (design: translateY(-j*20 - 50 when above the selected one)).
  const stackOffset = (key: LayerKey) => {
    const j = STACK.indexOf(key);
    return -j * 20 - (selIndex >= 0 && j > selIndex ? 50 : 0);
  };

  const shape = (tag: "polygon" | "polyline", points: Vec3[], className: string): ShapeNode => ({
    tag,
    props: { points: pts(points), className },
  });
  const poly = (list: ShapeNode[], points: Vec3[], className: string) => list.push(shape("polygon", points, className));
  const ln = (list: ShapeNode[], points: Vec3[], className = "ln") => list.push(shape("polyline", points, className));
  const box = (list: ShapeNode[], x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) => {
    poly(list, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], "t");
    poly(list, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], "a");
    poly(list, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], "b");
  };
  const txt = (list: ShapeNode[], s: string, x: number, y: number, z: number) => {
    const p = P(x, y, z);
    list.push({
      tag: "text",
      props: {
        transform: `matrix(${0.866 * S} ${0.5 * S} ${-0.866 * S} ${0.5 * S} ${p[0]} ${p[1]})`,
        fontSize: 0.46,
        className: "tx",
      },
      text: s,
    });
  };

  // Label, leader line and dot for a layer, plus the layer's own list of shapes.
  const label = (name: string, half: number, zmid: number, anchor?: [number, number]): ShapeNode[] => {
    const a = anchor ?? P(half, -half, zmid);
    return [
      { tag: "line", props: { x1: a[0] + 10, y1: a[1], x2: a[0] + 40, y2: a[1], className: "lbl" } },
      { tag: "circle", props: { cx: a[0] + 10, cy: a[1], r: 3.5, className: "dotl lbl" } },
      { tag: "text", props: { x: a[0] + 48, y: a[1] + 4, className: "lb" }, text: name },
    ];
  };

  // Websites: a browser window floating behind the house (drawn first).
  const webAnchor = P(4.2, Y, 3.4);
  const web: ShapeNode[] = label(serviceByIsoKey("web").name, 0, 0, webAnchor);
  const q = (list: ShapeNode[], x0: number, x1: number, z0: number, z1: number, className: string) =>
    poly(list, [[x0, Y, z0], [x1, Y, z0], [x1, Y, z1], [x0, Y, z1]], className);
  q(web, -0.2, 4.2, 1.5, 5.3, "t");
  q(web, -0.2, 4.2, 4.9, 5.3, "b");
  [0.1, 0.45, 0.8].forEach((x) => {
    const p = P(x, Y, 5.1);
    web.push({ tag: "circle", props: { cx: p[0], cy: p[1], r: 2.4, className: "dot" } });
  });
  q(web, 0.3, 3.7, 3.4, 4.6, "win");
  for (let c = 0; c < 3; c++) q(web, 0.3 + c * 1.2, 1.2 + c * 1.2, 1.9, 3.1, "win");
  out.push(layerGroup("web", selected, selected === "web" ? -30 : -6, web));

  // Sun: its own group, same place, linked to Solar. The hit circle is added last.
  const sp = P(2, Y, 7.1);
  const sun: ShapeNode[] = [{ tag: "circle", props: { cx: sp[0], cy: sp[1], r: 12, className: "sun" } }];
  for (let k = 0; k < 8; k++) {
    const an = (k * Math.PI) / 4;
    sun.push({
      tag: "line",
      props: {
        x1: sp[0] + Math.cos(an) * 18,
        y1: sp[1] + Math.sin(an) * 18,
        x2: sp[0] + Math.cos(an) * 25,
        y2: sp[1] + Math.sin(an) * 25,
        className: "ln",
      },
    });
  }
  sun.push({ tag: "circle", props: { cx: sp[0], cy: sp[1], r: 30, className: "hit" } });
  out.push(layerGroup("sun", selected, selected === "solar" ? -30 : -6, sun));

  // Accounts: ledger slab with lines and Dr, Cr, Bal.
  const acc: ShapeNode[] = label(serviceByIsoKey("acc").name, 3.5, 0.25);
  box(acc, -3.5, -3.5, 0, 3.5, 3.5, 0.5);
  for (let r = 0; r < 6; r++) ln(acc, [[-3, -2.6 + r * 1.04, 0.5], [3, -2.6 + r * 1.04, 0.5]]);
  ln(acc, [[-1.1, -3, 0.5], [-1.1, 3, 0.5]]);
  ln(acc, [[1.2, -3, 0.5], [1.2, 3, 0.5]]);
  txt(acc, "Dr", -2.7, -2.15, 0.5);
  txt(acc, "Cr", -0.8, -2.15, 0.5);
  txt(acc, "Bal", 1.4, -2.15, 0.5);
  out.push(layerGroup("acc", selected, stackOffset("acc"), acc));

  // Drawings: plan sheet with walls and a dimension line.
  const plan: ShapeNode[] = label(serviceByIsoKey("plan").name, 3.2, 0.56);
  box(plan, -3.2, -3.2, 0.5, 3.2, 3.2, 0.62);
  ln(plan, [[-2.4, -2.4, 0.62], [2.4, -2.4, 0.62], [2.4, 2.4, 0.62], [-2.4, 2.4, 0.62], [-2.4, -2.4, 0.62]], "wl");
  ln(plan, [[0, -2.4, 0.62], [0, 0.4, 0.62]], "wl");
  ln(plan, [[-2.4, 0.4, 0.62], [1, 0.4, 0.62]], "wl");
  ln(plan, [[1, 0.4, 0.62], [1, 2.4, 0.62]], "wl");
  ln(plan, [[-2.4, 2.9, 0.62], [2.4, 2.9, 0.62]]);
  ln(plan, [[-2.4, 2.75, 0.62], [-2.4, 3.05, 0.62]]);
  ln(plan, [[2.4, 2.75, 0.62], [2.4, 3.05, 0.62]]);
  out.push(layerGroup("plan", selected, stackOffset("plan"), plan));

  // Construction: two-storey block with windows and a door.
  const cons: ShapeNode[] = label(serviceByIsoKey("cons").name, 2.4, 2.1);
  box(cons, -2.4, -2.4, 0.62, 2.4, 2.4, 3.62);
  ln(cons, [[2.4, -2.4, 2.12], [2.4, 2.4, 2.12], [-2.4, 2.4, 2.12]]);
  const wd = (f: boolean, c: number, za: number, zb: number, className = "win") => {
    const a = c - 0.45;
    const b = c + 0.45;
    poly(
      cons,
      f ? [[2.4, a, za], [2.4, b, za], [2.4, b, zb], [2.4, a, zb]] : [[a, 2.4, za], [b, 2.4, za], [b, 2.4, zb], [a, 2.4, zb]],
      className,
    );
  };
  [-1.4, 0, 1.4].forEach((c) => {
    wd(false, c, 1.1, 2);
    wd(false, c, 2.55, 3.4);
    if (c) wd(true, c, 1.1, 2);
    wd(true, c, 2.55, 3.4);
  });
  wd(true, 0, 0.62, 1.8, "door");
  out.push(layerGroup("cons", selected, stackOffset("cons"), cons));

  // Solar: roof with nine panels, each with two lines.
  const solar: ShapeNode[] = label(serviceByIsoKey("solar").name, 2.8, 3.9);
  box(solar, -2.8, -2.8, 3.62, 2.8, 2.8, 3.9);
  for (let a = 0; a < 3; a++) {
    for (let b = 0; b < 3; b++) {
      const x0 = -2.3 + a * 1.6;
      const y0 = -2.3 + b * 1.6;
      poly(solar, [[x0, y0, 3.9], [x0 + 1.4, y0, 3.9], [x0 + 1.4, y0 + 1.4, 3.9], [x0, y0 + 1.4, 3.9]], "pv");
      ln(solar, [[x0 + 0.7, y0, 3.9], [x0 + 0.7, y0 + 1.4, 3.9]], "pl");
      ln(solar, [[x0, y0 + 0.7, 3.9], [x0 + 1.4, y0 + 0.7, 3.9]], "pl");
    }
  }
  out.push(layerGroup("solar", selected, stackOffset("solar"), solar));

  return out;
}

const withoutHit = (nodes: ShapeNode[]): ShapeNode[] =>
  nodes
    .filter((n) => n.props.className !== "hit")
    .map((n) => ({ ...n, children: n.children && withoutHit(n.children) }));

/**
 * The eraser is a copy of the house that blanks the map behind it (plan 9.4).
 * Like the design's sync(), it copies only the layers' transforms, not their classes,
 * and it has no hit circle (103 shapes against 104).
 */
export function buildEraser(): ShapeNode[] {
  return buildHouse("cons").map((group) => ({
    ...group,
    props: { ...group.props, className: "ly" },
    children: group.children && withoutHit(group.children),
  }));
}

// T5.1.2: one layer on its own (plan 10). It comes from the same buildHouse() the hero draws, so both match.
// The labels, the text and the sun's hit circle are left out. Used only by tests/unit/layer.test.ts: no app component imports layerNodes or nodesBounds.
const DROP_CLASSES = new Set(["lb", "lbl", "dotl", "hit"]);

function drawable(nodes: ShapeNode[]): ShapeNode[] {
  return nodes.flatMap((node) => {
    if (node.tag === "text") return [];
    const classes = String(node.props.className ?? "").split(" ");
    if (classes.some((c) => DROP_CLASSES.has(c))) return [];
    return [{ ...node, children: node.children ? drawable(node.children) : undefined }];
  });
}

export function layerNodes(key: LayerKey): ShapeNode[] {
  return buildHouse(key)
    .filter((group) => {
      const k = group.props["data-k"];
      return k === key || (key === "solar" && k === "sun");
    })
    .map((group) => ({
      ...group,
      // The exploded offset belongs to the hero; a service drawing sits where it is drawn.
      props: { ...group.props, style: {} },
      children: drawable(group.children ?? []),
    }));
}

export interface DrawingBounds {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  points: [number, number][];
}

/** Box and corner points of a set of shapes, for sizing the drawing and placing leader lines. */
export function nodesBounds(nodes: ShapeNode[]): DrawingBounds {
  const out: DrawingBounds = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity, points: [] };
  const add = (x: number, y: number) => {
    out.x0 = Math.min(out.x0, x);
    out.y0 = Math.min(out.y0, y);
    out.x1 = Math.max(out.x1, x);
    out.y1 = Math.max(out.y1, y);
    out.points.push([x, y]);
  };
  const walk = (list: ShapeNode[]) => {
    for (const node of list) {
      const p = node.props;
      if (typeof p.points === "string") {
        for (const pair of p.points.trim().split(/\s+/)) {
          const [x, y] = pair.split(",").map(Number);
          add(x, y);
        }
      }
      if (typeof p.x1 === "number" && typeof p.y1 === "number" && typeof p.x2 === "number" && typeof p.y2 === "number") {
        add(p.x1, p.y1);
        add(p.x2, p.y2);
      }
      if (typeof p.cx === "number" && typeof p.cy === "number" && typeof p.r === "number") {
        add(p.cx - p.r, p.cy - p.r);
        add(p.cx + p.r, p.cy + p.r);
      }
      if (node.children) walk(node.children);
    }
  };
  walk(nodes);
  return out;
}

// Roof panels (plan 11.1, T6.2.2). Panels: round(kW × 2), at most 20. Used only by tests/unit/roof.test.ts: no app component imports roofPanelCount or buildSolarRoof.
export const ROOF_PANEL_MAX = 20;
const ROOF_GRID = 5; // 5 × 5 cells hold the maximum of 20 panels with room to spare
const ROOF_HALF = 2.8;
const ROOF_Z_TOP = 3.9;
const ROOF_Z_BOTTOM = 3.0;

export function roofPanelCount(kw: number): number {
  return Math.min(ROOF_PANEL_MAX, Math.max(0, Math.round(kw * 2)));
}

/** A flat roof slab with `count` panels placed row by row, in the design's resting colours (plan 6.2). */
export function buildSolarRoof(count: number): ShapeNode[] {
  const h = ROOF_HALF;
  const top = ROOF_Z_TOP;
  const bottom = ROOF_Z_BOTTOM;
  const face = (points: Vec3[], fill: string): ShapeNode => ({
    tag: "polygon",
    props: { points: pts(points), fill, stroke: "#4B6358", strokeWidth: 0.05, strokeLinejoin: "round" },
  });

  const nodes: ShapeNode[] = [
    face([[-h, -h, bottom], [h, -h, bottom], [h, h, bottom], [-h, h, bottom]], "#DAE1D7"),
    face([[h, -h, bottom], [h, h, bottom], [h, h, top], [h, -h, top]], "#E6EBE2"),
    face([[-h, h, bottom], [h, h, bottom], [h, h, top], [-h, h, top]], "#DAE1D7"),
    face([[-h, -h, top], [h, -h, top], [h, h, top], [-h, h, top]], "#F8FAF5"),
  ];

  const cell = (2 * h) / ROOF_GRID;
  const inset = 0.12;
  for (let i = 0; i < Math.min(count, ROOF_PANEL_MAX); i++) {
    const row = Math.floor(i / ROOF_GRID);
    const col = i % ROOF_GRID;
    const x0 = -h + col * cell + inset;
    const y0 = -h + row * cell + inset;
    const x1 = x0 + cell - 2 * inset;
    const y1 = y0 + cell - 2 * inset;
    nodes.push(face([[x0, y0, top], [x1, y0, top], [x1, y1, top], [x0, y1, top]], "#8AA297"));
  }
  return nodes;
}
