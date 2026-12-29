"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/* Di ponsel: baris pill kecil menempel di bawah layar, bisa digeser. Di desktop: sidebar. */
export function FeatureNav({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0].id);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const passed = items.filter((s) => (document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * 0.4);
      setActive((passed.at(-1) ?? items[0]).id);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  // pill yang aktif digeser ke tengah
  useEffect(() => {
    const bar = nav.current;
    const pill = bar?.querySelector<HTMLElement>("[aria-current]");
    if (bar && pill) bar.scrollTo({ left: pill.offsetLeft - (bar.clientWidth - pill.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav
      ref={nav}
      aria-label="Daftar fitur"
      className="sticky z-30 flex gap-1.5 max-lg:bottom-3 max-lg:order-last max-lg:overflow-x-auto max-lg:rounded-full max-lg:bg-white max-lg:p-1.5 max-lg:shadow-[0_8px_24px_rgba(28,28,30,0.16)] max-lg:[scrollbar-width:none] lg:top-6 lg:w-64 lg:flex-col lg:gap-2 lg:self-start"
    >
      {items.map((s) => {
        const on = s.id === active;
        return (
          <Link
            key={s.id}
            href={`#${s.id}`}
            aria-current={on ? "true" : undefined}
            className={`shrink-0 rounded-full px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap max-lg:border lg:border-0 lg:px-5 lg:py-4 lg:text-base ${
              on ? "border-ink bg-ink text-white" : "border-[#d4d4d8] bg-white hover:bg-page"
            }`}
          >
            {s.title}
          </Link>
        );
      })}
    </nav>
  );
}
