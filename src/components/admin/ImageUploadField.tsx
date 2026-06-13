"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Images, UploadCloud, X } from "lucide-react";
import { MediaPickerModal } from "./MediaPickerModal";

const field =
  "w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none transition-colors";

export function ImageUploadField({ defaultValue }: { defaultValue?: string }) {
  const [url, setUrl] = useState(defaultValue || "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [picking, setPicking] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const onPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setError("");
    const fd = new FormData();
    fd.append("file", file);
    const catEl = document.getElementById("category") as HTMLSelectElement | null;
    fd.append("category", catEl?.value || "ready-to-wear");
    try {
      const res = await fetch("/api/admin/media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed.");
      setUrl(data.media.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <div>
      <div className="flex items-center gap-4">
        {/* Preview thumbnail */}
        <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-md border border-line bg-cream">
          {url ? (
            <Image src={url} alt="" fill sizes="80px" className="object-cover" />
          ) : (
            <span className="grid h-full w-full place-items-center text-[0.7rem] text-muted">
              No image
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-2">
          <label className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-line px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-cream">
            <UploadCloud className="h-3.5 w-3.5" />
            {busy ? "Uploading…" : "Upload new"}
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              hidden
              onChange={onPick}
            />
          </label>

          <button
            type="button"
            onClick={() => setPicking(true)}
            className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-line px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-cream"
          >
            <Images className="h-3.5 w-3.5" />
            Pick from library
          </button>

          {url && (
            <button
              type="button"
              onClick={() => setUrl("")}
              className="inline-flex w-fit cursor-pointer items-center gap-1 rounded-full px-3 py-2 text-xs text-muted transition-colors hover:text-wine"
            >
              <X className="h-3.5 w-3.5" /> Remove
            </button>
          )}
        </div>
      </div>

      {/* URL input — also accepts a pasted URL directly */}
      <input
        name="image"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="/uploads/… or paste an external URL"
        className={`${field} mt-3`}
      />

      {error && <p className="mt-2 text-sm text-wine">{error}</p>}

      {picking && (
        <MediaPickerModal onPick={(u) => setUrl(u)} onClose={() => setPicking(false)} />
      )}
    </div>
  );
}
