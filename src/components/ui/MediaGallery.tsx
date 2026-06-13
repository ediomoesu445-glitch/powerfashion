import Image from "next/image";
import { Reveal } from "./Reveal";

export interface MediaItem {
  id: string;
  url: string;
  type: string;
  title: string | null;
}

export function MediaGallery({ items }: { items: MediaItem[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {items.map((m, i) => (
        <Reveal key={m.id} delay={(i % 4) * 0.06}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-cream shadow-[var(--shadow-soft)]">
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
                alt={m.title || "PowerFashionEmpire atelier"}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
            )}
            {m.title && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-3">
                <p className="text-xs font-medium text-ivory">{m.title}</p>
              </div>
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
