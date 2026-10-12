import { lowPolySvg, svgResponse } from "@/lib/lowpoly";

export const dynamic = "force-static";

const svg = lowPolySvg({ wash: 0.55, seed: 21, cols: 10, rows: 7 });

export function GET() {
  return svgResponse(svg);
}
