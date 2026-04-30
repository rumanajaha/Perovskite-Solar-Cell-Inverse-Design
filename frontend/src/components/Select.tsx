export function FieldSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <div className="font-mono text-[10px] text-slate-500 tracking-widest mb-2">{label}</div>
      <div className="relative group">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none glass rounded-lg px-4 py-3 font-mono text-sm text-slate-100 outline-none focus:border-[#38BDF8] focus:shadow-[0_0_0_1px_#38BDF8,0_0_24px_rgba(56,189,248,0.3)] transition"
        >
          {options.map((o) => (
            <option key={o} value={o} className="bg-[#0b1220]">{o}</option>
          ))}
        </select>
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#38BDF8] pointer-events-none">▾</span>
      </div>
    </label>
  );
}
