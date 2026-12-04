"use client";

import { upload } from "@vercel/blob/client";
import { MAX_IMAGE, MAX_VIDEO } from "./media-limits";

export interface UploadedMedia {
  id: string;
  url: string;
  type: string;
  category: string;
  title: string | null;
}

/**
 * Uploads an image or video for the admin media library.
 * With Vercel Blob configured (production), the browser uploads straight to
 * Blob and the file is then registered in the database. Without it (local
 * dev), the file is sent to the server and saved under /public/uploads.
 */
export async function uploadMedia(
  file: File,
  category: string,
  title = "",
): Promise<UploadedMedia> {
  const isImage = file.type.startsWith("image/");
  const isVideo = file.type.startsWith("video/");
  if (!isImage && !isVideo) throw new Error("Only images and videos are allowed.");
  const max = isVideo ? MAX_VIDEO : MAX_IMAGE;
  if (file.size > max) {
    throw new Error(`File too large. Max ${Math.round(max / 1024 / 1024)}MB.`);
  }

  const cfgRes = await fetch("/api/admin/media/blob");
  const cfg = await cfgRes.json();
  if (!cfgRes.ok) throw new Error(cfg.error || "Upload failed.");

  let res: Response;
  if (cfg.blob) {
    const safeName = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-");
    const blob = await upload(`media/${category}/${safeName}`, file, {
      access: "public",
      handleUploadUrl: "/api/admin/media/blob",
      clientPayload: isVideo ? "video" : "image",
      contentType: file.type,
      multipart: file.size > 5 * 1024 * 1024,
    });
    res = await fetch("/api/admin/media", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: blob.url,
        type: isVideo ? "video" : "image",
        category,
        title,
      }),
    });
  } else {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("category", category);
    fd.append("title", title);
    res = await fetch("/api/admin/media", { method: "POST", body: fd });
  }

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Upload failed.");
  return data.media as UploadedMedia;
}
