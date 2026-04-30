import { Link } from "@tanstack/react-router";

export function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-[rgba(56,189,248,0.08)]">
      <div className="max-w-[1600px] mx-auto px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-8 h-8">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#38BDF8] to-[#0EA5E9] glow-sky group-hover:glow-amber transition-all" />
            <div className="absolute inset-[5px] rounded-md bg-[#020617] flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
            </div>
          </div>
          <span className="font-display font-semibold tracking-tighter text-lg">
            Layer<span className="text-[#38BDF8]">Wise</span>
          </span>
        </Link>
        <div className="flex items-center gap-8 text-sm font-mono text-slate-400">
          <Link to="/" activeProps={{ className: "text-[#38BDF8]" }} activeOptions={{ exact: true }} className="hover:text-white transition">home</Link>
          <Link to="/design" activeProps={{ className: "text-[#38BDF8]" }} className="hover:text-white transition">design</Link>
          <Link to="/results" activeProps={{ className: "text-[#38BDF8]" }} className="hover:text-white transition">results</Link>
          <span className="hidden md:inline text-xs text-slate-500">v0.1 · 42,443 cells</span>
        </div>
      </div>
    </nav>
  );
}
