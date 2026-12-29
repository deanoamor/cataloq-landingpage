import Image from "next/image";
import Link from "next/link";
import { MobileHeader } from "./mobile-header";
import { StickyBar } from "./sticky-bar";
import { Button } from "./ui";
import { asset, bgImage } from "@/lib";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/fitur", label: "Fitur" },
  { href: "/solusi", label: "Solusi" },
  { href: "/harga", label: "Harga" },
];

export function SiteHeader({ active, sticky }: { active: string; sticky?: boolean }) {
  const bar = (
    <div className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between gap-4 px-6 lg:px-20">
      <Link href="/" className="lg:w-40">
        <Image src={asset("/logo-cataloq.svg")} alt="Cataloq" width={160} height={40} priority />
      </Link>
      <nav className="flex justify-center gap-1">
        {links.map((l) => {
          const on = l.href === active;
          return (
            <Link
              key={l.href}
              href={l.href}
              aria-current={on ? "page" : undefined}
              className={`border-b px-3 py-2 text-base text-white lg:min-w-26 lg:px-5 lg:text-center ${
                on ? "border-white/70 font-semibold" : "border-transparent font-medium hover:border-white/30"
              }`}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>
      <div className="flex justify-end lg:w-40">
        <Button>Masuk Cataloq</Button>
      </div>
    </div>
  );

  return (
    <header>
      <Link href="/fitur" className="block bg-ink px-4 py-2.5 text-center text-sm font-medium text-white">
        Baru: Table QR, pelanggan pesan langsung dari meja →
      </Link>
      <MobileHeader active={active} links={links} />
      {sticky ? <StickyBar>{bar}</StickyBar> : <div className="hidden md:block">{bar}</div>}
    </header>
  );
}

export function SubHeader({ active }: { active: string }) {
  return (
    <div className="bg-brand bg-[length:max(100%,1440px)_auto] bg-top" style={bgImage("/pattern-hero.svg")}>
      <SiteHeader active={active} sticky={active === "/harga"} />
    </div>
  );
}
