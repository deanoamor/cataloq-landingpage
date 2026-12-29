import type { Metadata } from "next";
import Link from "next/link";
import { Cta, Footer } from "@/components/footer";
import { KasirMock, PelangganMock, StokMock, TableQrMock, TokoMock } from "@/components/mocks";
import { SubHeader } from "@/components/site-header";
import { Check, Container } from "@/components/ui";

export const metadata: Metadata = { title: "Fitur" };

const sections = [
  {
    id: "kasir", title: "Kasir (POS)", text: "Layani pesanan di kasir sampai struk keluar.", Mock: KasirMock,
    points: [["Terminal kasir", "Bisa pakai beberapa terminal"], ["Denah meja", "Atur meja sesuai ruangan"], ["Layar dapur", "Pesanan langsung tampil"], ["Pajak PB1 dan PPN", "Masuk otomatis ke tagihan"], ["Biaya layanan", "Bisa diatur beserta pembulatan"], ["Struk digital", "Bisa dibuka dari ponsel"]],
  },
  {
    id: "table-qr", title: "Table QR", text: "Pelanggan memesan sendiri dari mejanya.", Mock: TableQrMock,
    points: [["QR di tiap meja", "Satu kode untuk satu meja"], ["Pesan dari ponsel", "Pelanggan pilih menu sendiri"], ["Pesanan masuk satu daftar", "Tercatat bersama pesanan lain"], ["Lacak status pesanan", "Bisa dipantau pelanggan"], ["Daftar tunggu", "Antrean saat meja penuh"], ["Struk digital", "Tanpa perlu cetak"]],
  },
  {
    id: "toko-online", title: "Toko Online", text: "Terima pesanan antar dengan merek Anda sendiri.", Mock: TokoMock,
    points: [["3 pilihan template", "Pilih tampilan toko Anda"], ["Katalog dan koleksi", "Kelompokkan produk pilihan"], ["Keranjang dan checkout", "Pelanggan pesan langsung"], ["Lacak pesanan antar", "Status antar bisa dipantau"]],
  },
  {
    id: "stok", title: "Stok dan Laporan", text: "Pantau stok dan penjualan tiap lokasi.", Mock: StokMock,
    points: [["Stok per lokasi", "Tercatat di tiap cabang"], ["Transfer antar lokasi", "Pindahkan stok antar cabang"], ["Stok opname", "Cocokkan stok fisik dan data"], ["Penjualan dan laba", "Lihat omzet dan laba kotor"], ["Laporan pajak dan shift", "Rekap pajak dan kas"], ["Ekspor CSV", "Unduh laporan untuk diolah"]],
  },
  {
    id: "pelanggan", title: "Pelanggan", text: "Kenali siapa yang sering belanja.", Mock: PelangganMock,
    points: [["Data pelanggan", "Tersimpan di satu tempat"], ["Riwayat pesanan", "Lihat pesanan sebelumnya"], ["Total belanja", "Kenali pelanggan setia"]],
  },
];

export default function Fitur() {
  return (
    <>
      <SubHeader active="/fitur" />
      <main className="bg-page py-20 md:py-[100px]">
        <Container>
          <h1 className="text-center text-3xl font-medium md:text-5xl md:leading-[68px]">
            Lebih sedikit repot.
            <br />
            Lebih banyak melayani.
          </h1>
          <div className="mt-12 flex flex-col gap-12 lg:flex-row">
            <nav className="flex flex-wrap gap-2 self-start lg:sticky lg:top-6 lg:w-64 lg:flex-col">
              {sections.map((s) => (
                <Link key={s.id} href={`#${s.id}`} className="rounded-full bg-white px-5 py-4 text-base font-semibold hover:bg-ink hover:text-white">
                  {s.title}
                </Link>
              ))}
            </nav>
            <div className="min-w-0 flex-1 space-y-4">
              {sections.map(({ id, title, text, points, Mock }) => (
                <section key={id} id={id} className="scroll-mt-6 rounded-3xl bg-white p-2">
                  <div className="p-4 md:p-8">
                    <h2 className="text-[32px] font-semibold">{title}</h2>
                    <p className="mt-2 text-base text-muted">{text}</p>
                    <ul className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                      {points.map(([t, d]) => (
                        <li key={t} className="flex gap-3">
                          <Check />
                          <span>
                            <span className="block text-base font-semibold">{t}</span>
                            <span className="block text-sm text-muted">{d}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex min-h-[360px] items-center justify-center rounded-2xl bg-page p-4">
                    <Mock />
                  </div>
                </section>
              ))}
            </div>
          </div>
        </Container>
      </main>
      <Cta />
      <Footer />
    </>
  );
}
