"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { Check, Play, ShoppingBag, X } from "lucide-react";
import { waCatalogue } from "@/lib/whatsapp";
import { PFWatermark } from "@/components/ui/LogoMark";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TABS = [
  { id: "all", label: "All" },
  { id: "ready-to-wear", label: "Ready-to-Wear" },
  { id: "accessories", label: "Accessories" },
  { id: "fabrics", label: "Fabrics" },
  { id: "bespoke", label: "Bespoke" },
];

const CAT_LABELS: Record<string, string> = {
  "ready-to-wear": "Ready-to-Wear",
  accessories: "Accessories",
  fabrics: "Fabrics",
  bespoke: "Bespoke Atelier",
};

export interface CatalogueMediaItem {
  id: string;
  url: string;
  type: string;
  category: string;
  title: string | null;
}

/* ── Individual item ───────────────────────────────────────────────── */
function CatalogueItem({
  item,
  index,
  selected,
  onToggle,
  onOrder,
}: {
  item: CatalogueMediaItem;
  index: number;
  selected: boolean;
  onToggle: () => void;
  onOrder: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06, ease: EASE }}
      onClick={onToggle}
      className={`group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-2xl bg-cream transition-all duration-300 ${
        selected
          ? "ring-2 ring-gold ring-offset-2 ring-offset-ivory shadow-[var(--shadow-lift)]"
          : "hover:shadow-[var(--shadow-lift)]"
      }`}
    >
      {/* Media */}
      {item.type === "video" ? (
        <video
          src={item.url}
          className="h-full w-full object-cover"
          muted
          loop
          playsInline
        />
      ) : (
        <>
          <Image
            src={item.url}
            alt={item.title || CAT_LABELS[item.category] || "PowerFashionEmpire"}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <PFWatermark />
        </>
      )}

      {/* Video badge */}
      {item.type === "video" && (
        <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-ink/70 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-wider text-ivory backdrop-blur-sm">
          <Play className="h-2.5 w-2.5 fill-current" />
          Video
        </div>
      )}

      {/* Darkening overlay — always visible when selected */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent transition-opacity duration-300 ${
          selected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      />

      {/* Select indicator — top right */}
      <div
        className={`absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full border-2 transition-all duration-250 ${
          selected
            ? "border-gold bg-gold scale-110"
            : "border-ivory/70 bg-transparent group-hover:border-ivory group-hover:bg-ivory/10"
        }`}
      >
        <AnimatePresence>
          {selected && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ duration: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <Check className="h-4 w-4 text-ink" strokeWidth={2.5} />
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom info + order button — slides up on hover / stays when selected */}
      <div
        className={`absolute inset-x-0 bottom-0 p-4 transition-all duration-300 ${
          selected
            ? "translate-y-0 opacity-100"
            : "translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
        }`}
      >
        <p className="eyebrow text-gold-soft">
          {CAT_LABELS[item.category] || item.category}
        </p>
        {item.title && (
          <p className="mt-0.5 text-sm font-medium text-ivory">{item.title}</p>
        )}

        {/* Quick single-item order */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOrder();
          }}
          className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-ivory px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-gold-bright"
        >
          Order this look →
        </button>
      </div>
    </motion.div>
  );
}

/* ── Main catalogue client ─────────────────────────────────────────── */
export function CatalogueClient({
  items,
  whatsapp,
}: {
  items: CatalogueMediaItem[];
  whatsapp: string;
}) {
  const [tab, setTab] = useState("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const filtered = useMemo(
    () => (tab === "all" ? items : items.filter((m) => m.category === tab)),
    [items, tab],
  );

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const clearAll = () => setSelected(new Set());

  const openWA = (subset: CatalogueMediaItem[]) =>
    window.open(waCatalogue(subset, whatsapp), "_blank");

  const selectedItems = items.filter((m) => selected.has(m.id));

  return (
    <div className="pb-40">
      {/* Sticky category filter bar */}
      <div className="sticky top-[68px] z-30 border-b border-line bg-ivory/95 backdrop-blur-sm md:top-[76px]">
        <div className="wrap flex gap-0 overflow-x-auto">
          {TABS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setTab(c.id)}
              className={`relative cursor-pointer whitespace-nowrap px-5 py-4 text-[0.72rem] font-semibold uppercase tracking-wider transition-colors ${
                tab === c.id
                  ? "text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-ink"
                  : "text-muted hover:text-ink"
              }`}
            >
              {c.label}
              <span className="ml-2 text-[0.6rem] text-muted/60">
                {c.id === "all"
                  ? items.length
                  : items.filter((m) => m.category === c.id).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Selection hint — only shown when nothing selected */}
      <AnimatePresence>
        {selected.size === 0 && items.length > 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="wrap mt-5 text-center text-sm text-muted"
          >
            Tap any look to select it, then order all your favourites at once via WhatsApp.
          </motion.p>
        )}
      </AnimatePresence>

      {/* Grid */}
      <div className="wrap mt-6">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 py-28 text-center">
            <p className="font-display text-4xl">Nothing here yet</p>
            <p className="max-w-sm text-muted">
              New looks are added to the archive regularly. Check back soon.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {filtered.map((m, i) => (
              <CatalogueItem
                key={m.id}
                item={m}
                index={i}
                selected={selected.has(m.id)}
                onToggle={() => toggle(m.id)}
                onOrder={() => openWA([m])}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── Sticky basket bar ── */}
      <AnimatePresence>
        {selected.size > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="fixed inset-x-0 bottom-0 z-50 border-t border-ivory/10 bg-ink text-ivory shadow-[0_-24px_60px_-12px_rgba(27,23,20,0.5)]"
          >
            <div className="wrap flex flex-wrap items-center justify-between gap-3 py-4">
              {/* Selected thumbnails preview */}
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {selectedItems.slice(0, 5).map((m) => (
                    <div
                      key={m.id}
                      className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-ink bg-cream ring-1 ring-ivory/20"
                    >
                      {m.type === "image" && (
                        <Image
                          src={m.url}
                          alt=""
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      )}
                      {m.type === "video" && (
                        <div className="flex h-full w-full items-center justify-center bg-ink-mute">
                          <Play className="h-3 w-3 fill-ivory text-ivory" />
                        </div>
                      )}
                    </div>
                  ))}
                  {selectedItems.length > 5 && (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-gold-bright text-[0.65rem] font-bold text-ink ring-1 ring-ivory/20">
                      +{selectedItems.length - 5}
                    </div>
                  )}
                </div>
                <p className="text-sm">
                  <span className="font-semibold">{selected.size}</span>{" "}
                  {selected.size === 1 ? "look" : "looks"} selected
                </p>
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={clearAll}
                  className="flex cursor-pointer items-center gap-1.5 text-xs text-ivory/55 transition-colors hover:text-ivory"
                >
                  <X className="h-3.5 w-3.5" /> Clear all
                </button>

                <button
                  type="button"
                  onClick={() => openWA(selectedItems)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gold-bright px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-gold"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Order {selected.size} {selected.size === 1 ? "look" : "looks"} on WhatsApp
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
