"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, UploadCloud } from "lucide-react";

const field =
  "w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none transition-colors";
const labelCls = "mb-1.5 block text-sm font-medium";

const CATEGORIES = [
  { id: "ready-to-wear", label: "Ready-to-Wear" },
  { id: "accessories", label: "Accessories" },
  { id: "fabrics", label: "Fabrics" },
  { id: "bespoke", label: "Bespoke Atelier" },
];

export function MediaUploader() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [title, setTitle] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const file = fileRef.current?.files?.[0];
    if (!file) {
      setError("Choose an image or video first.");
      return;
    }
    setBusy(true);
    setError("");
    setDone(false);

    const fd = new FormData();
    fd.append("file", file);
    fd.append("category", category);
    fd.append("title", title);

    try {
      const res = await fetch("/api/admin/media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed.");
      setTitle("");
      if (fileRef.current) fileRef.current.value = "";
      setDone(true);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl border border-line bg-white p-6"
    >
      <div className="grid gap-5 sm:grid-cols-3">
        <div className="sm:col-span-3">
          <label htmlFor="media-file" className={labelCls}>
            Image or video
          </label>
          <input
            id="media-file"
            ref={fileRef}
            type="file"
            accept="image/*,video/*"
            onChange={() => setDone(false)}
            className="block w-full cursor-pointer text-sm text-muted file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-ink file:px-5 file:py-2.5 file:text-[0.72rem] file:font-semibold file:uppercase file:tracking-[0.16em] file:text-ivory hover:file:bg-ink-soft"
          />
          <p className="mt-1.5 text-xs text-muted">
            Images up to 8MB, videos up to 60MB.
          </p>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="media-cat" className={labelCls}>
            Section
          </label>
          <select
            id="media-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`${field} cursor-pointer`}
          >
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="media-title" className={labelCls}>
            Title <span className="text-muted">(optional)</span>
          </label>
          <input
            id="media-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={field}
          />
        </div>
      </div>

      {error && (
        <p className="mt-4 rounded-lg bg-wine/10 px-4 py-3 text-sm text-wine">
          {error}
        </p>
      )}

      <div className="mt-5 flex items-center gap-4">
        <button
          type="submit"
          disabled={busy}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-7 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink-soft disabled:opacity-60"
        >
          <UploadCloud className="h-4 w-4" />
          {busy ? "Uploading…" : "Upload"}
        </button>
        {done && (
          <span className="flex items-center gap-1.5 text-sm text-emerald-700">
            <Check className="h-4 w-4" /> Uploaded
          </span>
        )}
      </div>
    </form>
  );
}
