import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChartHistogramIcon, LeftToRightListBulletIcon, Store01Icon, UserMultipleIcon } from "@hugeicons/core-free-icons";
import { Cta, Footer } from "@/components/footer";
import { AntarMock, KasirMock, MejaMock, StokMock, StokTipisMock, TableQrMock, TokoMock } from "@/components/mocks";
import { Pricing } from "@/components/pricing";
import { SiteHeader } from "@/components/site-header";
import { Button, Check, Container, MoreLink } from "@/components/ui";
import { asset, bgImage } from "@/lib";

const features = [
  { title: "Kasir (POS)", text: "Pesanan, pembayaran, pajak, dan struk selesai dalam satu layar.", Mock: KasirMock },
  { title: "Table QR", text: "Pelanggan memindai QR lalu memesan sendiri dari mejanya.", Mock: TableQrMock },
  { title: "Toko Online", text: "Terima pesanan antar lewat toko online dengan merek Anda sendiri.", Mock: TokoMock },
  { title: "Stok dan Laporan", text: "Pantau omzet, laba kotor, dan stok dari semua cabang.", Mock: StokMock },
];

const reasons = [
  { icon: LeftToRightListBulletIcon, title: "Tanpa rekap ulang", text: "Penjualan kasir, meja, dan online langsung jadi satu." },
  { icon: Store01Icon, title: "Untuk F&B dan retail", text: "Layar dapur untuk kafe, varian produk untuk toko." },
  { icon: UserMultipleIcon, title: "Akses sesuai peran", text: "Pemilik, manajer, dan kasir punya akses masing-masing." },
  { icon: ChartHistogramIcon, title: "Semua cabang terlihat", text: "Omzet dan stok tiap cabang, cukup dari satu login." },
];

const heroStats = [
  ["3 kanal", "kasir, meja, toko online"],
  ["1 daftar", "untuk semua pesanan"],
];

const stats = [
  ["3×", "lebih cepat melayani di kasir"],
  ["30%", "pesanan tambahan dari toko online"],
  ["12 jam", "waktu rekap dihemat per minggu"],
];

const segments = [
  { title: "Resto dan kafe", text: "Atur meja, pesanan, dan dapur dalam satu alur.", Mock: MejaMock, points: ["Denah meja dan layar dapur", "Pesan dari meja lewat QR", "Daftar tunggu saat penuh"] },
  { title: "Toko dan retail", text: "Jual di kasir dan pantau stok tiap cabang.", Mock: StokTipisMock, points: ["Stok per lokasi dan transfer", "Stok opname", "Laporan penjualan dan laba"] },
  { title: "Usaha pesan antar", text: "Terima pesanan online dengan merek sendiri.", Mock: AntarMock, points: ["Toko online dengan 3 template", "Keranjang dan checkout", "Lacak status pesanan antar"] },
];

/* Hanya jawaban pertama yang ada di desain; sisanya disusun dari isi halaman. */
const faqs = [
  ["Apa itu Cataloq?", "Cataloq adalah aplikasi kasir, Table QR, dan toko online. Semua pesanan masuk ke satu daftar, lengkap dengan stok dan laporan penjualan."],
  ["Bisakah mengelola lebih dari satu outlet?", "Bisa. Paket Multi Cabang mendukung banyak cabang dan gudang, transfer stok, serta perbandingan performa outlet."],
  ["Bagaimana Table QR bekerja?", "Pelanggan memindai QR di meja lalu memesan sendiri dari ponselnya."],
  ["Apakah bisa jualan online?", "Bisa. Tersedia toko online dengan 3 template, keranjang, checkout, dan pelacakan pesanan antar."],
  ["Siapa saja yang bisa mengakses data?", "Pemilik, manajer, dan kasir punya akses sesuai perannya masing-masing."],
  ["Apakah ada akun demo untuk mencoba?", "Ada. Pilih Coba Demo Sekarang untuk mencobanya."],
];

export default function Home() {
  return (
    <>
      <div className="relative overflow-hidden bg-brand bg-[length:max(100%,1440px)_auto] bg-top" style={bgImage("/pattern-hero.svg")}>
        <SiteHeader active="/" />
        <div className="mx-auto max-w-[1440px] px-4 pb-10 md:px-10 md:pt-5">
          <div className="relative overflow-hidden rounded-[20px] bg-white p-6 md:p-10 lg:h-[801px]">
            <div className="flex h-full flex-col lg:w-[568px]">
              <h1 className="text-[40px] leading-tight font-semibold md:text-[64px] md:leading-[84px] md:tracking-[-0.02em]">
                Jualan boleh ramai, <br className="hidden lg:block" />
                pesanan tetap rapi <br className="hidden lg:block" />
                dalam satu layar.
              </h1>
              <div className="mt-6 flex flex-wrap gap-2">
                <Button tone="brand">Coba Demo Sekarang</Button>
                <Button>Hubungi Kami</Button>
              </div>
              <dl className="mt-10 flex gap-8 md:gap-20 lg:mt-auto">
                {heroStats.map(([v, l]) => (
                  <div key={v} className="flex-1 md:flex-none">
                    <dt className="text-4xl font-medium md:text-5xl">{v}</dt>
                    <dd className="mt-3 text-sm md:text-base">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Image
              src={asset("/dashboard.png")}
              alt="Dashboard penjualan Cataloq"
              width={822}
              height={1046}
              priority
              className="h-auto w-full shadow-[0_8px_32px_rgba(28,28,30,0.08)] max-md:-mr-6 max-md:-mb-6 max-md:mt-8 max-md:h-[320px] max-md:w-[calc(100%+24px)] max-md:max-w-none max-md:rounded-tl-xl max-md:object-cover max-md:object-left-top md:mt-8 lg:absolute lg:top-10 lg:left-[665px] lg:mt-0 lg:w-[822px] lg:max-w-none"
            />
          </div>
        </div>
      </div>

      <section className="bg-page py-20 md:py-[100px]">
        <Container>
          <h2 className="text-3xl font-medium md:text-5xl md:leading-[68px]">
            Lebih sedikit repot.
            <br />
            Lebih banyak melayani.
          </h2>
          <div className="mt-12 grid gap-[18px] lg:grid-cols-2">
            {features.map(({ title, text, Mock }) => (
              <article key={title} className="rounded-3xl border border-line bg-white p-2 md:p-4">
                <div className="flex min-h-[310px] items-center justify-center rounded-2xl bg-page p-2 md:p-4">
                  <Mock />
                </div>
                <div className="px-3 pt-6 pb-4">
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-base text-muted">{text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-12 text-center">
            <MoreLink href="/fitur">Lihat semua fitur</MoreLink>
          </div>
        </Container>
      </section>

      <section className="bg-ink py-20 md:py-[100px]">
        <Container>
          <h2 className="text-3xl font-semibold text-white md:text-5xl">Kenapa pilih Cataloq?</h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r) => (
              <article key={r.title} className="rounded-3xl bg-white p-6">
                <span className="grid size-14 place-items-center rounded-2xl bg-brand text-white">
                  <HugeiconsIcon icon={r.icon} size={24} />
                </span>
                <h3 className="mt-16 text-xl font-semibold">{r.title}</h3>
                <p className="mt-2 text-base text-muted">{r.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand py-20 text-white">
        <Container>
          {stats.map(([v, l]) => (
            <div key={v} className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 py-10 first:pt-0 last:border-0 last:pb-0">
              <span className="text-7xl font-extrabold md:text-[128px] md:leading-none">{v}</span>
              <span className="text-xl font-semibold md:text-2xl">{l}</span>
            </div>
          ))}
        </Container>
      </section>

      <section className="bg-white py-20 md:py-[100px]">
        <Container>
          <h2 className="text-3xl font-medium md:text-5xl md:leading-[68px]">
            Cocok untuk usaha Anda,
            <br />
            apa pun cara jualnya.
          </h2>
          <div className="mt-12 grid gap-[17px] lg:grid-cols-3">
            {segments.map(({ title, text, Mock, points }) => (
              <article key={title} className="rounded-3xl border border-line p-2">
                <div className="flex h-[296px] items-center justify-center rounded-2xl bg-page p-4">
                  <Mock />
                </div>
                <div className="px-6 py-6">
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-base text-muted">{text}</p>
                  <ul className="mt-4 space-y-3.5 text-sm">
                    {points.map((p) => (
                      <li key={p} className="flex items-center gap-3">
                        <Check />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-12 text-center">
            <MoreLink href="/solusi">Lihat semua</MoreLink>
          </div>
        </Container>
      </section>

      <Pricing />

      <section className="bg-white py-20 md:py-[100px]">
        <Container>
          <div className="flex flex-wrap justify-between gap-8">
            <h2 className="text-3xl font-medium md:text-5xl md:leading-[68px]">
              Ada pertanyaan,
              <br />
              <span className="text-[#9b9ba1]">kami jawab.</span>
            </h2>
            <div className="max-w-80">
              <p className="text-base text-muted">Jawaban singkat untuk yang sering ditanyakan. Masih ragu? Hubungi tim kami.</p>
              <Button className="mt-4">Hubungi Kami</Button>
            </div>
          </div>
          <div className="mt-14 space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} name="faq" className="group rounded-2xl border border-line bg-page px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-7 text-base font-semibold [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden className="text-2xl leading-none font-normal group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-6 text-base text-muted">{a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <Cta />
      <Footer />
    </>
  );
}
