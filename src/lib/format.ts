/** Format a number as Nigerian Naira, e.g. 95000 -> "₦95,000". */
export function naira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}

/** "14 Jun 2026" */
export function fmtDate(d: Date | string): string {
  return new Date(d).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** "14 Jun 2026, 10:32" */
export function fmtDateTime(d: Date | string): string {
  return new Date(d).toLocaleString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
