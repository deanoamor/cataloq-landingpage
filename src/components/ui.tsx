import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon, MinusSignIcon, Tick02Icon } from "@hugeicons/core-free-icons";

const tones = {
  brand: "bg-brand text-white hover:bg-blue-700",
  dark: "bg-ink text-white hover:bg-black",
  light: "bg-white text-ink hover:bg-page",
};

export function Button({
  href = "#",
  tone = "dark",
  className = "",
  children,
}: {
  href?: string;
  tone?: keyof typeof tones;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex h-10 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors ${tones[tone]} ${className}`}
    >
      {children}
    </Link>
  );
}

export function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Button href={href} className="h-14! px-8! text-base!">
      {children}
      <HugeiconsIcon icon={ArrowRight02Icon} size={16} />
    </Button>
  );
}

export function Check({ tone = "brand", off = false }: { tone?: "brand" | "dark"; off?: boolean }) {
  const bg = off ? "bg-[#d6d6da]" : tone === "brand" ? "bg-brand" : "bg-ink";
  return (
    <span className={`inline-flex size-5 shrink-0 items-center justify-center rounded-full text-white ${bg}`}>
      <HugeiconsIcon icon={off ? MinusSignIcon : Tick02Icon} size={12} strokeWidth={3} />
      <span className="sr-only">{off ? "Tidak termasuk" : "Termasuk"}</span>
    </span>
  );
}

export function Container({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1440px] px-5 md:px-20 ${className}`}>{children}</div>;
}
