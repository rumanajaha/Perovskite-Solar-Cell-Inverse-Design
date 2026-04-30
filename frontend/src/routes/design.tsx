import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Nav } from "@/components/Nav";
import { PCESlider } from "@/components/PCESlider";
import { FieldSelect } from "@/components/Select";
import { CellDiagram } from "@/components/CellDiagram";
import { LoadingOverlay } from "@/components/LoadingOverlay";
import { useDesignStore, predict } from "@/lib/store";

export const Route = createFileRoute("/design")({
  head: () => ({
    meta: [
      { title: "Design Studio · LayerWise" },
      { name: "description", content: "Set a target PCE and constraints. LayerWise inverse-designs your perovskite stack." },
      { property: "og:title", content: "Design Studio · LayerWise" },
      { property: "og:description", content: "Inverse-design perovskite cells from a target efficiency." },
    ],
  }),
  component: Design,
});

function Design() {
  const navigate = useNavigate();
  const { input, setInput, setResult, setLoading, loading } = useDesignStore();
  const [pulseKey, setPulseKey] = useState(0);


const handleGenerate = async () => {
  setLoading(true);
  const data = await predict(input); 
  if (data) {
    setResult(data); 
  }
  setLoading(false);
};

  return (
    <div className="min-h-screen relative">
      <Nav />
      <div className="grid-bg fixed inset-0 opacity-30 pointer-events-none" />
      <LoadingOverlay open={loading} />

      <main className="pt-24 pb-12 px-6 lg:px-12 max-w-[1600px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="font-mono text-xs text-[#38BDF8] tracking-widest mb-2">/ DESIGN STUDIO</div>
          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tighter">
            Configure your <span className="text-[#38BDF8]">target cell</span>.
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[42%_1fr] gap-6">
      
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-strong rounded-2xl p-8 space-y-8"
          >
            <PCESlider value={input.targetPCE} onChange={(v) => setInput({ targetPCE: v })} />

            <div className="h-px bg-gradient-to-r from-transparent via-[#38BDF8]/30 to-transparent" />

            <div className="grid grid-cols-2 gap-4">
              <FieldSelect
                label="ARCHITECTURE"
                value={input.architecture}
                options={["n-i-p Planar", "n-i-p Mesoporous", "p-i-n Inverted"]}
                onChange={(v) => { setInput({ architecture: v }); setPulseKey((k) => k + 1); }}
              />
              <FieldSelect
                label="ELECTRON TRANSPORT (ETL)"
                value={input.etl}
                options={["SnO2", "TiO2", "PCBM", "C60", "ZnO"]}
                onChange={(v) => { setInput({ etl: v }); setPulseKey((k) => k + 1); }}
              />
              <FieldSelect
                label="HOLE TRANSPORT (HTL)"
                value={input.htl}
                options={["Spiro-OMeTAD", "PTAA", "P3HT", "NiOx", "PEDOT:PSS"]}
                onChange={(v) => { setInput({ htl: v }); setPulseKey((k) => k + 1); }}
              />
              <FieldSelect
                label="BACK CONTACT"
                value={input.backContact}
                options={["Au", "Ag", "Cu", "Carbon", "Al"]}
                onChange={(v) => { setInput({ backContact: v }); setPulseKey((k) => k + 1); }}
              />
            </div>

            <button
              onClick={handleGenerate}
              className="laser-scan relative w-full overflow-hidden rounded-xl py-5 font-display font-semibold tracking-tight text-lg text-[#020617] bg-gradient-to-r from-[#38BDF8] via-[#7DD3FC] to-[#38BDF8] hover:from-[#7DD3FC] hover:to-[#7DD3FC] transition glow-sky"
            >
              <span className="relative z-10">Generate Optimal Stack →</span>
            </button>

            <div className="grid grid-cols-3 gap-3 font-mono text-[10px] text-slate-500">
              <div className="glass rounded-lg p-3">
                <div className="text-slate-600">SOLVER</div>
                <div className="text-[#38BDF8] mt-1">XGBoost · v2.1</div>
              </div>
              <div className="glass rounded-lg p-3">
                <div className="text-slate-600">DATASET</div>
                <div className="text-[#38BDF8] mt-1">42,443 cells</div>
              </div>
              <div className="glass rounded-lg p-3">
                <div className="text-slate-600">CONFIDENCE</div>
                <div className="text-[#F59E0B] mt-1">94.2%</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-strong rounded-2xl p-8 relative overflow-hidden"
          >
            <div className="flex items-baseline justify-between mb-2">
              <div>
                <div className="font-mono text-xs text-[#38BDF8] tracking-widest">CELL CROSS-SECTION</div>
                <div className="font-display text-2xl font-bold tracking-tighter mt-1">Live preview</div>
              </div>
              <div className="font-mono text-[10px] text-slate-500">hover layers for metadata</div>
            </div>
            <CellDiagram
              pulseKey={pulseKey}
              materials={{ etl: input.etl, htl: input.htl, back: input.backContact }}
            />
          </motion.div>
        </div>
      </main>
    </div>
  );
}
