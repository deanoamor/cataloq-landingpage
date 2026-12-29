"use client";

import { useState } from "react";
import { Button, Check, Container } from "./ui";

/* Harga tahunan = bulanan dikurangi 20% (dihitung; angkanya tidak ada di desain). */
const plans = [
  {
    name: "Gratis",
    monthly: "Rp 0",
    yearly: "Rp 0",
    cta: "Mulai Gratis",
    note: "Untuk usaha yang baru mulai.",
    on: ["Kasir (POS) 1 outlet", "Table QR", "Stok dan laporan penjualan"],
    off: ["Toko online", "Layar dapur dan antrean", "Transfer stok antar cabang"],
  },
  {
    name: "Bisnis",
    popular: true,
    monthly: "Rp 149.000",
    yearly: "Rp 119.200",
    cta: "Coba Bisnis",
    note: "Semua di paket Gratis, ditambah:",
    on: ["Toko online dengan 3 template", "Layar dapur (KDS)", "Denah meja dan antrean", "Laporan lengkap dan unduh CSV", "Akses tim sesuai peran"],
    off: ["Transfer stok antar cabang"],
  },
  {
    name: "Multi Cabang",
    monthly: "Rp 349.000",
    yearly: "Rp 279.200",
    cta: "Hubungi Kami",
    note: "Semua di paket Bisnis, ditambah:",
    on: ["Banyak cabang dan gudang", "Transfer stok antar cabang", "Stock opname per lokasi", "Perbandingan performa outlet", "Banyak bisnis dalam satu akun", "Bantuan prioritas"],
    off: [],
  },
];

export function Pricing() {
  const [yearly, setYearly] = useState(false);
  return (
    <section className="bg-line py-20 md:py-[120px]">
      <Container>
        <h2 className="text-center text-3xl font-medium md:text-5xl">Harga jelas untuk setiap ukuran usaha</h2>
        <div className="mx-auto mt-6 flex w-fit rounded-full bg-white p-1">
          {[false, true].map((v) => (
            <button
              key={String(v)}
              type="button"
              aria-pressed={yearly === v}
              onClick={() => setYearly(v)}
              className={`h-10 cursor-pointer rounded-full px-7 text-sm font-semibold ${yearly === v ? "bg-ink text-white" : ""}`}
            >
              {v ? "Tahunan, hemat 20%" : "Bulanan"}
            </button>
          ))}
        </div>
        <div className="mt-12 grid items-end gap-4 lg:grid-cols-3">
          {plans.map((p) => {
            const card = (
              <div className="rounded-3xl bg-white">
                <div className="border-b border-line p-6">
                  <h3 className="text-xl font-semibold">{p.name}</h3>
                  <p className="mt-8 flex flex-wrap items-baseline gap-2.5">
                    <span className="text-5xl font-bold">{yearly ? p.yearly : p.monthly}</span>
                    <span className="text-sm text-muted">/bulan</span>
                  </p>
                  <Button tone={p.popular ? "brand" : "dark"} className="mt-7 w-full">
                    {p.cta}
                  </Button>
                </div>
                <div className="p-6">
                  <h4 className="font-semibold">Fitur</h4>
                  <p className="mt-4 text-sm text-muted">{p.note}</p>
                  <ul className="mt-4 space-y-[18px] text-sm">
                    {p.on.map((f) => (
                      <li key={f} className="flex items-center gap-3">
                        <Check tone="dark" />
                        {f}
                      </li>
                    ))}
                    {p.off.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-muted">
                        <Check off />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
            return p.popular ? (
              <div key={p.name} className="rounded-[28px] bg-brand p-1">
                <p className="py-4 text-center text-xl font-semibold text-white">Paling Populer</p>
                {card}
              </div>
            ) : (
              <div key={p.name}>{card}</div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
