"use client";

import { useState } from "react";
import { Search, Pencil, Trash2, Copy, Check } from "lucide-react";

import { Snippet,SnippetCard } from "@/components/SnippetCard";


const defaultSnippets: Snippet[] = [
  {
    id: 1,
    title: "React UseEffect Hook with Cleanup",
    language: "REACT",
    code: `useEffect(() => {
  const timer = setTimeout(() => {
    console.log('Timeout executed');
  }, 1000);

  return () => clearTimeout(timer);
}, []);`,
  },
  {
    id: 2,
    title: "Read JSON File Safely",
    language: "PYTHON",
    code: `import json

def read_json_file(filepath):
    try:
        with open(filepath, 'r') as file:
            return json.load(file)
    except FileNotFoundError:
        return None
    except json.JSONDecodeError:
        print("Invalid JSON format")
        return None`,
  },
];


export default function SnippetList() {
  const [search, setSearch] = useState("");
  const [snippets] = useState<Snippet[]>(defaultSnippets);

  const filtered = snippets.filter(
    (s) =>
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.language.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#141820] px-4 py-6 flex flex-col gap-4 max-w-2xl mx-auto">
      {/* Search Bar */}
      <div className="flex items-center gap-3 bg-[#1e2433] border border-white/10 rounded-2xl px-4 py-3">
        <Search size={18} className="text-white/40 flex-shrink-0" />
        <input
          type="text"
          placeholder="Search snippets by title or language..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent text-white/80 placeholder:text-white/30 text-sm w-full outline-none"
        />
      </div>

      {/* Snippet Cards */}
      {filtered.length > 0 ? (
        filtered.map((snippet) => (
          <SnippetCard key={snippet.id} snippet={snippet} />
        ))
      ) : (
        <p className="text-center text-white/30 text-sm mt-10">
          No snippets found.
        </p>
      )}
    </div>
  );
}