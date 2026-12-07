"use client";
import { useEffect } from "react";

// Adds `.in` to every `.reveal` element when it scrolls into view.
// Also picks up `.reveal` elements added later (sections that render after loading), and shows everything at once
// in a browser without IntersectionObserver — so nothing is ever left invisible (in-app browsers like Messenger).
export default function RevealObserver() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      const showAll = () => document.querySelectorAll(".reveal:not(.in)").forEach((el) => el.classList.add("in"));
      showAll();
      const mo = new MutationObserver(showAll);
      mo.observe(document.body, { childList: true, subtree: true });
      return () => mo.disconnect();
    }
    const io = new IntersectionObserver(
      // 12% in view — or, for something very tall that can never be 12% on screen, a quarter of the screen filled
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting && (e.intersectionRatio >= 0.12 || e.intersectionRect.height > window.innerHeight * 0.25)) {
          e.target.classList.add("in"); io.unobserve(e.target);
        }
      }),
      { threshold: [0, 0.01, 0.025, 0.05, 0.12], rootMargin: "0px 0px -40px 0px" }
    );
    const seen = new WeakSet<Element>();
    const watch = (root: ParentNode) => root.querySelectorAll(".reveal:not(.in)").forEach((el) => {
      if (!seen.has(el)) { seen.add(el); io.observe(el); }
    });
    watch(document);
    // new sections / items rendered later
    const mo = new MutationObserver((muts) => {
      for (const m of muts) m.addedNodes.forEach((n) => {
        if (!(n instanceof Element)) return;
        if (n.matches(".reveal:not(.in)") && !seen.has(n)) { seen.add(n); io.observe(n); }
        watch(n);
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
  return null;
}
