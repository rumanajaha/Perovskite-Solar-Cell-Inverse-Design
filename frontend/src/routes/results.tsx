import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Nav } from "@/components/Nav";
import { CountUp } from "@/components/CountUp";
import { useDesignStore, mockPredict } from "@/lib/store";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: "Results & Protocol · LayerWise" },
      { name: "description", content: "Recommended layer stack and fabrication protocol for your target PCE." },
      { property: "og:title", content: "Results & Protocol · LayerWise" },
      { property: "og:description", content: "Lab-ready perovskite recipe — metrics, materials, and protocol." },
    ],
  }),
  component: Results,
});

function Results() {
  const { result, input, setResult } = useDesignStore();
  const navigate = useNavigate();
  const [reveal, setReveal] = useState(true);

  useEffect(() => {
    if (!result) setResult(mockPredict(input));
    const t = setTimeout(() => setReveal(false), 1700);
    return () => clearTimeout(t);
  }, [result, input, setResult]);

  const r = result ?? mockPredict(input);

  const handleDownload = () => {
    const text = `LAYERWISE FABRICATION REPORT
============================

Target PCE: ${input.targetPCE}%
Architecture: ${input.architecture}

=== METRICS ===
PCE: ${r.metrics.pce}%
Voc: ${r.metrics.voc} V
Jsc: ${r.metrics.jsc} mA/cm²
FF:  ${r.metrics.ff}

=== LAYER STACK ===
${r.layers.map((l) => `${l.name.padEnd(14)} ${l.material.padEnd(36)} ${l.thickness} nm`).join("\n")}

=== FABRICATION PROTOCOL ===
${r.protocol.map((p, i) => `${String(i + 1).padStart(2, "0")}. ${p.step.padEnd(28)} ${p.params}`).join("\n")}
`;
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `layerwise-report-${input.targetPCE}pct.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen relative">
      <Nav />
      <div className="grid-bg fixed inset-0 opacity-30 pointer-events-none" />
      {reveal && <div className="scan-line" />}

      <main className="pt-24 pb-16 px-6 lg:px-12 max-w-[1600px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-10 flex items-end justify-between flex-wrap gap-4">
          <div>
            <div className="font-mono text-xs text-[#38BDF8] tracking-widest mb-2">/ RESULTS · PROTOCOL</div>
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tighter">
              Optimal stack <span className="text-[#F59E0B]">resolved</span>.
            </h1>
            <p className="text-slate-400 mt-2 max-w-xl">
              Predicted device performance and step-by-step fabrication recipe for your {input.targetPCE}% target.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate({ to: "/design" })}
              className="px-5 py-3 rounded-xl glass border border-[#38BDF8]/20 hover:border-[#38BDF8]/60 hover:bg-[#38BDF8]/5 font-mono text-sm text-slate-300 transition"
            >
              ← Modify Design
            </button>
            <button
              onClick={handleDownload}
              className="liquid-btn px-5 py-3 rounded-xl bg-[#38BDF8] text-[#020617] font-semibold hover:bg-[#7DD3FC] transition glow-sky"
            >
              Download Lab Report ↓
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: "PCE", value: r.metrics.pce, unit: "%", accent: "#F59E0B", desc: "Power conversion" },
            { label: "Voc", value: r.metrics.voc, unit: "V", accent: "#38BDF8", desc: "Open-circuit voltage", decimals: 3 },
            { label: "Jsc", value: r.metrics.jsc, unit: "mA/cm²", accent: "#7DD3FC", desc: "Short-circuit current" },
            { label: "FF", value: r.metrics.ff, unit: "", accent: "#A78BFA", desc: "Fill factor", decimals: 3 },
          ].map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="glass-strong rounded-2xl p-6 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20" style={{ background: m.accent }} />
              <div className="font-mono text-[10px] tracking-widest text-slate-500">{m.label}</div>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="font-mono font-bold text-5xl tracking-tighter" style={{ color: m.accent, textShadow: `0 0 20px ${m.accent}55` }}>
                  <CountUp to={m.value} decimals={m.decimals ?? 2} />
                </span>
                <span className="font-mono text-sm text-slate-500">{m.unit}</span>
              </div>
              <div className="mt-3 text-xs text-slate-500">{m.desc}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="glass-strong rounded-2xl p-7">
            <div className="flex items-baseline justify-between mb-5">
              <h2 className="font-display text-xl font-bold tracking-tighter">Layer Stack</h2>
              <span className="font-mono text-[10px] text-slate-500">{r.layers.length} LAYERS</span>
            </div>
            <div className="space-y-2">
              {r.layers.map((l, i) => (
                <motion.div
                  key={l.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + i * 0.06 }}
                  className="flex items-center gap-4 py-3 px-3 rounded-lg hover:bg-white/[0.03] transition group"
                >
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ background: l.color, boxShadow: `0 0 10px ${l.color}` }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-display font-semibold text-sm tracking-tight">{l.name}</div>
                    <div className="font-mono text-[11px] text-slate-500 truncate">{l.material}</div>
                  </div>
                  <div className="font-mono text-[11px] text-slate-500 text-right">
                    <div className="text-[#38BDF8]">{l.thickness} nm</div>
                    <div className="text-slate-600">{l.role}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="glass-strong rounded-2xl p-7">
            <div className="flex items-baseline justify-between mb-5">
              <h2 className="font-display text-xl font-bold tracking-tighter">Fabrication Protocol</h2>
              <span className="font-mono text-[10px] text-[#F59E0B]">LAB-READY</span>
            </div>
            <ol className="space-y-3 font-mono text-[12px]">
              {r.protocol.map((p, i) => (
                <motion.li
                  key={p.step}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.06 }}
                  className="flex gap-4 pb-3 border-b border-[#38BDF8]/5 last:border-0"
                >
                  <span className="text-[#38BDF8] flex-shrink-0 w-6">{String(i + 1).padStart(2, "0")}</span>
                  <div className="flex-1">
                    <div className="text-slate-200">{p.step}</div>
                    <div className="text-slate-500 mt-0.5">{p.params}</div>
                  </div>
                </motion.li>
              ))}
            </ol>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-8 text-center font-mono text-[10px] text-slate-600 tracking-widest"
        >
          PREDICTION GENERATED · MODEL v2.1 · CONFIDENCE 94.2% · <Link to="/" className="text-[#38BDF8] hover:underline">return home</Link>
        </motion.div>
      </main>
    </div>
  );
}
