import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const host = "play72.nightcloud.net";
  const javaPort = 25571;
  const bedrockPort = 25582;
  try {
    const [javaRes, bedrockRes] = await Promise.all([
      fetch(`https://api.mcsrvstat.us/3/${host}:${javaPort}`, { cache: "no-store" }),
      fetch(`https://api.mcsrvstat.us/bedrock/3/${host}:${bedrockPort}`, { cache: "no-store" })
    ]);
    const [java, bedrock] = await Promise.all([javaRes.json(), bedrockRes.json()]);
    return NextResponse.json({ java, bedrock, checkedAt: new Date().toISOString() });
  } catch {
    return NextResponse.json({ error: "Could not reach the status service" }, { status: 502 });
  }
}
