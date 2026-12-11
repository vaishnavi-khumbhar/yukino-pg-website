import { useEffect, useMemo, useRef, useState } from "react";
import { X, Info, MessageCircle, Home, BedDouble, Move3d, Sparkles, Trees, Check, LayoutGrid } from "lucide-react";
import { BASE } from "../../config/site.js";
import { tourAmenities, tourFlatPhotos, tourInfo, tourOutside, tourPlans } from "../../data/content.js";
import { whatsappLink } from "../../utils/whatsapp.js";

const CDN = "https://cdnjs.cloudflare.com/ajax/libs/pannellum/2.5.6/";
let loader;
function loadPannellum() {
  if (window.pannellum) return Promise.resolve();
  loader ??= new Promise((ok, fail) => {
    const css = document.createElement("link"); css.rel = "stylesheet"; css.href = CDN + "pannellum.css"; document.head.appendChild(css);
    const js = document.createElement("script"); js.src = CDN + "pannellum.js"; js.onload = ok; js.onerror = () => { loader = null; fail(new Error("viewer")); }; document.head.appendChild(js);
  });
  return loader;
}
const EXT = ["jpg", "jpeg", "png", "webp"];
const exists = (url) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(true); i.onerror = () => ok(false); i.src = url; });
// Finds images/360/<path>.<jpg|jpeg|png|webp> and returns its URL, or null.
async function locate(path) { for (const e of EXT) { const u = `${BASE}images/360/${path}.${e}`; if (await exists(u)) return u; } return null; }
// Flat (normal) photos are shown as a partial panorama so they are not stretched. Set tourFlatPhotos = false in content.js once real 360° photos are used.
const flatOpts = () => (tourFlatPhotos ? { haov: 110, vaov: 55, vOffset: 0, minYaw: -55, maxYaw: 55, minPitch: -27, maxPitch: 27 } : {});
// Floor plan picture: public/images/plan-<slug>.<ext> (not a 360° photo, so it is shown flat).
async function locatePlan(slug) { for (const e of EXT) { const u = `${BASE}images/plan-${slug}.${e}`; if (await exists(u)) return u; } return null; }
// The tour covers the shared flats only; Single Person has no tab here.
const plans = tourPlans.filter((p) => p.slug !== "single-person");
const spread = (n, i, w = 70) => (n <= 1 ? 0 : -w + (i * 2 * w) / (n - 1));

export default function VirtualTour({ initialSlug, modal = false }) {
  const [plan, setPlan] = useState(plans.find((p) => p.slug === initialSlug) ?? plans[0]);
  const [scene, setScene] = useState("living");
  const [info, setInfo] = useState(false);
  const [panel, setPanel] = useState(null); // null | rooms | amenities
  const [hasOutside, setHasOutside] = useState(false);
  const [state, setState] = useState("loading"); // loading | ready | missing | error
  const [planUrl, setPlanUrl] = useState(null);
  const [flatSet, setFlatSet] = useState({ imgs: {}, have: [] }); // flat (non-360) photos, shown as normal pictures
  const [showPlan, setShowPlan] = useState(false);
  const box = useRef(null);
  const viewer = useRef(null);

  const rooms = useMemo(() => Array.from({ length: plan.rooms }, (_, i) => `room-${i + 1}`), [plan]);
  const names = { living: "Living room", outside: "Outside view", ...Object.fromEntries(rooms.map((r, i) => [r, `Room ${i + 1}`])) };

  useEffect(() => {
    let gone = false;
    setPlanUrl(null); setShowPlan(false);
    locatePlan(plan.slug).then((u) => { if (!gone) { setPlanUrl(u); if (u) setShowPlan(true); } }); // the floor plan opens first; closing it shows the 360° photos
    return () => { gone = true; };
  }, [plan]);

  useEffect(() => {
    let dead = false;
    setState("loading"); setScene("living"); setInfo(false); setPanel(null);
    (async () => {
      const living = await locate(`${plan.slug}/living`);
      if (!living) { if (!dead) setState("missing"); return; }
      try { if (!tourFlatPhotos) await loadPannellum(); } catch { if (!dead) setState("error"); return; }
      if (dead || !box.current) return;
      const urls = await Promise.all(rooms.map((r) => locate(`${plan.slug}/${r}`)));
      const have = rooms.filter((_, i) => urls[i]);
      const out = await locate("outside");
      setHasOutside(!!out);
      if (tourFlatPhotos) {
        // Normal photos: shown as plain pictures (no curved panorama).
        const imgs = { living }; have.forEach((r) => { imgs[r] = urls[rooms.indexOf(r)]; }); if (out) imgs.outside = out;
        setFlatSet({ imgs, have }); setState("ready"); return;
      }
      const flat = flatOpts();
      const back = { yaw: tourFlatPhotos ? 0 : 180, pitch: tourFlatPhotos ? -22 : -2 };
      const scenes = {
        living: { type: "equirectangular", panorama: living, ...flat, hotSpots: have.map((r, i) => ({ type: "scene", sceneId: r, text: names[r] + " >", pitch: tourFlatPhotos ? -5 : -2, yaw: tourFlatPhotos ? spread(have.length, i, 35) : -60 + i * 60 })) },
        ...Object.fromEntries(have.map((r) => [r, { type: "equirectangular", panorama: urls[rooms.indexOf(r)], ...flat, hotSpots: [{ type: "scene", sceneId: "living", text: "< Living room", ...back }] }])),
        ...(out ? { outside: { type: "equirectangular", panorama: out, ...flat, hotSpots: [
          ...tourOutside.map((o, i) => ({ type: "info", text: o.km ? `${o.name} - ${o.km} Km` : o.name, pitch: 4 + (i % 2) * 6, yaw: tourFlatPhotos ? spread(tourOutside.length, i, 48) : -150 + i * (300 / Math.max(tourOutside.length - 1, 1)) })),
          { type: "scene", sceneId: "living", text: "< Back inside", ...back },
        ] } } : {}),
      };
      viewer.current?.destroy();
      viewer.current = window.pannellum.viewer(box.current, { default: { firstScene: "living", sceneFadeDuration: 800, autoLoad: true, showControls: true, hfov: tourFlatPhotos ? 90 : 100 }, scenes });
      viewer.current.on("scenechange", (id) => setScene(id));
      setState("ready");
    })();
    return () => { dead = true; viewer.current?.destroy(); viewer.current = null; };
  }, [plan]); // eslint-disable-line react-hooks/exhaustive-deps

  const go = (id) => { setShowPlan(false); viewer.current?.loadScene(id); setScene(id); setInfo(false); setPanel(null); };
  const data = scene === "living" ? tourInfo.living : tourInfo.room;
  const toggle = (k) => { setInfo(false); setPanel((p) => (p === k ? null : k)); };
  const pill = (on) => `inline-flex items-center gap-1 rounded-lg px-5 py-2 text-sm font-semibold shadow ${on ? "bg-orange text-navy" : "bg-white text-navy"}`;
  const wa = whatsappLink();

  return (
    <section className={modal ? "py-6" : "mt-16"} aria-labelledby="tour-h">
      <div className="text-center">
        <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-orange"><Move3d className="h-5 w-5" aria-hidden="true" />360° virtual tour</p>
        <h2 id="tour-h" className="mt-2 text-3xl md:text-4xl">Walk through your flat</h2>
        <p className="mx-auto mt-2 max-w-xl text-ink/80">Choose a sharing type, then drag to look around. Tap the room names to move between rooms.</p>
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Sharing type">
        {plans.map((p) => <button key={p.slug} role="tab" aria-selected={plan.slug === p.slug} onClick={() => setPlan(p)} className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${plan.slug === p.slug ? "border-orange bg-orange text-navy" : "border-navy/20 bg-white hover:border-orange"}`}>{p.label}<span className="ml-2 text-xs opacity-70">{p.shown}</span></button>)}
      </div>

      <div className="relative mx-auto mt-6 h-[28rem] max-w-5xl overflow-hidden rounded-3xl bg-navy shadow-2xl md:h-[34rem]">
        <div ref={box} className="absolute inset-0" />
        {state === "ready" && tourFlatPhotos && (
          <div className="absolute inset-0 bg-navy px-3 pb-32 pt-24 md:pb-28">
            <img key={scene} src={flatSet.imgs[scene] ?? flatSet.imgs.living} alt={names[scene] ?? "Room"} className="h-full w-full rounded-2xl object-contain" />
            <div className="absolute inset-x-0 top-14 flex flex-wrap justify-center gap-2 px-3">
              {scene === "living" && flatSet.have.map((r) => <button key={r} onClick={() => go(r)} className="rounded-full bg-orange px-4 py-1.5 text-sm font-bold text-navy shadow">{names[r]} ›</button>)}
              {scene.startsWith("room-") && <button onClick={() => go("living")} className="rounded-full bg-orange px-4 py-1.5 text-sm font-bold text-navy shadow">‹ Living room</button>}
              {scene === "outside" && <>{tourOutside.map((o) => <span key={o.name} className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy">{o.km ? `${o.name} - ${o.km} Km` : o.name}</span>)}<button onClick={() => go("living")} className="rounded-full bg-orange px-4 py-1.5 text-sm font-bold text-navy shadow">‹ Back inside</button></>}
            </div>
          </div>
        )}
        {state !== "ready" && (
          <div className="absolute inset-0 z-10 grid place-items-center bg-navy p-6 text-center text-white">
            {state === "loading" ? <p>Loading 360° view…</p> : state === "error" ? <p>The 360° viewer could not load. Check your internet and refresh.</p> : (
              <div className="max-w-md">{planUrl && <img src={planUrl} alt={`${plan.label} floor plan`} className="mx-auto mb-4 max-h-60 rounded-xl object-contain" />}<Move3d className="mx-auto h-10 w-10 text-orange" aria-hidden="true" /><p className="mt-3 font-serif text-xl">360° photos coming soon</p><p className="mt-2 text-sm text-white/80">Add 360° photos to <code>public/images/360/{plan.slug}/</code> named <code>living.jpg</code>, <code>room-1.jpg</code>, <code>room-2.jpg</code>, <code>room-3.jpg</code> and <code>outside.jpg</code>.</p></div>
            )}
          </div>
        )}
        {state === "ready" && (
          <>
            <div className="absolute left-3 top-3 z-20 rounded-xl bg-white/95 px-4 py-2 text-sm font-semibold text-navy shadow">{showPlan ? `${plan.label} floor plan` : names[scene] ?? "Room"}</div>
            <button onClick={() => setInfo(true)} className="absolute right-3 top-3 z-20 inline-flex items-center gap-2 rounded-xl bg-orange px-4 py-2 text-sm font-bold text-navy shadow"><Info className="h-4 w-4" aria-hidden="true" />Info</button>
            <div className="absolute inset-x-0 bottom-3 z-20 flex flex-col items-center gap-2 px-3">
              <div className="flex flex-wrap justify-center gap-2">
                <button onClick={() => toggle("rooms")} className={pill(panel === "rooms")}><BedDouble className="h-4 w-4" aria-hidden="true" />Rooms</button>
                <button onClick={() => toggle("amenities")} className={pill(panel === "amenities")}><Sparkles className="h-4 w-4" aria-hidden="true" />Amenities</button>
                {planUrl && <button onClick={() => { setInfo(false); setPanel(null); setShowPlan((v) => !v); }} className={pill(showPlan)}><LayoutGrid className="h-4 w-4" aria-hidden="true" />Floor plan</button>}
                <button onClick={() => hasOutside && go("outside")} disabled={!hasOutside} title={hasOutside ? "" : "Outside photo coming soon"} className={`${pill(scene === "outside")} disabled:opacity-60`}><Trees className="h-4 w-4" aria-hidden="true" />Outside View</button>
              </div>
              {wa && <a href={wa} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-[#25d366] px-8 py-2.5 text-sm font-bold text-white shadow"><MessageCircle className="h-4 w-4" aria-hidden="true" />Connect with us</a>}
            </div>
            {showPlan && planUrl && (
              <div className="absolute inset-0 z-10 bg-gradient-to-b from-navy to-[#0b2230] px-3 pb-32 pt-16 md:pb-28">
                <img src={planUrl} alt={`${plan.label} floor plan`} className="h-full w-full rounded-2xl object-contain" />
              </div>
            )}
            {panel === "rooms" && (
              <aside className="absolute right-3 top-14 z-30 w-60 rounded-2xl bg-navy/95 p-4 text-white shadow-2xl" aria-label="Rooms">
                <div className="flex items-center justify-between"><h3 className="font-serif text-lg">Rooms</h3><button onClick={() => setPanel(null)} aria-label="Close" className="text-white/70"><X className="h-5 w-5" /></button></div>
                <ul className="mt-3 divide-y divide-white/15 text-sm">
                  <li><button onClick={() => go("living")} className={`flex w-full items-center gap-2 py-3 text-left hover:text-orange ${scene === "living" ? "text-orange" : ""}`}><Home className="h-4 w-4" aria-hidden="true" />Living room</button></li>
                  {rooms.map((r, i) => <li key={r}><button onClick={() => go(r)} className={`flex w-full items-center gap-2 py-3 text-left hover:text-orange ${scene === r ? "text-orange" : ""}`}><BedDouble className="h-4 w-4" aria-hidden="true" />Room {i + 1}</button></li>)}
                </ul>
              </aside>
            )}
            {panel === "amenities" && (
              <div className="absolute inset-0 z-30 grid place-items-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-label="Amenities">
                <div className="relative max-h-full w-full max-w-lg overflow-auto rounded-2xl bg-white p-6 text-ink shadow-2xl">
                  <button onClick={() => setPanel(null)} aria-label="Close" className="absolute right-3 top-3 text-orange"><X className="h-6 w-6" /></button>
                  <h3 className="text-center font-serif text-2xl text-navy">Amenities</h3>
                  <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">{tourAmenities.map((a) => <li key={a} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />{a}</li>)}</ul>
                </div>
              </div>
            )}
            {info && (
              <div className="absolute inset-0 z-30 grid place-items-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-label={data.title}>
                <div className="relative max-h-full w-full max-w-md overflow-auto rounded-2xl bg-white p-6 text-ink shadow-2xl">
                  <button onClick={() => setInfo(false)} aria-label="Close" className="absolute right-3 top-3 text-orange"><X className="h-6 w-6" /></button>
                  <h3 className="text-center font-serif text-2xl text-navy">{data.title}</h3>
                  {data.groups.map(([g, items]) => <div key={g} className="mt-4"><h4 className="font-bold text-navy">{g}</h4><ul className="mt-2 grid gap-1 text-sm text-ink/80">{items.map((it) => <li key={it}>• {it}</li>)}</ul></div>)}
                </div>
              </div>
            )}
          </>
        )}
      </div>
      <p className="mt-3 text-center text-xs text-ink/60">Layout shown is indicative of the flat type. Contact us to confirm availability.</p>
    </section>
  );
}