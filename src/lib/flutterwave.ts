const BASE = "https://api.flutterwave.com/v3";

function secret(): string {
  const key = process.env.FLUTTERWAVE_SECRET_KEY;
  if (!key) throw new Error("FLUTTERWAVE_SECRET_KEY is not set");
  return key;
}

export async function flutterwaveInit(opts: {
  txRef: string;
  amount: number; // naira
  email: string;
  phone: string;
  name: string;
  redirectUrl: string;
}) {
  const res = await fetch(`${BASE}/payments`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secret()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      tx_ref: opts.txRef,
      amount: opts.amount,
      currency: "NGN",
      redirect_url: opts.redirectUrl,
      customer: { email: opts.email, phone_number: opts.phone, name: opts.name },
      customizations: {
        title: "PowerFashionEmpire",
        description: "Your PowerFashionEmpire order",
      },
    }),
  });
  const data = await res.json();
  if (data.status !== "success") throw new Error(data.message || "Flutterwave init failed");
  return data.data as { link: string };
}

export async function flutterwaveVerify(transactionId: string) {
  const res = await fetch(`${BASE}/transactions/${transactionId}/verify`, {
    headers: { Authorization: `Bearer ${secret()}` },
    cache: "no-store",
  });
  const data = await res.json();
  return data as {
    status: string;
    data: {
      status: string; // "successful" | "failed"
      amount: number;
      tx_ref: string;
      id: number;
      flw_ref: string;
      currency: string;
    };
  };
}

// Flutterwave sends a static secret hash you configure in their dashboard
export function verifyFlutterwaveWebhook(signature: string): boolean {
  const hash = process.env.FLUTTERWAVE_WEBHOOK_HASH;
  if (!hash) return false;
  return signature === hash;
}
