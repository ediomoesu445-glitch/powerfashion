import { createHmac } from "crypto";

const BASE = "https://api.paystack.co";

function secret(): string {
  const key = process.env.PAYSTACK_SECRET_KEY;
  if (!key) throw new Error("PAYSTACK_SECRET_KEY is not set");
  return key;
}

export async function paystackInit(opts: {
  email: string;
  amount: number; // naira — converted to kobo internally
  reference: string;
  callbackUrl: string;
  customerName: string;
}) {
  const res = await fetch(`${BASE}/transaction/initialize`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secret()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: opts.email,
      amount: opts.amount * 100, // kobo
      reference: opts.reference,
      callback_url: opts.callbackUrl,
      metadata: {
        custom_fields: [
          { display_name: "Customer Name", variable_name: "customer_name", value: opts.customerName },
        ],
      },
    }),
  });
  const data = await res.json();
  if (!data.status) throw new Error(data.message || "Paystack init failed");
  return data.data as { authorization_url: string; access_code: string; reference: string };
}

export async function paystackVerify(reference: string) {
  const res = await fetch(`${BASE}/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${secret()}` },
    cache: "no-store",
  });
  const data = await res.json();
  return data as {
    status: boolean;
    data: {
      status: string; // "success" | "failed" | "abandoned"
      amount: number; // kobo
      reference: string;
      paid_at: string;
      customer: { email: string; first_name?: string; last_name?: string };
    };
  };
}

export function verifyPaystackSignature(rawBody: string, signature: string): boolean {
  const hash = createHmac("sha512", secret()).update(rawBody).digest("hex");
  return hash === signature;
}
