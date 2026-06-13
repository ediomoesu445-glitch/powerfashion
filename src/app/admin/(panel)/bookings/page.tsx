import { prisma } from "@/lib/db";
import { fmtDate } from "@/lib/format";
import { StatusSelect } from "@/components/admin/StatusSelect";
import { updateBookingStatus } from "@/actions/bookings";

export const dynamic = "force-dynamic";

const STATUSES = ["new", "confirmed", "completed", "cancelled"];

export default async function BookingsAdmin() {
  const bookings = await prisma.booking.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="font-display text-3xl sm:text-4xl">Bespoke Bookings</h1>
      <p className="mt-1 text-sm text-muted">{bookings.length} appointment requests.</p>

      {bookings.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-line bg-white p-10 text-center text-muted">
          No bookings yet. Requests from the bespoke form will appear here.
        </p>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-wider text-muted">
                <th className="px-5 py-3.5 font-medium">Client</th>
                <th className="px-5 py-3.5 font-medium">Service</th>
                <th className="px-5 py-3.5 font-medium">Preferred</th>
                <th className="px-5 py-3.5 font-medium">Notes</th>
                <th className="px-5 py-3.5 font-medium">Requested</th>
                <th className="px-5 py-3.5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {bookings.map((b) => (
                <tr key={b.id} className="align-top hover:bg-ivory-deep/40">
                  <td className="px-5 py-4">
                    <p className="font-medium">{b.name}</p>
                    <a href={`tel:${b.phone}`} className="text-xs text-muted hover:text-ink">
                      {b.phone}
                    </a>
                  </td>
                  <td className="px-5 py-4">{b.service}</td>
                  <td className="px-5 py-4 text-muted">{b.date || "—"}</td>
                  <td className="max-w-[220px] px-5 py-4 text-muted">
                    <span className="line-clamp-2" title={b.notes ?? ""}>
                      {b.notes || "—"}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-muted">{fmtDate(b.createdAt)}</td>
                  <td className="px-5 py-4">
                    <StatusSelect
                      action={updateBookingStatus.bind(null, b.id)}
                      current={b.status}
                      options={STATUSES}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
