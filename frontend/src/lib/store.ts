
import { create } from "zustand";

export type DesignInput = {
  targetPCE: number;
  architecture: string;
  etl: string;
  htl: string;
  backContact: string;
};

export type Layer = {
  name: string;
  material: string;
  thickness: number;
  color: string;
  role: string;
};

export type DesignResult = {
  metrics: { pce: number; voc: number; jsc: number; ff: number };
  layers: Layer[];
  protocol: { step: string; params: string }[];
};

type Store = {
  input: DesignInput;
  result: DesignResult | null;
  loading: boolean;
  setInput: (patch: Partial<DesignInput>) => void;
  setResult: (r: DesignResult | null) => void;
  setLoading: (l: boolean) => void;
};

export const useDesignStore = create<Store>((set) => ({
  input: {
    targetPCE: 22,
    architecture: "n-i-p Planar",
    etl: "SnO2",
    htl: "Spiro-OMeTAD",
    backContact: "Au",
  },
  result: null,
  loading: false,
  setInput: (patch) => set((s) => ({ input: { ...s.input, ...patch } })),
  setResult: (result) => set({ result }),
  setLoading: (loading) => set({ loading }),
}));


export function mockPredict(input: DesignInput): DesignResult {
  const t = input.targetPCE;
  const p_thickness = Math.round(350 + (t * 10));

  return {
    metrics: {
      pce: t,
      voc: +(0.95 + t * 0.012).toFixed(3),
      jsc: +(18 + t * 0.35).toFixed(2),
      ff: +(0.68 + t * 0.006).toFixed(3),
    },
    layers: [
      { name: "Substrate", material: "SLG / FTO", thickness: 1100, color: "#94A3B8", role: "Substrate" },
      { name: "ETL", material: input.etl, thickness: 30, color: "#38BDF8", role: "Electron transport" },
      { name: "Perovskite", material: "Perovskite Absorber", thickness: p_thickness, color: "#F59E0B", role: "Absorber" },
      { name: "HTL", material: input.htl, thickness: 180, color: "#A78BFA", role: "Hole transport" },
      { name: "Back Contact", material: input.backContact, thickness: 80, color: "#FCD34D", role: "Metal electrode" },
    ],
    protocol: [] 
  };
}

export async function predict(input: DesignInput): Promise<DesignResult> {
  try {
    const response = await fetch("http://localhost:8000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (!response.ok) throw new Error("Backend offline");
    return await response.json();
  } catch (error) {
    console.warn("Using mock data because:", error);
    return mockPredict(input); 
  }
}