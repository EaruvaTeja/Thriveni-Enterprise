export type LayerKey = "solar" | "cons" | "plan" | "acc" | "web";
export type AllLayerKey = LayerKey | "sun";

export const STACK: LayerKey[] = ["acc", "plan", "cons", "solar"];
export const KEYS: LayerKey[] = ["solar", "cons", "plan", "acc", "web"];

export const LAYER_INFOS: Record<LayerKey, [string, string]> = {
  solar: ["Solar", "Rooftop solar designed around your roof."],
  cons: ["Construction", "Homes and buildings, floor by floor."],
  plan: ["Drawings", "Plans and AutoCAD drawings, ready to build from."],
  acc: ["Accounts", "Tally accounting, kept in order."],
  web: ["Websites", "Fast websites that turn visits into enquiries."],
};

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
