import { useRef } from "react";

export function PCESlider({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const min = 5;
  const max = 30;
  const pct = ((value - min) / (max - min)) * 100;

  const ratio = (value - min) / (max - min);
  const color = ratio < 0.5
    ? "#38BDF8"
    : ratio < 0.75
    ? "#7DD3FC"
    : ratio < 0.88
    ? "#FCD34D"
    : "#F59E0B";

  return (
    <div className="space-y-6">
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-xs text-slate-500 tracking-widest">TARGET PCE</span>
        <span className="font-mono text-xs text-slate-600">{min}% → {max}%</span>
      </div>

      <div className="text-center">
        <span
          className="font-mono font-bold text-7xl tracking-tighter transition-colors"
          style={{ color, textShadow: `0 0 30px ${color}66` }}
        >
          {value.toFixed(1)}
        </span>
        <span className="font-mono text-3xl ml-1" style={{ color }}>%</span>
      </div>

      <div ref={trackRef} className="relative h-12 flex items-center">
        <div className="absolute inset-x-0 h-1.5 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${pct}%`,
              background: `linear-gradient(90deg, #38BDF8, ${color})`,
              boxShadow: `0 0 12px ${color}`,
            }}
          />
        </div>

        <div className="absolute inset-x-0 flex justify-between top-7 px-0">
          {[5, 10, 15, 20, 25, 30].map((n) => (
            <span key={n} className="font-mono text-[9px] text-slate-600">{n}</span>
          ))}
        </div>

        <div
          className="absolute w-7 h-7 rounded-full pointer-events-none transition-all"
          style={{
            left: `calc(${pct}% - 14px)`,
            background: `radial-gradient(circle, ${color} 0%, ${color} 30%, transparent 75%)`,
            boxShadow: `0 0 20px ${color}, 0 0 40px ${color}88, inset 0 0 8px white`,
          }}
        />
        <div
          className="absolute w-3 h-3 rounded-full pointer-events-none"
          style={{
            left: `calc(${pct}% - 6px)`,
            background: "white",
            boxShadow: `0 0 8px ${color}`,
          }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={0.1}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="absolute inset-0 w-full opacity-0 cursor-pointer"
        />
      </div>

      <div className="flex justify-between font-mono text-[10px] text-slate-500 tracking-wider pt-3">
        <span>← LOW EFFICIENCY</span>
        <span style={{ color }}>{ratio < 0.5 ? "STANDARD" : ratio < 0.85 ? "HIGH" : "RECORD-CLASS"}</span>
        <span>SHOCKLEY-QUEISSER →</span>
      </div>
    </div>
  );
}
