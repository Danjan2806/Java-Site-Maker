import { useState } from "react";

export default function InfoTooltip({ content }: { content: string }) {
  const [show, setShow] = useState(false);
  return (
    <span className="relative inline-flex" onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      <span className="w-4 h-4 rounded-full bg-white/10 text-muted-foreground hover:bg-primary/20 hover:text-primary flex items-center justify-center text-[10px] cursor-help transition ml-1">?</span>
      {show && (
        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 bg-[#1a1a2e] border border-white/10 text-foreground text-xs rounded-xl p-3 shadow-xl z-50 leading-relaxed pointer-events-none">
          {content}
          <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#1a1a2e]" />
        </span>
      )}
    </span>
  );
}
