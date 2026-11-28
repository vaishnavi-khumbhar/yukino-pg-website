import { useEffect } from "react";

/** Animates [data-reveal] elements as they scroll into view. Content stays visible without JS support. */
export function useReveal(pathname) {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.dataset.state = "in";
      io.unobserve(e.target);
    }), { threshold: 0.12 });
    const seen = new WeakSet();
    const scan = () => document.querySelectorAll("[data-reveal]").forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      if (el.dataset.state === "in") return;
      el.dataset.state = "wait";
      io.observe(el);
    });
    scan();
    const mo = new MutationObserver(scan); // lazy pages and loaded data arrive later
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [pathname]);
}
