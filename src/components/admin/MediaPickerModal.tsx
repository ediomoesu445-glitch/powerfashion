"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

const TABS = [
  { id: "all", label: "All" },
  { id: "ready-to-wear", label: "Ready-to-Wear" },
  { id: "accessories", label: "Accessories" },
  { id: "fabrics", label: "Fabrics" },
  { id: "bespoke", label: "Bespoke" },
];

interface MediaItem {
  id: string;
  url: string;
  title: string | null;
  category: string;
}

export function MediaPickerModal({
  onPick,
  onClose,
}: {
  onPick: (url: string) => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState("all");
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const qs = tab === "all" ? "" : `?category=${tab}`;
    fetch(`/api/admin/media${qs}`)
      .then((r) => r.json())
      .then((d) => setItems(Array.isArray(d.media) ? d.media : []))
      .finally(() => setLoading(false));
  }, [tab]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="flex h-[82vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xl">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-display text-xl">Pick from Media Library</h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg text-muted transition-colors hover:bg-cream hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Category tabs */}
        <div className="flex shrink-0 gap-0.5 overflow-x-auto border-b border-line px-4">
          {TABS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setTab(c.id)}
              className={`relative cursor-pointer whitespace-nowrap px-4 py-3 text-[0.72rem] font-semibold uppercase tracking-wider transition-colors ${
                tab === c.id
                  ? "text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-ink"
                  : "text-muted hover:text-ink"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-4">
          {loading ? (
            <div className="flex h-full items-center justify-center text-muted text-sm">
              Loading…
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-1 text-center">
              <p className="text-sm font-medium text-ink">No images yet</p>
              <p className="text-sm text-muted">
                Upload photos in the Media Library, then come back here to pick one.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
              {items.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    onPick(m.url);
                    onClose();
                  }}
                  title={m.title || m.category}
                  className="group relative aspect-square cursor-pointer overflow-hidden rounded-xl border-2 border-transparent bg-cream transition-all hover:border-ink hover:shadow-md"
                >
                  <Image
                    src={m.url}
                    alt={m.title || ""}
                    fill
                    sizes="(max-width: 640px) 33vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {m.title && (
                    <span className="absolute inset-x-0 bottom-0 bg-ink/70 px-2 py-1 text-[0.6rem] text-ivory opacity-0 transition-opacity group-hover:opacity-100 line-clamp-1">
                      {m.title}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
