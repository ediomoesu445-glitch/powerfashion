import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";

const COOKIE = "pf_customer";

function secretKey() {
  return new TextEncoder().encode(
    process.env.AUTH_SECRET || "dev-insecure-secret-change-me",
  );
}

export interface CustomerSession {
  id: string;
  email: string;
  name: string;
}

export function hashCustomerPassword(pw: string): Promise<string> {
  return bcrypt.hash(pw, 10);
}

export function verifyCustomerPassword(pw: string, hash: string | null): Promise<boolean> {
  if (!hash) return Promise.resolve(false);
  return bcrypt.compare(pw, hash);
}

export async function createCustomerSession(customer: CustomerSession): Promise<void> {
  const token = await new SignJWT({
    email: customer.email,
    name: customer.name,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(customer.id)
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(secretKey());

  const c = await cookies();
  c.set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function destroyCustomerSession(): Promise<void> {
  const c = await cookies();
  c.delete(COOKIE);
}

export async function getCustomerSession(): Promise<CustomerSession | null> {
  const c = await cookies();
  const token = c.get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey());
    return {
      id: String(payload.sub),
      email: String(payload.email),
      name: String(payload.name),
    };
  } catch {
    return null;
  }
}
