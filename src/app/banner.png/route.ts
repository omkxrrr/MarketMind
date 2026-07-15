import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const dynamic = "force-static";

export async function GET() {
  const imagePath = path.join(
    "C:",
    "Users",
    "datta",
    ".gemini",
    "antigravity",
    "brain",
    "8a5f15e5-2ae1-4b40-ac29-5bcb836053b0",
    "media__1783768302434.png"
  );

  try {
    const fileBuffer = fs.readFileSync(imagePath);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=31536000, immutable"
      }
    });
  } catch (err) {
    return new NextResponse("Banner not found", { status: 404 });
  }
}
