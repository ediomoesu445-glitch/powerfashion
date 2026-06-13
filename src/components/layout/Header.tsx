"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, ShoppingBag, UserCircle, X } from "lucide-react";
import { site } from "@/lib/site";
import { useCart } from "@/context/CartContext";
import { LogoMark } from "@/components/ui/LogoMark";

export function Header({
  customerName,
}: {
  customerName?: string | null;
}) {
  const pathname = usePathname();
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === "/";
  const overlay = isHome && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close menu on route change.
  useEffect(() => setMenuOpen(false), [pathname]);

  const textTone = overlay ? "text-ivory" : "text-ink";
  const shell = overlay
    ? "bg-transparent"
    : "glass border-b border-line shadow-[0_10px_30px_-24px_rgba(27,23,20,0.4)]";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${shell} ${textTone}`}
      >
        <div className="wrap flex h-[68px] items-center justify-between md:h-[76px]">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5"
            aria-label={`${site.name} home`}
          >
            <LogoMark size={26} className="text-gold-bright flex-none" />
            <span className="font-display text-lg sm:text-2xl leading-none tracking-tight">
              Power<span className="text-gold-bright">Fashion</span>Empire
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-9 md:flex">
            {site.nav.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={active}
                  className="link-underline text-[0.78rem] font-medium uppercase tracking-[0.16em] transition-opacity hover:opacity-100 opacity-90"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1">
            {/* Account */}
            <Link
              href={customerName ? "/account" : "/account/login"}
              aria-label={customerName ? `Account — ${customerName}` : "Sign in"}
              className="relative grid h-11 w-11 cursor-pointer place-items-center rounded-full transition-colors hover:bg-current/10"
              title={customerName ? `Signed in as ${customerName}` : "Sign in / Create account"}
            >
              <UserCircle className="h-5 w-5" strokeWidth={1.5} />
              {customerName && (
                <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-gold ring-2 ring-current" />
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
              className="relative grid h-11 w-11 cursor-pointer place-items-center rounded-full transition-colors hover:bg-current/10"
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold-bright px-1 text-[0.65rem] font-bold text-ink">
                  {count}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full transition-colors hover:bg-current/10 md:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex flex-col bg-ink text-ivory md:hidden"
          >
            <div className="wrap flex h-[68px] items-center justify-between">
              <span className="flex items-center gap-2.5 font-display text-lg tracking-tight">
                <LogoMark size={26} className="text-gold-bright flex-none" />
                Power<span className="text-gold-bright">Fashion</span>Empire
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="grid h-11 w-11 cursor-pointer place-items-center rounded-full transition-colors hover:bg-ivory/10"
              >
                <X className="h-6 w-6" strokeWidth={1.5} />
              </button>
            </div>
            <nav className="wrap mt-6 flex flex-col gap-1">
              {[{ label: "Home", href: "/" }, ...site.nav].map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                >
                  <Link
                    href={item.href}
                    className="block border-b border-ivory/10 py-5 font-display text-4xl"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * (site.nav.length + 1) + 0.1 }}
              >
                <Link
                  href={customerName ? "/account" : "/account/login"}
                  className="block border-b border-ivory/10 py-5 font-display text-4xl"
                >
                  {customerName ? "My Account" : "Sign in"}
                </Link>
              </motion.div>
            </nav>
            <div className="wrap mt-auto pb-10 text-sm text-ivory/70">
              <p>{site.address.line1}, {site.address.city}</p>
              <p className="mt-1">{site.phoneDisplay}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
