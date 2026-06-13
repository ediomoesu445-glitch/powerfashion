"use client";

export function StatusSelect({
  action,
  current,
  options,
}: {
  action: (fd: FormData) => void | Promise<void>;
  current: string;
  options: string[];
}) {
  return (
    <form action={action}>
      <select
        name="status"
        defaultValue={current}
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className="cursor-pointer rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-medium capitalize focus:border-ink focus:outline-none"
        aria-label="Update status"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </form>
  );
}
