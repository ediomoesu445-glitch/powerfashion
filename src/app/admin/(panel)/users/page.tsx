import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { fmtDate } from "@/lib/format";
import { deleteUser } from "@/actions/users";
import { DeleteForm } from "@/components/admin/DeleteForm";
import { UserForm } from "@/components/admin/UserForm";

export const dynamic = "force-dynamic";

export default async function UsersAdmin() {
  const [users, me] = await Promise.all([
    prisma.adminUser.findMany({ orderBy: { createdAt: "asc" } }),
    getSessionUser(),
  ]);
  const isAdmin = me?.role === "admin";

  return (
    <div>
      <h1 className="font-display text-3xl sm:text-4xl">Staff</h1>
      <p className="mt-1 text-sm text-muted">{users.length} team members with access.</p>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs uppercase tracking-wider text-muted">
              <th className="px-5 py-3.5 font-medium">Name</th>
              <th className="px-5 py-3.5 font-medium">Email</th>
              <th className="px-5 py-3.5 font-medium">Role</th>
              <th className="px-5 py-3.5 font-medium">Added</th>
              {isAdmin && <th className="px-5 py-3.5 text-right font-medium">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-ivory-deep/40">
                <td className="px-5 py-4 font-medium">
                  {u.name}
                  {me?.id === u.id && (
                    <span className="ml-2 text-xs text-muted">(you)</span>
                  )}
                </td>
                <td className="px-5 py-4 text-muted">{u.email}</td>
                <td className="px-5 py-4 capitalize">{u.role}</td>
                <td className="px-5 py-4 text-muted">{fmtDate(u.createdAt)}</td>
                {isAdmin && (
                  <td className="px-5 py-4">
                    <div className="flex justify-end">
                      {me?.id !== u.id && (
                        <DeleteForm
                          action={deleteUser.bind(null, u.id)}
                          message={`Remove ${u.name}'s access?`}
                        />
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isAdmin ? (
        <div className="mt-10">
          <h2 className="font-display text-2xl">Add a staff member</h2>
          <p className="mt-1 text-sm text-muted">
            They&rsquo;ll be able to sign in and manage the store.
          </p>
          <div className="mt-5">
            <UserForm />
          </div>
        </div>
      ) : (
        <p className="mt-8 rounded-2xl border border-line bg-white p-6 text-sm text-muted">
          Only admins can add or remove staff members.
        </p>
      )}
    </div>
  );
}
