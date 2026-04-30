import { createFileRoute, Link } from "@tanstack/react-router";
import { Suspense, lazy, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Nav } from "@/components/Nav";

const PerovskiteScene = lazy(() => import("@/components/PerovskiteScene").then(m => ({ default: m.PerovskiteScene })));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LayerWise — Inverse Solar Cell Design" },
      { name: "description", content: "Set your efficiency target. LayerWise finds the optimal perovskite materials, layer stack, and fabrication protocol." },
      { property: "og:title", content: "LayerWise — Inverse Solar Cell Design" },
      { property: "og:description", content: "Design solar cells backwards. Set a PCE target, get a lab-ready stack." },
    ],
  }),
  component: Home,
});

function Home() {
  const btnRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = btnRef.current;
    if (!el) return;
    const handler = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    el.addEventListener("mousemove", handler);
    return () => el.removeEventListener("mousemove", handler);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Nav />
      <div className="grid-bg absolute inset-0 opacity-40 pointer-events-none" />

      <main className="relative pt-16 min-h-screen flex">
        <section className="w-full lg:w-[42%] flex items-center px-8 lg:px-16 py-12 relative z-10">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-mono text-[#38BDF8] mb-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
              INVERSE DESIGN ENGINE · ONLINE
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display font-bold text-5xl md:text-6xl lg:text-7xl leading-[0.95] tracking-[-0.05em]"
            >
              <span className="text-shimmer block">Design Solar</span>
              <span className="text-shimmer block">Cells Backwards.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-8 text-lg text-slate-400 leading-relaxed max-w-lg"
            >
              Set your efficiency target. LayerWise finds the optimal materials, layer stack, and fabrication protocol — ready for the lab bench.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-10 flex items-center gap-4"
            >
              <Link
                ref={btnRef}
                to="/design"
                className="liquid-btn breathe inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#38BDF8] text-[#020617] font-semibold tracking-tight hover:bg-[#7DD3FC] transition"
              >
                Start Designing
                <span className="text-lg">→</span>
              </Link>
              <a href="#about" className="text-sm font-mono text-slate-500 hover:text-[#38BDF8] transition">
                docs ↗
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-12 flex flex-wrap gap-3"
            >
              {[
                { label: "cells trained", value: "42,443" },
                { label: "PCE range", value: "0% – 36.2%" },
                { label: "layer types", value: "6 optimized" },
              ].map((p) => (
                <div key={p.label} className="glass rounded-full px-4 py-2 flex items-center gap-2">
                  <span className="font-mono text-[#38BDF8] text-sm">{p.value}</span>
                  <span className="text-xs text-slate-500">{p.label}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </section>
        <section className="hidden lg:block lg:w-[58%] relative">
          <div className="absolute inset-0">
            <Suspense fallback={<div className="w-full h-full bg-[#020617]" />}>
              <PerovskiteScene />
            </Suspense>
          </div>
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#020617] to-transparent pointer-events-none" />
          <div className="absolute bottom-6 right-6 font-mono text-[10px] text-slate-600 tracking-widest">
            LATTICE · CsFAMA · CUBIC · α-PHASE
          </div>
        </section>
      </main>
    </div>
  );
}
