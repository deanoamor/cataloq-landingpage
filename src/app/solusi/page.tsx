import type { Metadata } from "next";
import { Cta, Footer } from "@/components/footer";
import { AntarMock, AntreanMock, CabangMock, MejaMock, StokTipisMock } from "@/components/mocks";
import { SubHeader } from "@/components/site-header";
import { Check, Container } from "@/components/ui";

export const metadata: Metadata = { title: "Solusi" };

const solutions = [
  {
    tag: "Resto dan kafe", title: "Pesanan tidak lagi tercecer.", Mock: MejaMock,
    text: "Saat ramai, catatan meja mudah tertukar dan dapur telat tahu. Dengan Cataloq, pesanan dari meja langsung tampil di layar dapur.",
    points: [["Denah meja", "Atur meja sesuai ruangan"], ["Pesan lewat QR", "Pelanggan pilih menu dari meja"], ["Layar dapur", "Pesanan langsung tampil"], ["Daftar tunggu", "Antrean saat meja penuh"], ["Lacak status pesanan", "Bisa dipantau pelanggan"], ["Struk digital", "Bisa dibuka dari ponsel"]],
    fit: "Restoran, kafe, rumah makan, dan kedai dengan layanan meja.",
  },
  {
    tag: "Kedai kopi dan takeaway", title: "Antrean cepat, kasir tetap rapi.", Mock: AntreanMock,
    text: "Menghitung pajak dan biaya layanan satu per satu membuat antrean panjang. Cataloq memasukkannya otomatis ke tagihan.",
    points: [["Terminal kasir", "Bisa pakai beberapa terminal"], ["Pajak PB1 dan PPN", "Masuk otomatis ke tagihan"], ["Biaya layanan", "Bisa diatur sesuai usaha"], ["Pembulatan", "Total tagihan lebih rapi"], ["Struk digital", "Tanpa perlu cetak"], ["Laporan shift", "Rekap kas tiap pergantian"]],
    fit: "Kedai kopi, gerai minuman, toko roti, dan konsep bawa pulang.",
  },
  {
    tag: "Toko dan retail", title: "Stok tiap cabang kelihatan.", Mock: StokTipisMock,
    text: "Jumlah di rak sering berbeda dengan catatan. Cataloq mencatat stok per lokasi, lalu Anda cocokkan lewat stok opname.",
    points: [["Stok per lokasi", "Tercatat di tiap cabang"], ["Transfer antar lokasi", "Pindahkan stok antar cabang"], ["Stok opname", "Cocokkan stok fisik dan data"], ["Penjualan dan laba", "Lihat omzet dan laba kotor"], ["Data pelanggan", "Tersimpan di satu tempat"], ["Ekspor CSV", "Unduh laporan untuk diolah"]],
    fit: "Minimarket, toko kelontong, butik, dan toko perlengkapan.",
  },
  {
    tag: "Usaha pesan antar", title: "Jualan online pakai merek sendiri.", Mock: AntarMock,
    text: "Pesanan lewat chat harus dibalas dan direkap satu per satu. Di toko online Cataloq, pelanggan memilih dan memesan sendiri.",
    points: [["3 pilihan template", "Pilih tampilan toko Anda"], ["Katalog dan koleksi", "Kelompokkan produk pilihan"], ["Keranjang dan checkout", "Pelanggan pesan langsung"], ["Lacak pesanan antar", "Status antar bisa dipantau"], ["Riwayat pesanan", "Lihat pesanan sebelumnya"], ["Total belanja", "Kenali pelanggan setia"]],
    fit: "Dapur rumahan, katering, toko kue, dan penjual produk kemasan.",
  },
  {
    tag: "Usaha banyak cabang", title: "Semua cabang dari satu tempat.", Mock: CabangMock,
    text: "Menunggu rekap dari tiap cabang membuat keputusan terlambat. Cataloq menyimpan stok dan penjualan tiap lokasi di satu tempat.",
    points: [["Stok per lokasi", "Tercatat di tiap cabang"], ["Transfer antar lokasi", "Seimbangkan stok cabang"], ["Penjualan dan laba", "Lihat omzet dan laba kotor"], ["Laporan pajak", "Rekap pajak untuk pembukuan"], ["Laporan shift", "Rekap kas tiap kasir"], ["Data pelanggan", "Tersimpan di satu tempat"]],
    fit: "Pemilik usaha dengan dua lokasi atau lebih.",
  },
];

export default function Solusi() {
  return (
    <>
      <SubHeader active="/solusi" />
      <main className="bg-page py-20 md:py-[100px]">
        <Container>
          <h1 className="text-center text-3xl font-medium md:text-5xl md:leading-[68px]">
            Solusi untuk usaha Anda,
            <br />
            dari meja sampai pintu rumah.
          </h1>
          <div className="mt-12 space-y-6">
            {solutions.map(({ tag, title, text, points, fit, Mock }) => (
              <section key={tag} className="grid gap-2 rounded-3xl bg-white p-2 lg:grid-cols-[1fr_560px]">
                <div className="p-4 md:p-10">
                  <span className="inline-block min-w-60 rounded-full bg-brand-soft px-4 py-2 text-center text-sm font-semibold">{tag}</span>
                  <h2 className="mt-7 text-2xl font-semibold">{title}</h2>
                  <p className="mt-3 text-base text-muted">{text}</p>
                  <ul className="mt-6 grid gap-6 sm:grid-cols-2">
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
                  <p className="mt-8 text-base text-muted">
                    <strong className="mr-2 font-semibold text-ink">Cocok Untuk:</strong>
                    {fit}
                  </p>
                </div>
                <div className="flex min-h-[320px] items-center justify-center rounded-2xl bg-page p-4">
                  <Mock />
                </div>
              </section>
            ))}
          </div>
        </Container>
      </main>
      <Cta />
      <Footer />
    </>
  );
}
