import React from "react";

const CodeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-6 h-6 text-white"
  >
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

export default function CodeSnippetManagerHeader() {
  return (
    <header className="w-full bg-[#1a1a1f] border-b border-white/[0.06] px-6 py-4">
      <div className="flex items-center gap-4">
        {/* Icon Container */}
        <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-[#7c5cbf] flex items-center justify-center">
          <CodeIcon />
        </div>

        {/* Text */}
        <div className="flex flex-col">
          <h1 className="text-white text-xl font-semibold leading-tight tracking-tight">
            Code Snippet Manager
          </h1>
          <p className="text-[#9ca3af] text-sm mt-0.5 font-normal">
            Store, search, and manage your reusable code blocks
          </p>
        </div>
      </div>
    </header>
  );
}