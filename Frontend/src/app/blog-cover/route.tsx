import { ImageResponse } from "next/og";

/**
 * Branded cover image for blog posts, made on the fly:
 *   /blog-cover/?title=How%20to%20...&category=SEO
 * 1200x630 works as both the article cover and the social share image.
 *
 * The site shows covers cropped with object-cover: 4:3 on blog cards,
 * 16:9 on the article page and 16:10 in related posts. A 4:3 crop of a
 * 1200x630 image keeps only the middle 840px, so every piece of text sits
 * inside a centred SAFE_WIDTH column and the gradient fills the rest.
 */
const SAFE_WIDTH = 760;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") || "Obsidian Six Blog").slice(0, 120);
  const category = (searchParams.get("category") || "Insights").slice(0, 32);
  const size = title.length > 75 ? 44 : title.length > 50 ? 52 : 60;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "center",
          background: "linear-gradient(135deg, #031a3f 0%, #052D69 55%, #1d4ed8 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: SAFE_WIDTH,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 0",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", fontSize: 24, fontWeight: 700, letterSpacing: 5 }}>OBSIDIAN SIX</div>
            <div
              style={{
                display: "flex",
                fontSize: 20,
                padding: "8px 20px",
                borderRadius: 999,
                border: "2px solid rgba(255,255,255,0.45)",
                color: "rgba(255,255,255,0.9)",
              }}
            >
              {category}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: size, fontWeight: 800, lineHeight: 1.15, letterSpacing: -1 }}>
            {title}
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 22, color: "rgba(255,255,255,0.75)" }}>
            <div style={{ display: "flex" }}>obsidiansix.com/blogs</div>
            <div style={{ display: "flex", width: 120, height: 6, borderRadius: 3, background: "#60a5fa" }} />
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: { "Cache-Control": "public, max-age=31536000, immutable" },
    }
  );
}
