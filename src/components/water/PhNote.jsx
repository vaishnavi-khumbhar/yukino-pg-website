import { motion } from "framer-motion";
import { Droplets, FlaskConical, ShowerHead } from "lucide-react";
import { phNote } from "../../data/content.js";

const icons = [FlaskConical, Droplets, ShowerHead];

/** High-pH callout. compact = one-line card (Home), full = 3-step flow (Pure Water page). */
export default function PhNote({ compact = false, dark = false }) {
  const box = dark ? "border-white/20 bg-white/10 text-white" : "border-orange/30 bg-orange/10 text-ink";
  if (compact)
    return (
      <div data-reveal="up" className={`mt-6 flex items-start gap-3 rounded-2xl border p-4 ${box}`}>
        <FlaskConical className="mt-0.5 h-5 w-5 shrink-0 text-orange" aria-hidden="true" />
        <p className="text-sm leading-relaxed"><strong>{phNote.title}.</strong> {phNote.short}</p>
      </div>
    );
  return (
    <div data-reveal="up" className={`mt-8 rounded-2xl border p-5 ${box}`}>
      <h3 className="font-serif text-xl">{phNote.title}</h3>
      <p className="mt-2 text-sm leading-relaxed">{phNote.text}</p>
      <ol className="mt-4 grid gap-3 sm:grid-cols-3">
        {phNote.steps.map(([t, d], i) => {
          const Icon = icons[i];
          return (
            <motion.li key={t} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
              className="flex items-start gap-3 rounded-xl bg-white/70 p-3 text-ink">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-orange" aria-hidden="true" />
              <span className="text-sm"><b className="block">{t}</b>{d}</span>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}