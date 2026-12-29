"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon, Menu01Icon } from "@hugeicons/core-free-icons";
import { Button } from "./ui";
import { asset } from "@/lib";

export function MobileHeader({ active, links }: { active: string; links: { href: string; label: string }[] }) {
  const [stuck, setStuck] = useState(false);
  const slot = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  useEffect(() => {
    // menempel begitu bar pengumuman terlewati
    const onScroll = () => setStuck((slot.current?.getBoundingClientRect().top ?? 0) < 0);
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => desktop.matches && menu.current?.close();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      desktop.removeEventListener("change", onResize);
    };
  }, []);

  return (
    <div className="md:hidden">
      <div ref={slot} className="h-[88px]">
      <div
        className={`flex h-[88px] items-center justify-between px-5 ${
          stuck ? "fixed inset-x-0 top-0 z-40 bg-brand shadow-[0_4px_16px_rgba(28,28,30,0.12)]" : ""
        }`}
      >
        <Link href="/">
          <Image src={asset("/logo-cataloq.svg")} alt="Cataloq" width={140} height={35} loading="eager" />
        </Link>
        <button
          type="button"
          aria-label="Buka menu"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
          className="grid size-10 cursor-pointer place-items-center rounded-xl bg-white text-ink"
        >
          <HugeiconsIcon icon={Menu01Icon} size={20} />
        </button>
      </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        data-lenis-prevent
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-3 w-[calc(100%-24px)] max-w-none rounded-[28px] bg-white text-ink shadow-2xl backdrop:bg-ink/40 backdrop:backdrop-blur-sm"
      >
        <div className="p-5">
          <div className="flex items-center justify-between">
            <Image src={asset("/logo-cataloq-ink.svg")} alt="Cataloq" width={120} height={30} />
            <button type="button" aria-label="Tutup menu" onClick={close} className="grid size-11 cursor-pointer place-items-center rounded-full bg-page">
              <HugeiconsIcon icon={Cancel01Icon} size={20} />
            </button>
          </div>
          <nav className="mt-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={close}
                aria-current={l.href === active ? "page" : undefined}
                className={`flex items-center gap-2 py-2.5 text-[32px] font-medium ${l.href === active ? "text-ink" : "text-[#9b9ba1]"}`}
              >
                {l.label}
                {l.href === active && <span className="size-2 rounded-full bg-brand" />}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-3 border-t border-line pt-6">
            <Button tone="brand" className="h-12! rounded-xl!">
              Masuk Cataloq
            </Button>
            <Button tone="light" className="h-12! rounded-xl! border border-line">
              Coba Demo Sekarang
            </Button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
