import Image from "next/image";
import { prisma } from "@/lib/db";
import { fmtDate } from "@/lib/format";
import { deleteMedia } from "@/actions/media";
import { DeleteForm } from "@/components/admin/DeleteForm";
import { MediaUploader } from "@/components/admin/MediaUploader";

export const dynamic = "force-dynamic";

const CATEGORY_LABELS: Record<string, string> = {
  "ready-to-wear": "Ready-to-Wear",
  accessories: "Accessories",
  fabrics: "Fabrics",
  bespoke: "Bespoke Atelier",
};

export default async function MediaAdmin() {
  const media = await prisma.media.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <h1 className="font-display text-3xl sm:text-4xl">Media Library</h1>
      <p className="mt-1 text-sm text-muted">
        Upload photos and videos of your ready-to-wear, accessories, fabrics and
        the bespoke atelier.
      </p>

      <div className="mt-8">
        <MediaUploader />
      </div>

      <h2 className="mt-12 font-display text-2xl">
        Library{" "}
        <span className="text-base text-muted">({media.length})</span>
      </h2>

      {media.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-line bg-white p-10 text-center text-muted">
          Nothing uploaded yet — add your first photo or video above.
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {media.map((m) => (
            <div
              key={m.id}
              className="group overflow-hidden rounded-xl border border-line bg-white"
            >
              <div className="relative aspect-square bg-cream">
                {m.type === "video" ? (
                  <video
                    src={m.url}
                    className="h-full w-full object-cover"
                    muted
                    loop
                    playsInline
                    controls
                  />
                ) : (
                  <Image
                    src={m.url}
                    alt={m.title || "PowerFashionEmpire media"}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover"
                  />
                )}
                <span className="absolute left-2 top-2 rounded-full bg-ink/80 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-wider text-ivory">
                  {m.type}
                </span>
              </div>
              <div className="flex items-start justify-between gap-2 p-3">
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium">
                    {m.title || CATEGORY_LABELS[m.category] || m.category}
                  </p>
                  <p className="text-[0.7rem] text-muted">
                    {CATEGORY_LABELS[m.category] || m.category} · {fmtDate(m.createdAt)}
                  </p>
                </div>
                <DeleteForm
                  action={deleteMedia.bind(null, m.id)}
                  message="Delete this media file?"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
