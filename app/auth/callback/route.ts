import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DEFAULT_CALLBACK_UPSTREAM =
  "https://griot.joeallan-coolify.duckdns.org/auth/callback";

function safeFailure(message: string, status = 502) {
  return new NextResponse(
    `<!doctype html><html><head><meta charset="utf-8"><title>TikTok callback unavailable</title></head><body><main><h1>TikTok callback unavailable</h1><p>${message}</p><p><a href="/">Return to Griot Reels</a></p></main></body></html>`,
    {
      status,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
      },
    }
  );
}

export async function GET(request: Request) {
  const source = new URL(request.url);
  const upstreamBase =
    process.env.TIKTOK_CALLBACK_UPSTREAM_URL?.trim() || DEFAULT_CALLBACK_UPSTREAM;
  const upstream = new URL(upstreamBase);
  upstream.search = source.search;

  try {
    const response = await fetch(upstream, {
      method: "GET",
      cache: "no-store",
      redirect: "manual",
      headers: {
        "x-forwarded-host": source.host,
        "x-forwarded-proto": source.protocol.replace(":", ""),
        "user-agent": request.headers.get("user-agent") || "griotreels-callback-proxy",
      },
      signal: AbortSignal.timeout(15_000),
    });
    const body = await response.text();
    return new NextResponse(body, {
      status: response.status,
      headers: {
        "content-type": response.headers.get("content-type") || "text/html; charset=utf-8",
        "cache-control": "no-store",
      },
    });
  } catch {
    return safeFailure("The secure callback service could not be reached. No authorization was stored.");
  }
}
