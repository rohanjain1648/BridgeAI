import { NextResponse } from "next/server";
import { isDemoMode, aiMeta } from "@/lib/ai";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({
    ok: true,
    demoMode: isDemoMode(),
    model: aiMeta.model,
  });
}
