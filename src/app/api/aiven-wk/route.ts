// Temporary: answers 200 "ok" for any path under /.well-known/aiven (domain verification test). Remove after the test.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.getAll("path").join("/");
  const shape = path.replace(/[A-Za-z0-9_=-]{12,}/g, (m) => `${m.slice(0, 6)}~${m.length}`);
  console.log("aiven-wk", JSON.stringify({ shape, ua: request.headers.get("user-agent") }));
  return new Response("ok\n", { status: 200, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
}
