"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/guard";
import { hashPassword } from "@/lib/auth";

export interface UserState {
  error?: string;
  ok?: boolean;
}

export async function createUser(
  _prev: UserState,
  fd: FormData,
): Promise<UserState> {
  await requireAdmin();
  const name = String(fd.get("name") || "").trim();
  const email = String(fd.get("email") || "").toLowerCase().trim();
  const password = String(fd.get("password") || "");
  const role = String(fd.get("role") || "staff");

  if (!name || !email || password.length < 6) {
    return { error: "Name, email and a password of 6+ characters are required." };
  }
  const existing = await prisma.adminUser.findUnique({ where: { email } });
  if (existing) {
    return { error: "A user with that email already exists." };
  }

  await prisma.adminUser.create({
    data: { name, email, role, passwordHash: await hashPassword(password) },
  });
  revalidatePath("/admin/users");
  return { ok: true };
}

export async function deleteUser(id: string) {
  const me = await requireAdmin();
  if (me.id === id) throw new Error("You cannot delete your own account.");
  await prisma.adminUser.delete({ where: { id } });
  revalidatePath("/admin/users");
}
