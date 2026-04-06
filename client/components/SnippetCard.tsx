import { useState } from "react";
import {Pencil, Trash2, Copy, Check } from "lucide-react";

export type Snippet = {
  id: number;
  title: string;
  language: string;
  code: string;
};

export function SnippetCard({ snippet }: { snippet: Snippet }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#1e2433] rounded-2xl p-6 flex flex-col gap-4 border border-white/5">
      {/* Title + Language Badge */}
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-white font-bold text-lg leading-snug">
          {snippet.title}
        </h2>
        <span className="flex-shrink-0 text-[11px] font-semibold tracking-widest text-white/70 bg-white/10 px-3 py-1 rounded-md">
          {snippet.language}
        </span>
      </div>

      {/* Code Block */}
      <pre className="bg-[#151b2e] border border-[#3b82f6]/60 rounded-xl p-4 overflow-x-auto text-sm text-slate-200 font-mono leading-relaxed">
        <code>{snippet.code}</code>
      </pre>

      {/* Actions */}
      <div className="flex justify-end gap-2 mt-1">
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 hover:text-white text-sm font-medium transition-colors">
          <Pencil size={14} />
          Edit
        </button>
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-red-400 hover:text-red-300 text-sm font-medium transition-colors">
          <Trash2 size={14} />
          Delete
        </button>
        <button
          onClick={handleCopy}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            copied
              ? "bg-green-500/20 text-green-400"
              : "bg-white/5 hover:bg-white/10 text-white/80 hover:text-white"
          }`}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}

