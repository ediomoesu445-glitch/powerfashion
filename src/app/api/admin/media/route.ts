import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { randomBytes } from "crypto";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

export async function GET(req: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category") || undefined;
  const limit = Math.min(parseInt(searchParams.get("limit") || "80"), 200);

  const media = await prisma.media.findMany({
    where: category ? { category, type: "image" } : { type: "image" },
    orderBy: { createdAt: "desc" },
    take: limit,
  });

  return NextResponse.json({ media });
}

const CATEGORIES = ["ready-to-wear", "accessories", "fabrics", "bespoke"];
const MAX_IMAGE = 8 * 1024 * 1024; // 8 MB
const MAX_VIDEO = 60 * 1024 * 1024; // 60 MB

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await req.formData();
  const file = form.get("file");
  const category = String(form.get("category") || "");
  const title = String(form.get("title") || "").trim();

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided." }, { status: 400 });
  }
  if (!CATEGORIES.includes(category)) {
    return NextResponse.json({ error: "Invalid category." }, { status: 400 });
  }

  const isImage = file.type.startsWith("image/");
  const isVideo = file.type.startsWith("video/");
  if (!isImage && !isVideo) {
    return NextResponse.json(
      { error: "Only images and videos are allowed." },
      { status: 400 },
    );
  }

  const max = isVideo ? MAX_VIDEO : MAX_IMAGE;
  if (file.size > max) {
    return NextResponse.json(
      { error: `File too large. Max ${Math.round(max / 1024 / 1024)}MB.` },
      { status: 400 },
    );
  }

  // Save to /public/uploads with a unique, safe filename.
  const ext = (file.name.split(".").pop() || (isVideo ? "mp4" : "jpg"))
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .slice(0, 5);
  const filename = `${Date.now()}-${randomBytes(4).toString("hex")}.${ext}`;
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  const bytes = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(dir, filename), bytes);

  const media = await prisma.media.create({
    data: {
      url: `/uploads/${filename}`,
      type: isVideo ? "video" : "image",
      category,
      title: title || null,
    },
  });

  return NextResponse.json({ ok: true, media });
}
