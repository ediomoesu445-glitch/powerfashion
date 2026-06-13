"use client";

import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CartDrawer } from "./CartDrawer";
import { WhatsAppFab } from "./WhatsAppFab";
import { CursorGlow } from "@/components/ui/CursorGlow";

export function SiteFrame({
  children,
  customerName,
}: {
  children: React.ReactNode;
  customerName?: string | null;
}) {
  const pathname = usePathname();

  if (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/hero-demo") ||
    pathname.startsWith("/brand-hero")
  ) {
    return <>{children}</>;
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[9999] focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink focus:outline-none"
      >
        Skip to content
      </a>
      <CursorGlow />
      <Header customerName={customerName} />
      <main id="main-content" className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />
      <WhatsAppFab />
    </>
  );
}
