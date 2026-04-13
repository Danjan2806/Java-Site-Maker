import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";

interface TooltipPos {
  top: number;
  left: number;
  align: "left" | "center" | "right";
}

export default function InfoTooltip({ content }: { content: string }) {
  const [show, setShow] = useState(false);
  const [coords, setCoords] = useState<TooltipPos | null>(null);
  const triggerRef = useRef<HTMLSpanElement>(null);
  const TIP_W = 256; // w-64

  const calcPosition = useCallback(() => {
    if (!triggerRef.current) return;
    const r = triggerRef.current.getBoundingClientRect();
    const centerX = r.left + r.width / 2;
    const vw = window.innerWidth;

    let left = centerX;
    let align: "left" | "center" | "right" = "center";

    // Clamp so bubble stays in viewport
    if (centerX - TIP_W / 2 < 12) {
      left = 12 + TIP_W / 2;
      align = "left";
    } else if (centerX + TIP_W / 2 > vw - 12) {
      left = vw - 12 - TIP_W / 2;
      align = "right";
    }

    setCoords({
      top: r.top + window.scrollY - 8, // 8px gap above trigger
      left,
      align,
    });
  }, []);

  const open = useCallback(() => {
    calcPosition();
    setShow(true);
  }, [calcPosition]);

  const close = useCallback(() => setShow(false), []);

  // Recalculate on scroll/resize while open
  useEffect(() => {
    if (!show) return;
    window.addEventListener("scroll", calcPosition, true);
    window.addEventListener("resize", calcPosition);
    return () => {
      window.removeEventListener("scroll", calcPosition, true);
      window.removeEventListener("resize", calcPosition);
    };
  }, [show, calcPosition]);

  return (
    <span className="relative inline-flex" onMouseEnter={open} onMouseLeave={close}>
      <span ref={triggerRef}
        className="tooltip-trigger w-5 h-5 rounded-full border flex items-center justify-center text-[11px] font-bold cursor-help transition ml-1 select-none">
        ?
      </span>

      {show && coords && createPortal(
        <span
          role="tooltip"
          style={{
            position: "absolute",
            top: coords.top,
            left: coords.left,
            transform: "translate(-50%, -100%)",
            width: TIP_W,
            zIndex: 2147483647,
          }}
          className="tooltip-bubble rounded-xl p-3.5 shadow-2xl leading-relaxed pointer-events-none font-medium text-xs">
          {content}
          <span className="tooltip-caret absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent" />
        </span>,
        document.body
      )}
    </span>
  );
}
