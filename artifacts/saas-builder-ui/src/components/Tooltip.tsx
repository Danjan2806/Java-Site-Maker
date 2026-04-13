import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";

interface TooltipPos {
  top: number;
  left: number;
}

function useIsLightMode() {
  const [isLight, setIsLight] = useState(
    () => document.documentElement.classList.contains("light-mode")
  );

  useEffect(() => {
    const obs = new MutationObserver(() => {
      setIsLight(document.documentElement.classList.contains("light-mode"));
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  return isLight;
}

export default function InfoTooltip({ content }: { content: string }) {
  const [show, setShow] = useState(false);
  const [coords, setCoords] = useState<TooltipPos | null>(null);
  const triggerRef = useRef<HTMLSpanElement>(null);
  const isLight = useIsLightMode();
  const TIP_W = 256;

  const calcPosition = useCallback(() => {
    if (!triggerRef.current) return;
    const r = triggerRef.current.getBoundingClientRect();
    const centerX = r.left + r.width / 2;
    const vw = window.innerWidth;

    let left = centerX;
    if (centerX - TIP_W / 2 < 12) left = 12 + TIP_W / 2;
    else if (centerX + TIP_W / 2 > vw - 12) left = vw - 12 - TIP_W / 2;

    setCoords({ top: r.top + window.scrollY - 8, left });
  }, []);

  const open = useCallback(() => { calcPosition(); setShow(true); }, [calcPosition]);
  const close = useCallback(() => setShow(false), []);

  useEffect(() => {
    if (!show) return;
    window.addEventListener("scroll", calcPosition, true);
    window.addEventListener("resize", calcPosition);
    return () => {
      window.removeEventListener("scroll", calcPosition, true);
      window.removeEventListener("resize", calcPosition);
    };
  }, [show, calcPosition]);

  const bubbleStyle: React.CSSProperties = isLight
    ? {
        position: "absolute",
        top: coords?.top ?? 0,
        left: coords?.left ?? 0,
        transform: "translate(-50%, -100%)",
        width: TIP_W,
        zIndex: 2147483647,
        background: "#ffffff",
        color: "#111827",
        border: "1px solid rgba(0,0,0,0.12)",
        boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
      }
    : {
        position: "absolute",
        top: coords?.top ?? 0,
        left: coords?.left ?? 0,
        transform: "translate(-50%, -100%)",
        width: TIP_W,
        zIndex: 2147483647,
        background: "#18182b",
        color: "#ffffff",
        border: "1px solid rgba(255,255,255,0.14)",
        boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
      };

  const caretStyle: React.CSSProperties = {
    borderTopColor: isLight ? "#ffffff" : "#18182b",
  };

  return (
    <span className="relative inline-flex" onMouseEnter={open} onMouseLeave={close}>
      <span
        ref={triggerRef}
        className="tooltip-trigger w-5 h-5 rounded-full border flex items-center justify-center text-[11px] font-bold cursor-help transition ml-1 select-none"
      >
        ?
      </span>

      {show && coords && createPortal(
        <span
          role="tooltip"
          style={bubbleStyle}
          className="rounded-xl p-3.5 leading-relaxed pointer-events-none font-medium text-xs"
        >
          <span style={{ color: isLight ? "#111827" : "#ffffff" }}>{content}</span>
          <span
            className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent"
            style={caretStyle}
          />
        </span>,
        document.body
      )}
    </span>
  );
}
