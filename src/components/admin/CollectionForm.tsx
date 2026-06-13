"use client";

import Link from "next/link";
import { SubmitButton } from "./SubmitButton";
import { ImageUploadField } from "./ImageUploadField";

const field =
  "w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none transition-colors";
const labelCls = "mb-1.5 block text-sm font-medium";

const VARIANTS = [
  "editorial",
  "wine",
  "hero",
  "ready-to-wear",
  "fabrics",
  "accessories",
];

export interface CollectionDefaults {
  name?: string;
  season?: string;
  blurb?: string;
  cover?: string;
  variant?: string;
  sortOrder?: number;
}

export function CollectionForm({
  action,
  defaults = {},
  submitLabel = "Save collection",
}: {
  action: (fd: FormData) => void | Promise<void>;
  defaults?: CollectionDefaults;
  submitLabel?: string;
}) {
  const d = defaults;
  return (
    <form action={action} className="max-w-2xl space-y-6">
      <div className="space-y-5 rounded-2xl border border-line bg-white p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={labelCls}>
              Collection name
            </label>
            <input id="name" name="name" required defaultValue={d.name} className={field} />
          </div>
          <div>
            <label htmlFor="season" className={labelCls}>
              Season / label
            </label>
            <input
              id="season"
              name="season"
              required
              defaultValue={d.season}
              placeholder="e.g. Festive '25"
              className={field}
            />
          </div>
        </div>

        <div>
          <label htmlFor="blurb" className={labelCls}>
            Description
          </label>
          <textarea
            id="blurb"
            name="blurb"
            rows={3}
            required
            defaultValue={d.blurb}
            className={`${field} resize-none`}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="variant" className={labelCls}>
              Artwork style{" "}
              <span className="text-muted">(used when no cover photo is set)</span>
            </label>
            <select
              id="variant"
              name="variant"
              defaultValue={d.variant ?? "editorial"}
              className={`${field} cursor-pointer capitalize`}
            >
              {VARIANTS.map((v) => (
                <option key={v} value={v} className="capitalize">
                  {v}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="sortOrder" className={labelCls}>
              Sort order
            </label>
            <input
              id="sortOrder"
              name="sortOrder"
              type="number"
              defaultValue={d.sortOrder ?? 0}
              className={field}
            />
          </div>
        </div>
      </div>

      {/* Cover image — from media library or external URL */}
      <div className="rounded-2xl border border-line bg-white p-6">
        <span className={labelCls}>
          Cover photo{" "}
          <span className="text-muted">(optional — upload or pick from library)</span>
        </span>
        <ImageUploadField defaultValue={d.cover} />
      </div>

      <div className="flex items-center gap-3">
        <SubmitButton className="cursor-pointer rounded-full bg-ink px-7 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink-soft disabled:opacity-60">
          {submitLabel}
        </SubmitButton>
        <Link
          href="/admin/collections"
          className="rounded-full border border-line px-7 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-cream"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
