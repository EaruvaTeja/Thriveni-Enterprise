export const VW = 1600;
export const VH = 900;

export const HILLS = [
  [1150, 330, 430, 300, 1],
  [1400, 720, 360, 260, 0.85],
  [520, 700, 400, 300, 0.9],
  [330, 230, 340, 260, 0.8],
  [780, 190, 300, 190, 0.55],
  [900, 860, 320, 200, 0.6],
  [1520, 90, 260, 200, 0.5],
];

export function F(x: number, y: number): number {
  let v = 0.05 * Math.sin(x * 0.009 + 1) * Math.sin(y * 0.012);
  for (let i = 0; i < HILLS.length; i++) {
    const h = HILLS[i];
    const dx = (x - h[0]) / h[2];
    const dy = (y - h[1]) / h[3];
    v += h[4] * Math.exp(-(dx * dx + dy * dy));
  }
  return v;
}

export function generateContours(): string {
  const G = 16;
  const nx = Math.ceil(VW / G) + 1;
  const ny = Math.ceil(VH / G) + 1;
  const V: number[][] = [];
  for (let y = 0; y < ny; y++) {
    V[y] = [];
    for (let x = 0; x < nx; x++) {
      V[y][x] = F(x * G, y * G);
    }
  }
  let out = "";
  let labs = "";
  for (let li = 1; li <= 15; li++) {
    const L = li * 0.065;
    let d = "";
    const idx = li % 4 === 0;
    const segs: Array<[[number, number], [number, number]]> = [];
    for (let y = 0; y < ny - 1; y++) {
      for (let x = 0; x < nx - 1; x++) {
        const a = V[y][x];
        const b = V[y][x + 1];
        const c = V[y + 1][x + 1];
        const e = V[y + 1][x];
        const k = (a > L ? 8 : 0) + (b > L ? 4 : 0) + (c > L ? 2 : 0) + (e > L ? 1 : 0);
        if (k === 0 || k === 15) continue;
        const X = x * G;
        const Y = y * G;
        const T: [number, number] = [X + (G * (L - a)) / (b - a), Y];
        const Rr: [number, number] = [X + G, Y + (G * (L - b)) / (c - b)];
        const B: [number, number] = [X + (G * (L - e)) / (c - e), Y + G];
        const Lf: [number, number] = [X, Y + (G * (L - a)) / (e - a)];
        const sgMap: Record<number, Array<[number, number]>> = {
          1: [Lf, B],
          2: [B, Rr],
          3: [Lf, Rr],
          4: [T, Rr],
          5: [T, Lf, B, Rr],
          6: [T, B],
          7: [T, Lf],
          8: [T, Lf],
          9: [T, B],
          10: [T, Rr, Lf, B],
          11: [T, Rr],
          12: [Lf, Rr],
          13: [B, Rr],
          14: [Lf, B],
        };
        const sg = sgMap[k];
        if (!sg) continue;
        for (let q = 0; q < sg.length; q += 2) {
          d += `M${sg[q][0].toFixed(0)} ${sg[q][1].toFixed(0)}L${sg[q + 1][0].toFixed(0)} ${sg[q + 1][1].toFixed(0)}`;
          if (idx) segs.push([sg[q] as [number, number], sg[q + 1] as [number, number]]);
        }
      }
    }
    out += `<path class="${idx ? "ct2" : "ct1"}" d="${d}"/>`;
    if (idx && segs.length > 40) {
      const g2 = segs[Math.floor(segs.length * (0.3 + 0.12 * ((li / 4) % 3)))];
      const an = (Math.atan2(g2[1][1] - g2[0][1], g2[1][0] - g2[0][0]) * 180) / Math.PI;
      labs += `<text class="elv" transform="translate(${g2[0][0].toFixed(0)} ${g2[0][1].toFixed(0)}) rotate(${an.toFixed(0)})">${Math.round(150 + li * 12)}</text>`;
    }
  }
  return out + labs;
}
