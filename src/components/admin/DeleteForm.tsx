"use client";

import { Trash2 } from "lucide-react";

export function DeleteForm({
  action,
  message = "Delete this item? This cannot be undone.",
}: {
  action: () => void | Promise<void>;
  message?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(message)) e.preventDefault();
      }}
    >
      <button
        type="submit"
        aria-label="Delete"
        className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg text-muted transition-colors hover:bg-wine/10 hover:text-wine"
      >
        <Trash2 className="h-4 w-4" strokeWidth={1.7} />
      </button>
    </form>
  );
}
