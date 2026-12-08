import { useEffect, useRef, useState } from "react";
import { Droplets } from "lucide-react";
import { amenityIcons as icons, moreIcons } from "../ui/amenityIcons.js";
import { Photo } from "../ui/index.jsx";
import { advantage, amenities, foodCommitments, galleryCategories, meals, nearby, water } from "../../data/content.js";


export function AmenityGrid({ items = amenities, cols = "lg:grid-cols-3" }) {
  return (
    <ul className={`mt-10 grid gap-4 sm:grid-cols-2 ${cols}`}>
      {items.map(([key, title, text], i) => {
        const Icon = icons[key];
        return <li key={key} data-reveal="up" style={{ "--d": `${(i % 3) * 110}ms` }}><div className="card lift group flex h-full gap-4 p-5"><span className="icon-box"><Icon aria-hidden="true" /></span>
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

export const NearbyList = () => (
  <ul className="grid gap-4 sm:grid-cols-2">
    {nearby.map(([key, title, text], i) => {
      const Icon = moreIcons[key];
      return (
        <li key={key} data-reveal="up" style={{ "--d": `${i * 110}ms` }}>
          <div className="card lift h-full p-5"><span className="icon-box"><Icon aria-hidden="true" /></span><h3 className="mt-4 text-lg">{title}</h3><p className="mt-1 text-sm opacity-75">{text}</p></div>
        </li>
      );
    })}
  </ul>
);

/** "The YUKINO Advantage" from the client poster. dark = for use on a navy background. */
export function Advantage({ dark = false }) {
  return (
    <div>
      <div data-reveal="up" className="max-w-2xl"><h2 className="text-3xl leading-tight md:text-5xl">{advantage.title}</h2><span aria-hidden="true" className="rule mt-4 block" /><p className={`mt-4 leading-relaxed ${dark ? "text-white/85" : "opacity-80"}`}>{advantage.intro}</p></div>
      <p data-reveal="up" className="mt-8 rounded-2xl bg-orange px-5 py-4 font-medium text-navy md:max-w-3xl">{advantage.strap}</p>
      <ul className="mt-8 grid gap-5 md:grid-cols-3">
        {advantage.items.map(([key, title, text], i) => {
          const Icon = moreIcons[key];
          return (
            <li key={key} data-reveal="up" style={{ "--d": `${i * 120}ms` }}>
              <div className={`lift h-full rounded-2xl p-6 ${dark ? "border border-white/20 bg-white/5" : "card"}`}><span className="icon-box"><Icon aria-hidden="true" /></span><h3 className="mt-4 text-xl">{title}</h3><p className={`mt-2 text-sm ${dark ? "text-white/80" : "opacity-75"}`}>{text}</p></div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** "Our daily food commitment" from the client poster. */
export function FoodCommitments() {
  return (
    <section className="mt-16" aria-labelledby="food-commit">
      <div data-reveal="up" className="max-w-2xl"><h2 id="food-commit" className="text-3xl md:text-4xl">Our daily food commitment</h2><span aria-hidden="true" className="rule mt-3 block" /></div>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {foodCommitments.map(([key, text], i) => {
          const Icon = moreIcons[key];
          return <li key={key} data-reveal="up" style={{ "--d": `${(i % 4) * 90}ms` }} className="card lift flex items-center gap-3 p-4"><span className="icon-box shrink-0"><Icon aria-hidden="true" /></span><span className="text-sm font-medium">{text}</span></li>;
        })}
      </ul>
      <div data-reveal="zoom" className="mt-8 rounded-3xl bg-navy p-6 text-center text-white md:p-10">
        <p className="font-serif text-3xl md:text-4xl">Food you can <span className="gold">trust.</span></p>
        <p className="mx-auto mt-3 max-w-2xl text-white/85">Freshly prepared meals, hygienic food and daily nutrition. Because your comfort and well-being matter to us.</p>
      </div>
    </section>
  );
}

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
      <ul className="mt-8 grid auto-rows-[14rem] grid-cols-2 gap-3 sm:auto-rows-[16rem] md:grid-cols-4 md:auto-rows-[19rem] lg:-mx-10 xl:-mx-16 xl:auto-rows-[21rem]">
        {items.map((item, i) => (
          <li key={item.caption + i} data-reveal="zoom" className={i === 0 && items.length > 1 ? "col-span-2 row-span-2" : items.length === 7 && i > 4 ? "col-span-2 row-span-2" : ""}>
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