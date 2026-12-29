import type { Metadata } from "next";
import { Fragment } from "react";
import { Cta, Footer } from "@/components/footer";
import { SubHeader } from "@/components/site-header";
import { Button, Check, Container } from "@/components/ui";

export const metadata: Metadata = { title: "Harga" };

const plans = [
  { name: "Gratis", short: "Gratis", tag: "Untuk mulai", note: "Usaha yang baru mulai.", price: "Rp 0", cta: "Mulai Gratis", popular: false },
  { name: "Bisnis", short: "Bisnis", tag: "Paling Populer", note: "Satu outlet yang sudah ramai.", price: "Rp 149.000", cta: "Coba Bisnis", popular: true },
  { name: "Multi Cabang", short: "Multi", tag: "Untuk banyak cabang", note: "Dua lokasi atau lebih.", price: "Rp 349.000", cta: "Hubungi Kami", popular: false },
];

/* Angka = paket termurah yang sudah mendapat fitur: 0 Gratis, 1 Bisnis, 2 Multi Cabang */
const groups: [string, [string, number | string[]][]][] = [
  ["Kasir (POS)", [["Jumlah outlet", ["1 outlet", "1 outlet", "Banyak"]], ["Struk digital", 0], ["Pajak PB1 dan PPN", 0], ["Biaya layanan dan pembulatan", 0], ["Layar dapur (KDS)", 1], ["Denah meja dan antrean", 1]]],
  ["Table QR", [["Pesan dari meja lewat QR", 0], ["Lacak status pesanan", 0]]],
  ["Toko online", [["3 pilihan template", 1], ["Katalog dan koleksi", 1], ["Keranjang dan checkout", 1], ["Lacak pesanan antar", 1]]],
  ["Stok dan laporan", [["Stok dan laporan penjualan", 0], ["Laporan lengkap dan unduh CSV", 1], ["Banyak cabang dan gudang", 2], ["Transfer stok antar cabang", 2], ["Stok opname per lokasi", 2], ["Perbandingan performa outlet", 2]]],
  ["Akun dan bantuan", [["Data dan riwayat pelanggan", 0], ["Akses tim sesuai peran", 1], ["Banyak bisnis dalam satu akun", 2], ["Bantuan prioritas", 2]]],
];

export default function Harga() {
  return (
    <>
      <SubHeader active="/harga" />
      <main className="bg-page py-20 md:py-[100px]">
        <Container>
          <h1 className="text-center text-3xl font-medium md:text-5xl md:leading-[68px]">
            Harga jelas untuk
            <br />
            setiap ukuran usaha.
          </h1>
          {/* di bawah lg: kartu paket ditumpuk, tiap baris fitur jadi grid 3 kolom berlabel nama paket */}
          <div className="relative mt-12 rounded-3xl bg-white p-4 md:p-8">
            <table className="w-full text-left max-lg:block lg:table-fixed">
              {/* desktop: kartu paket ikut menempel di bawah header selagi tabel di-scroll */}
              <thead className="bg-white max-lg:block lg:sticky lg:top-[88px] lg:z-10">
                <tr className="align-bottom max-lg:flex max-lg:flex-col max-lg:gap-4">
                  <th className="w-[35%] py-4 font-normal max-lg:hidden">
                    <span className="block text-2xl font-semibold">Bandingkan paket</span>
                    <span className="mt-2 block text-base text-muted">Lihat fitur yang Anda dapat di tiap paket.</span>
                  </th>
                  {plans.map((p) => (
                    <th key={p.name} className="font-normal lg:px-2.5 lg:py-4">
                      <div
                        className={
                          p.popular ? "rounded-[20px] bg-brand p-1" : "max-lg:rounded-[20px] max-lg:border max-lg:border-line max-lg:bg-page"
                        }
                      >
                        <p
                          className={`py-2.5 text-center text-xs font-semibold lg:text-sm ${p.popular ? "text-white" : "text-muted lg:hidden"}`}
                        >
                          {p.tag}
                        </p>
                        <div
                          className={`rounded-2xl bg-white p-4 ${p.popular ? "" : "border border-line max-lg:-mx-px max-lg:-mb-px max-lg:rounded-[20px]"}`}
                        >
                          <span className="block text-lg font-semibold lg:text-xl">{p.name}</span>
                          <span className="mt-1 block text-sm text-muted">{p.note}</span>
                          <span className="mt-4 flex flex-wrap items-baseline gap-x-1.5 lg:block">
                            <span className="text-[26px] font-bold lg:block lg:text-2xl">{p.price}</span>
                            <span className="text-sm text-muted lg:block">per bulan</span>
                          </span>
                          <Button tone={p.popular ? "brand" : "dark"} className="mt-4 w-full">
                            {p.cta}
                          </Button>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="max-lg:block">
                {groups.map(([group, rows]) => (
                  <Fragment key={group}>
                    <tr className="max-lg:block">
                      <th colSpan={4} scope="colgroup" className="border-b border-line pt-8 pb-4 text-base font-bold max-lg:block lg:pt-10">
                        {group}
                      </th>
                    </tr>
                    {rows.map(([label, value]) => (
                      <tr key={label} className="border-b border-line max-lg:grid max-lg:grid-cols-3 max-lg:gap-x-2 max-lg:gap-y-2 max-lg:py-3">
                        <th scope="row" className="text-sm font-semibold max-lg:col-span-3 lg:py-3.5 lg:font-normal">
                          {label}
                        </th>
                        {plans.map((p, i) => (
                          <td key={p.name} className="text-sm font-semibold max-lg:flex max-lg:items-center max-lg:gap-2 lg:text-center">
                            <span aria-hidden className="text-xs font-normal text-muted lg:hidden">
                              {p.short}
                            </span>
                            {Array.isArray(value) ? value[i] : i >= value ? <Check /> : <span className="text-muted">–</span>}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </main>
      <Cta />
      <Footer />
    </>
  );
}
