import Image from "next/image";
import Link from "next/link";
import { Button, Container } from "./ui";
import { asset, bgImage } from "@/lib";

const columns = [
  { title: "Produk", items: ["Kasir (POS)", "Table QR", "Toko Online", "Antrean", "Laporan"] },
  { title: "Sumber Daya", items: ["Panduan", "Pusat Bantuan", "Blog", "Changelog", "Status Layanan"] },
  { title: "Perusahaan", items: ["Tentang Kami", "Karier", "Hubungi Kami", "Mitra"] },
  { title: "Terhubung", items: ["X.com", "Instagram", "LinkedIn", "Facebook"] },
];

export function Cta() {
  return (
    <section className="bg-white p-3 md:p-6">
      <div className="relative overflow-hidden rounded-3xl bg-ink bg-cover bg-center px-6 py-16 text-center text-white md:px-20 md:py-[100px]" style={bgImage("/pattern-cta.svg")}>
        <h2 className="text-4xl font-semibold md:text-[56px] md:leading-[64px]">
          Mulai rapikan pesanan
          <br />
          toko Anda hari ini.
        </h2>
        <p className="mt-8 text-base text-[#cbd5e1]">Buat toko, masukkan item, dan terima pesanan pertama Anda.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button tone="brand">Coba Demo Sekarang</Button>
          <Button tone="light">Hubungi Kami</Button>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink text-white">
      <Container className="grid gap-12 py-20 sm:grid-cols-2 lg:grid-cols-[440px_repeat(4,1fr)]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Image src={asset("/logo-toqo.svg")} alt="Toqo" width={132} height={40} />
          <p className="mt-7 max-w-[360px] text-[28px] leading-[38px] font-semibold">Semua pesanan, satu toko.</p>
          <Button tone="brand" className="mt-7 w-46">
            Coba Demo Sekarang
          </Button>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <h3 className="text-base font-semibold">{c.title}</h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#9aa0bc]">
              {c.items.map((i) => (
                <li key={i}>
                  <Link href="#" className="hover:text-white">
                    {i}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <div
        aria-hidden
        className="flex h-[20.8vw] max-h-[300px] justify-center whitespace-nowrap font-display text-[25vw] leading-[0.96] font-bold tracking-[-0.02em] text-[#262626] select-none min-[1440px]:text-[360px]"
      >
        Cataloq
      </div>
      <div className="border-t border-[#2e2e31]">
        <Container className="flex flex-wrap justify-between gap-4 py-6 text-sm text-[#9aa0bc]">
          <div className="flex flex-wrap gap-7">
            <Link href="#">Kebijakan Privasi</Link>
            <Link href="#">Syarat Layanan</Link>
            <Link href="#">Persetujuan Cookie</Link>
          </div>
          <p>© 2026 Toqo. Seluruh hak dilindungi.</p>
        </Container>
      </div>
    </footer>
  );
}
