// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { buildAgentSkillsIndex } from "@/lib/discovery";

export const dynamic = "force-static";

export function GET() {
  return new Response(`${JSON.stringify(buildAgentSkillsIndex(), null, 2)}\n`, {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
    },
  });
}
