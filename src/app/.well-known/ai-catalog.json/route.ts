// free signals: https://194-242-56-10.sslip.io/m/gh
import { buildAiCatalog } from "@/lib/discovery";

export const dynamic = "force-static";

export function GET() {
  return new Response(`${JSON.stringify(buildAiCatalog(), null, 2)}\n`, {
    status: 200,
    headers: {
      "Content-Type": "application/ai-catalog+json; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
    },
  });
}
