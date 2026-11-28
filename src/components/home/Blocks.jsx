import { useEffect, useRef, useState } from "react";
import { BedDouble, AirVent, Wifi, Cctv, WashingMachine, Sparkles, Zap, SquareParking, Droplets } from "lucide-react";
import { Photo } from "../ui/index.jsx";
import { amenities, galleryCategories, meals, nearby, water } from "../../data/content.js";

const icons = { bed: BedDouble, ac: AirVent, wifi: Wifi, cctv: Cctv, washer: WashingMachine, clean: Sparkles, power: Zap, parking: SquareParking, water: Droplets };

export function AmenityGrid() {
  return (
    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {amenities.map(([key, title, text]) => {
        const Icon = icons[key];
        return <li key={key} data-reveal="up" style={{ "--d": `${(amenities.findIndex((a) => a[0] === key) % 3) * 110}ms` }}><div className="card lift group flex h-full gap-4 p-5"><span className="icon-box"><Icon aria-hidden="true" /></span>
          <div><h3 className="text-lg">{title}</h3><p className="mt-1 text-sm opacity-75">{text}</p></div></div></li>;
      })}
    </ul>
  );
}

export function MealList() {
  return (
    <>
      <ul className="mt-8 divide-y divide-navy/10 border-y border-navy/10">
        {meals.map((m, i) => (
          <li key={m.name} data-reveal="left" style={{ "--d": `${i * 120}ms` }} className="flex items-center gap-4 py-4">
            <Photo compact name={m.name.toLowerCase()} label={`${m.name} meal`} className="size-20 shrink-0 rounded-xl sm:size-24" />
            <div className="min-w-0 flex-1"><h3 className="text-xl">{m.name}</h3><p className="text-sm opacity-75">{m.note}</p><p className="mt-1 text-sm font-medium">{m.timing ?? "Timing to be confirmed"}</p></div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm">Whether meals are included in rent or charged separately will be confirmed. Ask us before booking.</p>
    </>
  );
}

export const WaterPoints = () => <ul className="mt-8 space-y-3">{water.map((w) => <li key={w} className="flex items-center gap-3"><Droplets size={18} aria-hidden="true" className="text-orange" />{w}</li>)}</ul>;

export const NearbyList = () => <ul className="divide-y divide-navy/10 border-y border-navy/10">{nearby.map((n) => <li key={n} className="py-3">{n}</li>)}</ul>;

const galleryName = (item) => `gallery-${item.category.toLowerCase().replace(/ /g, "-")}`;

export function GalleryGrid({ limit, filter = "All", images = [] }) {
  const items = (images.length ? images : galleryCategories.map((c) => ({ category: c, src: null, caption: c })))
    .filter((i) => filter === "All" || i.category === filter).slice(0, limit);
  const [open, setOpen] = useState(null);
  const dialog = useRef(null);
  useEffect(() => { if (open !== null) dialog.current?.showModal(); }, [open !== null]);
  const step = (d) => setOpen((i) => (i + d + items.length) % items.length);
  return (
    <>
      <ul className="mt-8 grid auto-rows-[11rem] grid-cols-2 gap-3 md:grid-cols-4">
        {items.map((item, i) => (
          <li key={item.caption + i} data-reveal="zoom" className={i === 0 && items.length > 1 ? "col-span-2 row-span-2" : items.length === 7 && i > 4 ? "col-span-2" : ""}>
            <button className="size-full overflow-hidden rounded-xl" onClick={() => setOpen(i)} aria-label={`Open ${item.caption}`}>
              <Photo src={item.src} name={galleryName(item)} label={item.caption} className="size-full transition duration-500 hover:scale-105" />
            </button>
          </li>
        ))}
      </ul>
      {open !== null && items[open] && (
        <dialog ref={dialog} onClose={() => setOpen(null)} aria-label="Photo viewer"
          onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
          className="m-auto w-[min(92vw,56rem)] rounded-2xl bg-navy p-3 text-white backdrop:bg-black/80">
          <Photo src={items[open].src} name={galleryName(items[open])} label={items[open].caption} className="aspect-[4/3] w-full rounded-xl" />
          <div className="mt-3 flex justify-between gap-2">
            <button className="btn btn-line" onClick={() => step(-1)}>Previous</button>
            <button className="btn btn-primary" onClick={() => dialog.current.close()}>Close</button>
            <button className="btn btn-line" onClick={() => step(1)}>Next</button>
          </div>
        </dialog>
      )}
    </>
  );
}