/**
 * Deployment healthcheck stub. This site is static-only: no database, no
 * authentication service, no payment gateway. The route exists so the hosting
 * platform can verify the server is serving pages.
 */
export const dynamic = "force-static";

export async function GET() {
  return Response.json({ ok: true, mode: "static", backend: "none" });
}
