import { useState, useRef, useEffect } from "react";

export default function InfoTooltip({ content }: { content: string }) {
  const [show, setShow] = useState(false);
  const tipRef = useRef<HTMLSpanElement>(null);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const [pos, setPos] = useState<"center" | "left" | "right">("center");

  useEffect(() => {
    if (!show || !tipRef.current || !wrapRef.current) return;
    const tipRect = tipRef.current.getBoundingClientRect();
    const vw = window.innerWidth;
    if (tipRect.right > vw - 12) setPos("right");
    else if (tipRect.left < 12) setPos("left");
    else setPos("center");
  }, [show]);

  const translateX = pos === "right" ? "translateX(-75%)" : pos === "left" ? "translateX(-25%)" : "translateX(-50%)";

  return (
    <span ref={wrapRef} className="relative inline-flex" onMouseEnter={() => setShow(true)} onMouseLeave={() => { setShow(false); setPos("center"); }}>
      <span className="w-5 h-5 rounded-full bg-white/10 text-muted-foreground hover:bg-primary/20 hover:text-primary flex items-center justify-center text-[11px] font-bold cursor-help transition ml-1">?</span>
      {show && (
        <span ref={tipRef}
          style={{ transform: translateX, left: "50%" }}
          className="absolute bottom-full mb-2 w-64 bg-[#1a1a2e] border border-white/15 text-white text-xs rounded-xl p-3.5 shadow-2xl z-[99999] leading-relaxed pointer-events-none font-medium">
          {content}
          <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#1a1a2e]" />
        </span>
      )}
    </span>
  );
}
