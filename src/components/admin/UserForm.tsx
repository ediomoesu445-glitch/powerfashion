"use client";

import { useActionState } from "react";
import { Check } from "lucide-react";
import { createUser, type UserState } from "@/actions/users";
import { SubmitButton } from "./SubmitButton";

const field =
  "w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none transition-colors";
const labelCls = "mb-1.5 block text-sm font-medium";

export function UserForm() {
  const [state, formAction] = useActionState<UserState, FormData>(createUser, {});

  return (
    <form
      action={formAction}
      className="space-y-5 rounded-2xl border border-line bg-white p-6"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="u-name" className={labelCls}>
            Name
          </label>
          <input id="u-name" name="name" required className={field} />
        </div>
        <div>
          <label htmlFor="u-email" className={labelCls}>
            Email
          </label>
          <input id="u-email" name="email" type="email" required className={field} />
        </div>
        <div>
          <label htmlFor="u-password" className={labelCls}>
            Password
          </label>
          <input
            id="u-password"
            name="password"
            type="password"
            required
            minLength={6}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="u-role" className={labelCls}>
            Role
          </label>
          <select id="u-role" name="role" defaultValue="staff" className={`${field} cursor-pointer`}>
            <option value="staff">Staff</option>
            <option value="admin">Admin (can manage staff)</option>
          </select>
        </div>
      </div>

      {state.error && (
        <p className="rounded-lg bg-wine/10 px-4 py-3 text-sm text-wine">{state.error}</p>
      )}

      <div className="flex items-center gap-4 pt-1">
        <SubmitButton className="cursor-pointer rounded-full bg-ink px-7 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink-soft disabled:opacity-60">
          Add staff member
        </SubmitButton>
        {state.ok && (
          <span className="flex items-center gap-1.5 text-sm text-emerald-700">
            <Check className="h-4 w-4" /> Staff member added
          </span>
        )}
      </div>
    </form>
  );
}
