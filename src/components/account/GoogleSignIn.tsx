"use client";

import Script from "next/script";
import { useCallback, useRef, useState, useTransition } from "react";
import { loginWithGoogle } from "@/actions/customer";

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: {
            client_id: string;
            callback: (r: { credential: string }) => void;
          }) => void;
          renderButton: (el: HTMLElement, cfg: object) => void;
        };
      };
    };
  }
}

export function GoogleSignIn({ mode = "signin" }: { mode?: "signin" | "signup" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const initButton = useCallback(() => {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!clientId || !window.google || !ref.current) return;

    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: ({ credential }) => {
        setError(null);
        startTransition(async () => {
          const result = await loginWithGoogle(credential);
          if (result?.error) setError(result.error);
        });
      },
    });

    window.google.accounts.id.renderButton(ref.current, {
      theme: "outline",
      size: "large",
      text: mode === "signup" ? "signup_with" : "signin_with",
      shape: "rectangular",
      width: Math.min(ref.current.offsetWidth || 380, 400),
    });
  }, [mode]);

  if (!process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID) return null;

  return (
    <div className={isPending ? "pointer-events-none opacity-50" : ""}>
      <Script
        src="https://accounts.google.com/gsi/client"
        onLoad={initButton}
        strategy="afterInteractive"
      />
      <div ref={ref} className="flex w-full justify-center" />
      {isPending && (
        <p className="mt-2 text-center text-sm text-muted">Signing in…</p>
      )}
      {error && (
        <p className="mt-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
