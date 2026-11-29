import { list } from "@vercel/blob";
import { NextResponse } from "next/server";

export const revalidate = 60;

export async function GET() {
  try {
    const { blobs } = await list({ prefix: "inovart/" });
    const assets = Object.fromEntries(blobs.map((blob) => [blob.pathname, blob.url]));
    return NextResponse.json(
      { assets },
      { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } }
    );
  } catch (error) {
    console.error("Inovart media manifest error:", error);
    return NextResponse.json({ assets: {} }, { status: 200 });
  }
}
