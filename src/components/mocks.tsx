import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Alert02Icon,
  Coffee02Icon,
  CroissantIcon,
  PlusSignIcon,
  ShoppingBag01Icon,
  TShirtIcon,
  TruckDeliveryIcon,
} from "@hugeicons/core-free-icons";
import { asset } from "@/lib";

const panel = "w-full max-w-[400px] rounded-2xl bg-white p-3 sm:p-4 text-left shadow-[0_8px_24px_rgba(28,28,30,0.08)]";
const pill = "rounded-xl bg-brand-soft px-3 py-1 text-xs font-semibold";
const primary = "mt-3 flex h-10 items-center justify-center rounded-xl bg-brand text-sm font-bold text-white";

function Head({ title, badge }: { title: string; badge?: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm font-bold">{title}</span>
      {badge && <span className={pill}>{badge}</span>}
    </div>
  );
}

export function KasirMock() {
  const rows = [
    { icon: Coffee02Icon, name: "Kopi Susu Aren", qty: "2 x Rp 20.000", total: "Rp 40.000" },
    { icon: CroissantIcon, name: "Croissant Butter", qty: "1 x Rp 35.000", total: "Rp 35.000" },
  ];
  return (
    <div className={panel}>
      <Head title="Pesanan #A1-014" badge="Dine In" />
      {rows.map((r) => (
        <div key={r.name} className="mt-3 flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-tile">
            <HugeiconsIcon icon={r.icon} size={20} />
          </span>
          <span className="flex-1">
            <span className="block text-sm font-semibold">{r.name}</span>
            <span className="block text-xs text-muted">{r.qty}</span>
          </span>
          <span className="whitespace-nowrap text-sm font-bold">{r.total}</span>
        </div>
      ))}
      <div className="mt-3 flex justify-between border-t border-line pt-3">
        <span className="text-xs text-muted">Total</span>
        <span className="text-sm font-bold">Rp 75.000</span>
      </div>
      <div className={primary}>Bayar dengan QRIS</div>
    </div>
  );
}

export function TableQrMock() {
  const menu = [
    ["Kopi Susu Aren", "Rp 32.000"],
    ["Matcha Latte", "Rp 38.000"],
    ["Croissant Butter", "Rp 35.000"],
  ];
  return (
    <div className={panel}>
      <Head title="Meja 04" badge="Pindai untuk pesan" />
      <div className="mt-3 flex items-center gap-4">
        <span className="hidden h-[142px] w-[134px] shrink-0 place-items-center rounded-xl border border-line sm:grid">
          <Image src={asset("/qr.svg")} alt="Kode QR meja" width={102} height={102} />
        </span>
        <ul className="flex-1 space-y-1">
          {menu.map(([name, price]) => (
            <li key={name} className="flex h-12 items-center justify-between rounded-xl bg-tile pr-2 pl-3">
              <span>
                <span className="block text-sm font-semibold">{name}</span>
                <span className="block text-xs text-muted">{price}</span>
              </span>
              <span className="grid size-6 place-items-center rounded-lg bg-brand text-white">
                <HugeiconsIcon icon={PlusSignIcon} size={14} />
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className={primary}>Kirim pesanan ke dapur</div>
    </div>
  );
}

export function TokoMock() {
  const goods = [
    { icon: Coffee02Icon, name: "Kopi Susu Aren", price: "Rp 34.000" },
    { icon: CroissantIcon, name: "Croissant", price: "Rp 36.000" },
    { icon: TShirtIcon, name: "Kaos Organik", price: "Rp 229.000" },
  ];
  return (
    <div className={panel}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold">Toko Anda</span>
        <span className="flex items-center gap-2 rounded-xl bg-ink px-3 py-1 text-xs font-semibold text-white">
          <HugeiconsIcon icon={ShoppingBag01Icon} size={14} /> 2
        </span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
        {goods.map((g) => (
          <div key={g.name}>
            <span className="grid h-26 place-items-center rounded-xl bg-tile">
              <HugeiconsIcon icon={g.icon} size={32} />
            </span>
            <span className="mt-2 block text-xs">{g.name}</span>
            <span className="block whitespace-nowrap text-[13px] font-bold sm:text-sm">{g.price}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-xl bg-brand-soft px-3 py-2 text-xs font-semibold">
        <HugeiconsIcon icon={TruckDeliveryIcon} size={18} /> Diantar hari ini, ongkir Rp 15.000
      </div>
    </div>
  );
}

export function StokMock() {
  const bars = [32, 48, 40, 80, 56, 48, 64];
  return (
    <div className={panel}>
      <div className="flex items-center justify-between">
        <span>
          <span className="block text-xs text-muted">Penjualan hari ini</span>
          <span className="block whitespace-nowrap text-xl font-bold">Rp 4.860.000</span>
        </span>
        <span className={pill}>Semua cabang</span>
      </div>
      <div className="mt-3 flex h-20 items-end gap-3.5" aria-hidden>
        {bars.map((h, i) => (
          <span key={i} className={`flex-1 rounded-lg ${h === 80 ? "bg-brand" : "bg-tile"}`} style={{ height: h }} />
        ))}
      </div>
      <div className="mt-3 flex items-center gap-3 border-t border-line pt-3">
        <span className="grid size-10 place-items-center rounded-xl bg-tile">
          <HugeiconsIcon icon={Alert02Icon} size={18} />
        </span>
        <span className="flex-1">
          <span className="block text-sm font-semibold">Croissant Butter</span>
          <span className="block text-xs text-muted">Stok hampir habis</span>
        </span>
        <span className="rounded-xl bg-brand px-3 py-1 text-xs font-semibold text-white">Sisa 4</span>
      </div>
    </div>
  );
}

export function PelangganMock() {
  const people = [
    ["Rina Putri", "Rp 1.240.000"],
    ["Budi Santoso", "Rp 860.000"],
    ["Sari Dewi", "Rp 540.000"],
  ];
  return (
    <div className={panel}>
      <Head title="Pelanggan" />
      <ul className="mt-2 space-y-2">
        {people.map(([n, v], i) => (
          <li key={n} className={`flex justify-between rounded-xl px-3 py-3 text-sm ${i === 2 ? "bg-brand-soft" : "bg-tile"}`}>
            <span className="font-semibold">{n}</span>
            <span>{v}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Kartu gelap di bawah daftar, dipakai di Beranda dan Solusi */
function Status({ small, big, tag }: { small: string; big: string; tag?: string }) {
  return (
    <div className="mt-2 flex items-center justify-between rounded-xl bg-ink p-4 text-white">
      <span>
        <span className="block text-xs text-[#cbd5e1]">{small}</span>
        <span className="block text-base font-semibold">{big}</span>
      </span>
      {tag && <span className="rounded-xl bg-brand px-7 py-1 text-xs font-semibold">{tag}</span>}
    </div>
  );
}

function ListCard({ title, badge, rows, highlight }: { title: string; badge?: string; rows: string[][]; highlight?: number }) {
  return (
    <div className="rounded-xl bg-white p-4">
      <Head title={title} badge={badge} />
      <ul className="mt-3 space-y-3">
        {rows.map(([a, b], i) => (
          <li key={a} className={`flex justify-between gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold ${i === highlight ? "bg-brand-soft" : "bg-tile"}`}>
            <span>{a}</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const stack = "w-full max-w-[334px] text-left";

export function MejaMock() {
  return (
    <div className={stack}>
      <div className="rounded-xl bg-white p-4">
        <Head title="Denah meja" badge="3 terisi" />
        <div className="mt-3 grid grid-cols-4 gap-2">
          {["M1", "M2", "M3", "M4"].map((m) => (
            <span key={m} className={`grid h-12 place-items-center rounded-lg text-sm font-semibold ${m === "M2" ? "bg-tile" : "bg-brand text-white"}`}>
              {m}
            </span>
          ))}
        </div>
      </div>
      <Status small="Layar dapur · Meja 3" big="2 Kopi Susu Aren" tag="Baru" />
    </div>
  );
}

export function AntreanMock() {
  return (
    <div className={stack}>
      <ListCard
        title="Pesanan #A1-014"
        rows={[["2 Kopi Susu Aren", "Rp 40.000"], ["1 Croissant Butter", "Rp 35.000"], ["Total", "Rp 75.000"]]}
        highlight={2}
      />
      <Status small="Kasir 1" big="Siap dibayar" />
    </div>
  );
}

export function StokTipisMock() {
  return (
    <div className={stack}>
      <ListCard title="Stok menipis" badge="2 item" rows={[["Beras 5 kg", "Sisa 3"], ["Minyak goreng 1 L", "Sisa 5"]]} />
      <Status small="Penjualan hari ini" big="Rp 4.860.000" tag="Kasir 1" />
    </div>
  );
}

export function AntarMock() {
  return (
    <div className={stack}>
      <ListCard title="Pesanan antar" badge="Baru" rows={[["Croissant Butter × 4", "Rp 140.000"], ["Kopi Susu Literan", "Rp 85.000"]]} />
      <Status small="Status antar" big="Sedang diantar" tag="Lacak" />
    </div>
  );
}

export function CabangMock() {
  return (
    <div className={stack}>
      <ListCard
        title="Penjualan per cabang"
        rows={[["Cabang Pusat", "Rp 4.860.000"], ["Cabang Timur", "Rp 3.120.000"], ["Cabang Barat", "Rp 1.940.000"]]}
      />
      <Status small="Transfer stok · Pusat ke Barat" big="20 Kopi Arabika" />
    </div>
  );
}
