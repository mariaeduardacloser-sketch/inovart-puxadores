import { NextResponse } from "next/server";

export const revalidate = 3600;

export async function GET() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return NextResponse.json({ posts: [], connected: false });

  try {
    const url = new URL("https://graph.instagram.com/me/media");
    url.searchParams.set("fields", "id,caption,media_type,media_url,permalink,thumbnail_url,timestamp");
    url.searchParams.set("limit", "6");
    url.searchParams.set("access_token", token);
    const response = await fetch(url, { next: { revalidate: 3600 } });
    if (!response.ok) {
      console.error("Instagram feed request failed:", response.status, await response.text());
      return NextResponse.json({ posts: [], connected: false }, { status: 502 });
    }
    const data = await response.json();
    return NextResponse.json(
      { posts: data.data ?? [], connected: true },
      { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } }
    );
  } catch (error) {
    console.error("Instagram feed error:", error);
    return NextResponse.json({ posts: [], connected: false }, { status: 502 });
  }
}
