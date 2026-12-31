import { Terminal } from "lucide-react";

const terminalLines = [
  { command: "$ whoami", value: "Mahammad Tarik" },
  { command: "$ role", value: "Software Development Intern" },
  { command: "$ company", value: "Emmes Group" },
  { command: "$ toolkit", value: "React · TypeScript · GraphQL · Playwright · AWS" },
];

export default function TerminalCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-950 text-slate-200 shadow-2xl shadow-slate-950/15">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2 text-[10px] text-slate-400"><Terminal size={14} /> engineer@tarik <span className="text-slate-600">—</span> about-me</div>
        <span className="flex gap-1.5" aria-hidden="true"><i className="size-2 rounded-full bg-rose-400" /><i className="size-2 rounded-full bg-amber-300" /><i className="size-2 rounded-full bg-emerald-400" /></span>
      </div>
      <div className="space-y-3 p-4 font-mono text-[10px] leading-5 sm:text-xs">
        {terminalLines.map((line) => <p key={line.command}><span className="text-emerald-300">{line.command}</span><br /><span className="text-slate-300">{line.value}</span></p>)}
        <p className="flex items-center gap-1 text-slate-500">$ <span className="inline-block h-4 w-1.5 animate-pulse bg-cyan-300" /></p>
      </div>
    </div>
  );
}
