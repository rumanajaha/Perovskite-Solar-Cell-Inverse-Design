import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STEPS = [
  "Indexing 42,443 trained cells…",
  "Filtering by target PCE window…",
  "Optimizing band alignment…",
  "Solving inverse layer-stack problem…",
  "Compiling fabrication protocol…",
];

export function LoadingOverlay({ open }: { open: boolean }) {
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!open) {
      setProgress(0);
      setStep(0);
      return;
    }
    const start = performance.now();
    const total = 2400;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / total);
      setProgress(p);
      setStep(Math.min(STEPS.length - 1, Math.floor(p * STEPS.length)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-[#020617]/85 backdrop-blur-md flex items-center justify-center"
        >
          <div className="w-full max-w-md px-8">
            <div className="font-mono text-xs text-[#38BDF8] tracking-widest mb-3">
              SCANNING DATABASE
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tighter mb-8 text-shimmer">
              Computing optimal stack…
            </h2>

            <div className="relative h-1 rounded-full bg-slate-800 overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{
                  background: "linear-gradient(90deg, #38BDF8, #F59E0B)",
                  boxShadow: "0 0 12px #38BDF8",
                }}
                animate={{ width: `${progress * 100}%` }}
                transition={{ ease: "linear", duration: 0.05 }}
              />
            </div>

            <div className="mt-3 flex justify-between font-mono text-[10px] text-slate-500">
              <span>{Math.round(progress * 100)}%</span>
              <span>step {step + 1} / {STEPS.length}</span>
            </div>

            <ul className="mt-8 space-y-2">
              {STEPS.map((s, i) => (
                <li key={s} className={`flex items-center gap-3 font-mono text-xs transition ${i <= step ? "text-slate-200" : "text-slate-600"}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${i < step ? "bg-[#38BDF8]" : i === step ? "bg-[#F59E0B] animate-pulse" : "bg-slate-700"}`} />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
