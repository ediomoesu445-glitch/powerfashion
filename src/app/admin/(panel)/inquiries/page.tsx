import { prisma } from "@/lib/db";
import { fmtDateTime } from "@/lib/format";
import { StatusSelect } from "@/components/admin/StatusSelect";
import { updateInquiryStatus } from "@/actions/inquiries";

export const dynamic = "force-dynamic";

const STATUSES = ["new", "read", "replied"];

export default async function InquiriesAdmin() {
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="font-display text-3xl sm:text-4xl">Inquiries</h1>
      <p className="mt-1 text-sm text-muted">{inquiries.length} messages.</p>

      {inquiries.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-line bg-white p-10 text-center text-muted">
          No messages yet. Contact form submissions will appear here.
        </p>
      ) : (
        <div className="mt-8 space-y-4">
          {inquiries.map((m) => (
            <article key={m.id} className="rounded-2xl border border-line bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-medium">{m.name}</p>
                  {m.email && (
                    <a href={`mailto:${m.email}`} className="text-sm text-gold hover:underline">
                      {m.email}
                    </a>
                  )}
                  <p className="mt-0.5 text-xs text-muted">{fmtDateTime(m.createdAt)}</p>
                </div>
                <StatusSelect
                  action={updateInquiryStatus.bind(null, m.id)}
                  current={m.status}
                  options={STATUSES}
                />
              </div>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-ink-soft">
                {m.message}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
