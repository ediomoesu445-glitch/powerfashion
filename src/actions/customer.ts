"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { prisma } from "@/lib/db";
import {
  hashCustomerPassword,
  verifyCustomerPassword,
  createCustomerSession,
  destroyCustomerSession,
  getCustomerSession,
} from "@/lib/customer-auth";

const GOOGLE_JWKS = createRemoteJWKSet(
  new URL("https://www.googleapis.com/oauth2/v3/certs"),
);

export async function signupCustomer(
  _prev: { error?: string } | null,
  fd: FormData,
): Promise<{ error: string }> {
  const name = String(fd.get("name") || "").trim();
  const email = String(fd.get("email") || "").trim().toLowerCase();
  const password = String(fd.get("password") || "");

  if (!name || !email || !password)
    return { error: "Please fill in all fields." };
  if (password.length < 8)
    return { error: "Password must be at least 8 characters." };

  const existing = await prisma.customer.findUnique({ where: { email } });
  if (existing) return { error: "An account with this email already exists." };

  const customer = await prisma.customer.create({
    data: { name, email, passwordHash: await hashCustomerPassword(password) },
  });

  await createCustomerSession({
    id: customer.id,
    email: customer.email,
    name: customer.name,
  });
  redirect("/account");
}

export async function loginCustomer(
  _prev: { error?: string } | null,
  fd: FormData,
): Promise<{ error: string }> {
  const email = String(fd.get("email") || "").trim().toLowerCase();
  const password = String(fd.get("password") || "");

  const customer = await prisma.customer.findUnique({ where: { email } });
  if (
    !customer ||
    !(await verifyCustomerPassword(password, customer.passwordHash))
  )
    return { error: "Incorrect email or password." };

  await createCustomerSession({
    id: customer.id,
    email: customer.email,
    name: customer.name,
  });
  redirect("/account");
}

export async function loginWithGoogle(
  credential: string,
): Promise<{ error: string } | undefined> {
  let sessionData: { id: string; email: string; name: string } | null = null;

  try {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    if (!clientId) return { error: "Google sign-in is not configured." };

    const { payload } = await jwtVerify(credential, GOOGLE_JWKS, {
      issuer: ["accounts.google.com", "https://accounts.google.com"],
      audience: clientId,
    });

    const email = (payload["email"] as string)?.toLowerCase();
    if (!email) return { error: "No email found in Google account." };

    const name =
      (payload["name"] as string) || email.split("@")[0];

    let customer = await prisma.customer.findUnique({ where: { email } });

    if (!customer) {
      customer = await prisma.customer.create({
        data: { email, name, passwordHash: null, notifyNew: true },
      });
    }

    sessionData = {
      id: customer.id,
      email: customer.email,
      name: customer.name,
    };
  } catch (e) {
    console.error("[google-auth]", e);
    return { error: "Google sign-in failed. Please try again." };
  }

  if (!sessionData) return { error: "Sign-in failed. Please try again." };

  await createCustomerSession(sessionData);
  redirect("/account");
}

export async function logoutCustomer() {
  await destroyCustomerSession();
  redirect("/");
}

export async function updateNotifyPrefs(fd: FormData) {
  const session = await getCustomerSession();
  if (!session) return;
  await prisma.customer.update({
    where: { id: session.id },
    data: { notifyNew: fd.get("notifyNew") === "on" },
  });
  revalidatePath("/account");
}

export async function updateProfile(fd: FormData) {
  const session = await getCustomerSession();
  if (!session) return;
  await prisma.customer.update({
    where: { id: session.id },
    data: {
      name: String(fd.get("name") || "").trim() || undefined,
      phone: String(fd.get("phone") || "").trim() || null,
      address: String(fd.get("address") || "").trim() || null,
      city: String(fd.get("city") || "").trim() || null,
      state: String(fd.get("state") || "").trim() || null,
    },
  });
  revalidatePath("/account");
}
