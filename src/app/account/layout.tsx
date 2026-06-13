import type { Metadata } from "next";

export const metadata: Metadata = { title: "My Account" };

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-ivory pt-[68px] md:pt-[76px]">
      <div className="wrap py-16 sm:py-20">
        <div className="mx-auto max-w-xl">{children}</div>
      </div>
    </div>
  );
}
