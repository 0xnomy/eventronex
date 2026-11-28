import { NextResponse, type NextRequest } from "next/server";

/**
 * Content negotiation for AI agents: a page request that prefers
 * `text/markdown` is rewritten to its Markdown twin under /md.
 */
export function proxy(req: NextRequest) {
  const accept = req.headers.get("accept") ?? "";
  if (!/text\/markdown/i.test(accept)) {
    const res = NextResponse.next();
    res.headers.set("Vary", "Accept");
    return res;
  }
  const url = req.nextUrl.clone();
  url.pathname = `/md${url.pathname === "/" ? "" : url.pathname}`;
  const res = NextResponse.rewrite(url);
  res.headers.set("Vary", "Accept");
  return res;
}

export const config = {
  // Pages only: skip Next internals, files with an extension, and the md/llms routes themselves.
  matcher: ["/((?!_next|md/|md$|api|.*[.].*).*)"],
};
