import { StarDisplay } from "./StarPicker";
import { fmtDate } from "@/lib/format";

interface ReviewRow {
  id: string;
  rating: number;
  body: string;
  createdAt: Date;
  customer: { name: string };
}

interface Props {
  reviews: ReviewRow[];
  average: number;
  total: number;
}

export function ReviewList({ reviews, average, total }: Props) {
  if (total === 0) return null;

  return (
    <div>
      {/* Summary */}
      <div className="flex items-center gap-4 mb-8">
        <div className="text-center">
          <p className="font-display text-5xl">{average.toFixed(1)}</p>
          <StarDisplay rating={average} size="md" />
          <p className="mt-1 text-xs text-muted">
            {total} {total === 1 ? "review" : "reviews"}
          </p>
        </div>
      </div>

      {/* Individual reviews */}
      <div className="flex flex-col divide-y divide-line">
        {reviews.map((r) => (
          <div key={r.id} className="py-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-sm">{r.customer.name}</p>
                <p className="text-xs text-muted mt-0.5">{fmtDate(r.createdAt)}</p>
              </div>
              <StarDisplay rating={r.rating} />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink/80">{r.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
