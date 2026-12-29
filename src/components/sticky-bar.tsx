"use client";

import { useEffect, useRef, useState } from "react";

/* Baris header desktop (tinggi 88px) yang menempel di atas begitu terlewati scroll. */
export function StickyBar({ children }: { children: React.ReactNode }) {
  const [stuck, setStuck] = useState(false);
  const slot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setStuck((slot.current?.getBoundingClientRect().top ?? 0) < 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
  }, []);

  return (
    <div ref={slot} className="hidden h-[88px] md:block">
      <div className={stuck ? "fixed inset-x-0 top-0 z-40 bg-brand shadow-[0_4px_16px_rgba(28,28,30,0.12)]" : ""}>{children}</div>
    </div>
  );
}
