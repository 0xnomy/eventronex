import { lowPolySvg, svgResponse } from "@/lib/lowpoly";

export const dynamic = "force-static";

const svg = lowPolySvg({ wash: 0.32, seed: 7 });

export function GET() {
  return svgResponse(svg);
}
