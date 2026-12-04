import { NextResponse } from "next/server";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { getSessionUser } from "@/lib/auth";
import { MAX_IMAGE, MAX_VIDEO } from "@/lib/media-limits";

// Tells the admin uploader whether files go to Vercel Blob or to local disk.
export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ blob: Boolean(process.env.BLOB_READ_WRITE_TOKEN) });
}

// Issues a short-lived token so the browser can upload straight to Vercel Blob.
// This avoids Vercel's ~4.5MB request-body limit on server functions.
export async function POST(req: Request) {
  const body = (await req.json()) as HandleUploadBody;

  try {
    const result = await handleUpload({
      request: req,
      body,
      onBeforeGenerateToken: async (_pathname, clientPayload) => {
        const user = await getSessionUser();
        if (!user) throw new Error("Unauthorized");
        const isVideo = clientPayload === "video";
        return {
          allowedContentTypes: isVideo ? ["video/*"] : ["image/*"],
          maximumSizeInBytes: isVideo ? MAX_VIDEO : MAX_IMAGE,
          addRandomSuffix: true,
        };
      },
    });
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed." },
      { status: 400 },
    );
  }
}
