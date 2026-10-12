// Procedural low-poly rainbow, rendered once into a static SVG file
// (see app/bg/*/route.ts). Deterministic, so builds are reproducible.

type RGB = [number, number, number];

const hex = (h: string): RGB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;
const mix = (a: RGB, b: RGB, t: number): RGB => a.map((v, i) => v + (b[i] - v) * t) as RGB;
const toHex = (c: RGB) =>
  "#" + c.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("");

// Brand gradient: red/orange top-left → cream centre → blue bottom-right.
const stops: [number, RGB][] = [
  [0, hex("#BF0021")],
  [0.2, hex("#F16834")],
  [0.42, hex("#FFE9A8")],
  [0.56, hex("#F1FBD6")],
  [0.76, hex("#8FB8E8")],
  [1, hex("#364BA6")],
];
const magenta = hex("#942862");
const white: RGB = [255, 255, 255];

function sample(t: number): RGB {
  t = Math.min(1, Math.max(0, t));
  for (let i = 1; i < stops.length; i++) {
    const [p1, c1] = stops[i];
    const [p0, c0] = stops[i - 1];
    if (t <= p1) return mix(c0, c1, (t - p0) / (p1 - p0));
  }
  return stops[stops.length - 1][1];
}

function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

export type LowPolyOptions = {
  /** 0 = full brand colour, 1 = white. The profile reads pastel, ~0.35. */
  wash?: number;
  seed?: number;
  cols?: number;
  rows?: number;
};

export function lowPolySvg({ wash = 0.35, seed = 7, cols = 12, rows = 8 }: LowPolyOptions = {}) {
  const W = 1600;
  const H = 1000;
  const rand = rng(seed);
  const cw = W / cols;
  const ch = H / rows;

  const pts: [number, number][][] = [];
  for (let r = 0; r <= rows; r++) {
    pts[r] = [];
    for (let c = 0; c <= cols; c++) {
      const jx = c === 0 || c === cols ? 0 : (rand() - 0.5) * cw * 0.8;
      const jy = r === 0 || r === rows ? 0 : (rand() - 0.5) * ch * 0.8;
      pts[r][c] = [c * cw + jx, r * ch + jy];
    }
  }

  const polys: string[] = [];
  const colour = (tri: [number, number][]) => {
    const x = (tri[0][0] + tri[1][0] + tri[2][0]) / 3 / W;
    const y = (tri[0][1] + tri[1][1] + tri[2][1]) / 3 / H;
    let c = sample(x * 0.58 + y * 0.42 + (rand() - 0.5) * 0.06);
    c = mix(c, magenta, Math.max(0, (1 - x) * y - 0.35) * 1.1); // magenta bottom-left
    c = mix(c, white, wash + (rand() - 0.5) * 0.1); // pastel + facet variation
    return toHex(c);
  };
  const poly = (tri: [number, number][]) => {
    const fill = colour(tri);
    const p = tri.map(([x, y]) => `${x.toFixed(0)},${y.toFixed(0)}`).join(" ");
    polys.push(`<polygon points="${p}" fill="${fill}" stroke="${fill}"/>`);
  };

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const a = pts[r][c];
      const b = pts[r][c + 1];
      const d = pts[r + 1][c];
      const e = pts[r + 1][c + 1];
      if (rand() > 0.5) {
        poly([a, b, e]);
        poly([a, e, d]);
      } else {
        poly([a, b, d]);
        poly([b, e, d]);
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" stroke-width="1" stroke-linejoin="round">${polys.join("")}</svg>`;
}

export const svgResponse = (svg: string) =>
  new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
