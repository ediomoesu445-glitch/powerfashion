"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  BarChart2,
  BookUser,
  CalendarCheck,
  ImagePlus,
  Images,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Menu,
  Receipt,
  Settings,
  ShoppingBag,
  SquareArrowOutUpRight,
  Star,
  Users,
  X,
} from "lucide-react";
import { logout } from "@/actions/auth";
import type { SessionUser } from "@/lib/auth";
import { LogoMark } from "@/components/ui/LogoMark";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Products", icon: ShoppingBag },
  { href: "/admin/orders", label: "Orders", icon: Receipt },
  { href: "/admin/bookings", label: "Bookings", icon: CalendarCheck },
  { href: "/admin/inquiries", label: "Inquiries", icon: MessageSquare },
  { href: "/admin/collections", label: "Collections", icon: Images },
  { href: "/admin/media", label: "Media", icon: ImagePlus },
  { href: "/admin/reviews", label: "Reviews", icon: Star },
  { href: "/admin/customers", label: "Customers", icon: BookUser },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart2 },
  { href: "/admin/settings", label: "Settings", icon: Settings },
  { href: "/admin/users", label: "Staff", icon: Users },
];

export function AdminSidebar({ user }: { user: SessionUser }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const NavLinks = (
    <nav className="flex flex-col gap-1">
      {NAV.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
              active
                ? "bg-ivory/15 text-ivory"
                : "text-ivory/65 hover:bg-ivory/10 hover:text-ivory"
            }`}
          >
            <item.icon className="h-[18px] w-[18px]" strokeWidth={1.7} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  const Brand = (
    <Link href="/admin" className="flex items-center gap-2.5">
      <LogoMark size={26} className="text-gold-bright flex-none" />
      <span className="font-display text-xl tracking-tight text-ivory">
        Power<span className="text-gold-bright">Fashion</span>Empire
      </span>
    </Link>
  );

  const Bottom = (
    <div className="mt-auto space-y-3 border-t border-ivory/10 pt-4">
      <Link
        href="/"
        className="flex items-center gap-2 px-3 text-xs text-ivory/55 transition-colors hover:text-ivory"
      >
        <SquareArrowOutUpRight className="h-4 w-4" /> View store
      </Link>
      <div className="flex items-center justify-between gap-2 px-3">
        <div className="min-w-0">
          <p className="truncate text-sm text-ivory">{user.name}</p>
          <p className="truncate text-xs text-ivory/45">{user.email}</p>
        </div>
        <form action={logout}>
          <button
            type="submit"
            aria-label="Sign out"
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg text-ivory/65 transition-colors hover:bg-ivory/10 hover:text-ivory"
          >
            <LogOut className="h-[18px] w-[18px]" strokeWidth={1.7} />
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-ink/10 bg-ink px-4 lg:hidden">
        {Brand}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="grid h-10 w-10 cursor-pointer place-items-center rounded-lg text-ivory"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Desktop fixed sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-64 lg:flex-col lg:bg-ink lg:p-5">
        {Brand}
        <div className="mt-8 flex flex-1 flex-col">
          {NavLinks}
          {Bottom}
        </div>
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-ink/60"
            onClick={() => setOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 flex w-72 flex-col bg-ink p-5">
            <div className="flex items-center justify-between">
              {Brand}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-lg text-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-8 flex flex-1 flex-col">
              {NavLinks}
              {Bottom}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
