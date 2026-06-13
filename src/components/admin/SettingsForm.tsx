"use client";

import { useActionState } from "react";
import { Check } from "lucide-react";
import { updateSettings, type SettingsState } from "@/actions/settings";
import { SubmitButton } from "./SubmitButton";

const field =
  "w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none transition-colors";
const labelCls = "mb-1.5 block text-sm font-medium";

export function SettingsForm({
  fields,
  values,
}: {
  fields: readonly { key: string; label: string }[];
  values: Record<string, string>;
}) {
  const [state, formAction] = useActionState<SettingsState, FormData>(
    updateSettings,
    {},
  );

  return (
    <form
      action={formAction}
      className="max-w-3xl space-y-5 rounded-2xl border border-line bg-white p-6"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.key}>
            <label htmlFor={f.key} className={labelCls}>
              {f.label}
            </label>
            <input
              id={f.key}
              name={f.key}
              defaultValue={values[f.key] ?? ""}
              className={field}
            />
          </div>
        ))}
      </div>

      <div className="flex items-center gap-4 pt-1">
        <SubmitButton className="cursor-pointer rounded-full bg-ink px-7 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink-soft disabled:opacity-60">
          Save settings
        </SubmitButton>
        {state.ok && (
          <span className="flex items-center gap-1.5 text-sm text-emerald-700">
            <Check className="h-4 w-4" /> Saved
          </span>
        )}
      </div>
    </form>
  );
}
