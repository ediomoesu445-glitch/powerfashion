"use server";

import { revalidatePath } from "next/cache";
import { unlink } from "fs/promises";
import path from "path";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/guard";
import { del } from "@vercel/blob";
import { isBlobUrl } from "@/lib/media-limits";

export async function deleteMedia(id: string) {
  await requireUser();
  const media = await prisma.media.findUnique({ where: { id } });
  if (media) {
    if (isBlobUrl(media.url)) {
      try {
        await del(media.url);
      } catch {
        /* file may already be gone */
      }
    } else if (media.url.startsWith("/uploads/")) {
      try {
        await unlink(path.join(process.cwd(), "public", media.url));
      } catch {
        /* file may already be gone */
      }
    }
    await prisma.media.delete({ where: { id } });
  }
  revalidatePath("/admin/media");
  revalidatePath("/bespoke");
  revalidatePath("/collections");
  revalidatePath("/");
}
