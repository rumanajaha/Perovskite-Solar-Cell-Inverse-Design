import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Layer = {
  key: string;
  name: string;
  material: string;
  thickness: number;    
  realThickness: string;
  color: string;
  glow?: boolean;
  role: string;
};

export function CellDiagram({ pulseKey, materials }: { pulseKey: number; materials: { etl: string; htl: string; back: string } }) {
  const layers: Layer[] = [
    { key: "glass", name: "Glass", material: "Soda-lime", thickness: 14, realThickness: "1.1 mm", color: "#94A3B8", role: "Substrate" },
    { key: "fto", name: "FTO", material: "F-doped SnO₂", thickness: 10, realThickness: "450 nm", color: "#7DD3FC", role: "Transparent electrode" },
    { key: "etl", name: "ETL", material: materials.etl, thickness: 18, realThickness: "30 nm", color: "#38BDF8", role: "Electron transport" },
    { key: "perov", name: "Perovskite", material: "Cs₀.₀₅FA₀.₈₃MA₀.₁₂Pb(I,Br)₃", thickness: 40, realThickness: "550 nm", color: "#F59E0B", glow: true, role: "Absorber" },
    { key: "htl", name: "HTL", material: materials.htl, thickness: 18, realThickness: "180 nm", color: "#A78BFA", role: "Hole transport" },
    { key: "back", name: "Back Contact", material: materials.back, thickness: 12, realThickness: "80 nm", color: "#FCD34D", role: "Metal electrode" },
  ];

  const [hover, setHover] = useState<string | null>(null);
  const [pulsed, setPulsed] = useState<Set<string>>(new Set());
  const prev = useRef(materials);

  useEffect(() => {
    const changed: string[] = [];
    if (prev.current.etl !== materials.etl) changed.push("etl");
    if (prev.current.htl !== materials.htl) changed.push("htl");
    if (prev.current.back !== materials.back) changed.push("back");
    if (changed.length) {
      setPulsed(new Set(changed));
      setTimeout(() => setPulsed(new Set()), 950);
    }
    prev.current = materials;
  }, [materials, pulseKey]);

  const charges = Array.from({ length: 8 }).map((_, i) => ({
    sign: i % 2 === 0 ? "+" : "−",
    delay: i * 0.5,
    color: i % 2 === 0 ? "#F59E0B" : "#38BDF8",
    top: 20 + (i * 11) % 70,
  }));

  return (
    <div className="relative h-full min-h-[560px] flex items-center justify-center px-8">
     
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-32 bg-gradient-to-b from-[#F59E0B]/30 via-[#F59E0B]/8 to-transparent blur-xl pointer-events-none" />

      <div className="relative w-full max-w-md">
        <div className="text-center mb-4">
          <div className="font-mono text-[10px] tracking-[0.3em] text-[#F59E0B]">↓ INCIDENT PHOTONS</div>
        </div>

        <div className="relative rounded-xl overflow-hidden glass-strong">
          {layers.map((l) => {
            const isHover = hover === l.key;
            const isPulse = pulsed.has(l.key);
            return (
              <motion.div
                key={l.key}
                onMouseEnter={() => setHover(l.key)}
                onMouseLeave={() => setHover(null)}
                animate={{ height: isHover ? l.thickness * 1.8 + 8 : l.thickness * 1.8 }}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
                className={`relative cursor-pointer flex items-center px-4 transition-all ${isPulse ? "layer-pulse" : ""}`}
                style={{
                  background: `linear-gradient(90deg, ${l.color}cc, ${l.color}88)`,
                  boxShadow: l.glow
                    ? `inset 0 0 30px ${l.color}, 0 0 24px ${l.color}55`
                    : isHover
                    ? `inset 0 0 20px ${l.color}99`
                    : `inset 0 0 0 ${l.color}`,
                }}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-mono text-[11px] font-semibold text-[#020617] tracking-wide">
                    {l.name}
                  </span>
                  <span className="font-mono text-[10px] text-[#020617]/70">
                    {l.realThickness}
                  </span>
                </div>
                {l.glow && (
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
                      width: "30%",
                    }}
                    animate={{ x: ["-100%", "400%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-4 font-mono text-[10px] tracking-[0.3em] text-slate-500">
          ↑ EXTRACTED CARRIERS
        </div>

        <div className="absolute -left-32 top-12 hidden xl:flex flex-col gap-[6px]">
          {layers.map((l) => (
            <div key={l.key} className="font-mono text-[9px] text-slate-500 tracking-wider text-right" style={{ height: l.thickness * 1.8 }}>
              {l.material.length > 14 ? l.material.slice(0, 13) + "…" : l.material}
            </div>
          ))}
        </div>

        <div className="absolute -right-10 top-0 bottom-0 w-8 pointer-events-none">
          {charges.map((c, i) => (
            <div
              key={i}
              className="absolute font-mono text-sm font-bold float-charge"
              style={{
                color: c.color,
                top: `${c.top}%`,
                animationDelay: `${c.delay}s`,
                textShadow: `0 0 8px ${c.color}`,
              }}
            >
              {c.sign}
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {hover && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="absolute right-4 top-8 glass-strong rounded-lg p-4 w-60 z-10"
          >
            {(() => {
              const l = layers.find((x) => x.key === hover)!;
              return (
                <>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: l.color, boxShadow: `0 0 12px ${l.color}` }} />
                    <div className="font-display font-semibold tracking-tight">{l.name}</div>
                  </div>
                  <div className="space-y-1.5 font-mono text-[11px]">
                    <div className="flex justify-between"><span className="text-slate-500">material</span><span className="text-slate-200">{l.material}</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">thickness</span><span className="text-[#38BDF8]">{l.realThickness}</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">role</span><span className="text-slate-200">{l.role}</span></div>
                  </div>
                </>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
