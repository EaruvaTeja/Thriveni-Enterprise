"use client";

import React, { useEffect, useState } from "react";
import { LayerKey, AllLayerKey, STACK } from "@/lib/iso";

export interface HouseStageProps {
  activeLayer: LayerKey;
  onSelectLayer: (key: LayerKey) => void;
  isPaused: boolean;
  onTogglePause: () => void;
}

export const HouseStage: React.FC<HouseStageProps> = ({
  activeLayer,
  onSelectLayer,
  isPaused,
  onTogglePause,
}) => {
  const [reduceMotion, setReduceMotion] = useState(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    }
    return false;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion:reduce)");
    const handler = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  const getLayerTransform = (key: AllLayerKey) => {
    const ai = STACK.indexOf(activeLayer);
    const j = STACK.indexOf(key as LayerKey);
    const isAboveSelected = ai >= 0 && j > ai;

    if (key === "web") {
      return activeLayer === "web" ? "translateY(-30px)" : "translateY(-6px)";
    }
    if (key === "sun") {
      return activeLayer === "solar" ? "translateY(-30px)" : "translateY(-6px)";
    }

    if (j >= 0) {
      const ty = -j * 20 - (isAboveSelected ? 50 : 0);
      return `translateY(${ty}px)`;
    }
    return "translateY(0px)";
  };

  const isSelected = (key: AllLayerKey) => {
    if (key === "sun") return activeLayer === "solar";
    return activeLayer === key;
  };

  const isDimmed = (key: AllLayerKey) => {
    if (key === "sun") return activeLayer !== "solar";
    return activeLayer !== key;
  };

  return (
    <div className="relative w-full h-full" id="stagebox">
      <svg
        id="house"
        viewBox="0 0 760 560"
        role="img"
        aria-label="Exploded isometric house: accounts, drawings, construction and solar layers, with a website floating beside it"
        className={`block w-full h-full overflow-visible ${reduceMotion || isPaused ? "nomo" : ""}`}
      >
        <defs>
          <style>{`
            #house polygon, #house polyline { stroke: var(--edge); stroke-width: 1.15; stroke-linejoin: round; stroke-linecap: round; transition: fill 0.35s; }
            #house .t { fill: #F8FAF5; }
            #house .a { fill: #E6EBE2; }
            #house .b { fill: #DAE1D7; }
            #house .win { fill: #DEE6DF; }
            #house .pv { fill: #8AA297; }
            #house .door { fill: #6C8377; }
            #house .ln, #house .pl, #house .wl { fill: none; }
            #house .ln { opacity: 0.65; stroke-width: 1; }
            #house .pl { stroke: #D3E0D8; stroke-width: 1; }
            #house .wl { stroke-width: 2; }
            #house .dot { fill: var(--bg); stroke: var(--edge); stroke-width: 1; }
            #house .sun { fill: var(--sun); stroke: var(--edge); stroke-width: 1.15; }
            #house .hit { fill: transparent; stroke: none; cursor: pointer; }
            #house .tx { font-family: var(--font-mono); fill: var(--edge); }
            #house .lbl { stroke: var(--edge); stroke-width: 1; stroke-dasharray: 3 3; }
            #house .dotl { fill: var(--bg); stroke: var(--edge); stroke-width: 1.2; stroke-dasharray: none; transition: fill 0.3s; }
            #house .lb { font: 500 12px var(--font-mono); fill: var(--soft); transition: fill 0.2s; paint-order: stroke; stroke: var(--bg); stroke-width: 4px; }
            #house .ly { cursor: pointer; transition: transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.35s; }
            #house .ly.dim { opacity: 0.56; }
            #house .ly.on polygon, #house .ly.on polyline:not(.pl) { stroke: #2F4A3E; }
            #house .ly.on .t { fill: #E3F3E8; }
            #house .ly.on .a { fill: #C7E8D2; }
            #house .ly.on .b { fill: #AADBBB; }
            #house .ly.on .win { fill: #F6FBF7; }
            #house .ly.on .pv { fill: #6BAA89; }
            #house .ly.on .door { fill: #4F7563; }
            #house .ly.on .dotl { fill: var(--green); }
            #house .ly.on .lb { fill: var(--ink); }
            #house .ly[data-k=web] .in, #house .ly[data-k=sun] .in { animation: bob 5s ease-in-out infinite; }
            #house.nomo .in { animation: none !important; }
            @keyframes bob { 50% { transform: translateY(-7px); } }
          `}</style>
        </defs>

        {/* Websites Layer */}
        <g
          className={`ly ${isSelected("web") ? "on" : ""} ${isDimmed("web") ? "dim" : ""}`}
          data-k="web"
          style={{ transform: getLayerTransform("web") }}
          onClick={() => onSelectLayer("web")}
        >
          <g className="in">
            <line x1={422.3} y1={279.0} x2={452.3} y2={279.0} className="lbl" />
            <circle cx={422.3} cy={279.0} r={3.5} className="dotl lbl" />
            <text x={460.3} y={283.0} className="lb">
              Websites
            </text>
            <polygon points="307.7,219.0 420.5,153.8 420.5,193.8 307.7,259.0" className="t" />
            <polygon points="420.5,153.8 420.5,193.8 420.5,233.8 420.5,193.8" className="b" />
          </g>
        </g>

        {/* Sun Layer (belongs to Solar) */}
        <g
          className={`ly ${isSelected("sun") ? "on" : ""} ${isDimmed("sun") ? "dim" : ""}`}
          data-k="sun"
          style={{ transform: getLayerTransform("sun") }}
          onClick={() => onSelectLayer("solar")}
        >
          <g className="in">
            <circle cx={362.5} cy={118.0} r={12} className="sun" />
            <circle cx={362.5} cy={118.0} r={30} className="hit" />
          </g>
        </g>

        {/* Accounts Layer */}
        <g
          className={`ly ${isSelected("acc") ? "on" : ""} ${isDimmed("acc") ? "dim" : ""}`}
          data-k="acc"
          style={{ transform: getLayerTransform("acc") }}
          onClick={() => onSelectLayer("acc")}
        >
          <g className="in">
            <line x1={364.5} y1={430.0} x2={394.5} y2={430.0} className="lbl" />
            <circle cx={364.5} cy={430.0} r={3.5} className="dotl lbl" />
            <text x={402.5} y={434.0} className="lb">
              Accounts
            </text>
            <polygon points="330.0,430.0 408.8,384.5 330.0,339.0 251.2,384.5" className="t" />
            <polygon points="408.8,384.5 330.0,430.0 330.0,438.5 408.8,393.0" className="a" />
            <polygon points="251.2,384.5 330.0,430.0 330.0,438.5 251.2,393.0" className="b" />
          </g>
        </g>

        {/* Drawings Layer */}
        <g
          className={`ly ${isSelected("plan") ? "on" : ""} ${isDimmed("plan") ? "dim" : ""}`}
          data-k="plan"
          style={{ transform: getLayerTransform("plan") }}
          onClick={() => onSelectLayer("plan")}
        >
          <g className="in">
            <line x1={367.2} y1={390.8} x2={397.2} y2={390.8} className="lbl" />
            <circle cx={367.2} cy={390.8} r={3.5} className="dotl lbl" />
            <text x={405.2} y={394.8} className="lb">
              Drawings
            </text>
            <polygon points="330.0,391.2 405.1,347.8 330.0,304.4 254.9,347.8" className="t" />
          </g>
        </g>

        {/* Construction Layer */}
        <g
          className={`ly ${isSelected("cons") ? "on" : ""} ${isDimmed("cons") ? "dim" : ""}`}
          data-k="cons"
          style={{ transform: getLayerTransform("cons") }}
          onClick={() => onSelectLayer("cons")}
        >
          <g className="in">
            <line x1={374.1} y1={304.0} x2={404.1} y2={304.0} className="lbl" />
            <circle cx={374.1} cy={304.0} r={3.5} className="dotl lbl" />
            <text x={412.1} y={308.0} className="lb">
              Construction
            </text>
            <polygon points="330.0,348.0 397.7,308.9 330.0,269.8 262.3,308.9" className="t" />
            <polygon points="397.7,308.9 330.0,348.0 330.0,268.0 397.7,228.9" className="a" />
            <polygon points="262.3,308.9 330.0,348.0 330.0,268.0 262.3,228.9" className="b" />
          </g>
        </g>

        {/* Solar Layer */}
        <g
          className={`ly ${isSelected("solar") ? "on" : ""} ${isDimmed("solar") ? "dim" : ""}`}
          data-k="solar"
          style={{ transform: getLayerTransform("solar") }}
          onClick={() => onSelectLayer("solar")}
        >
          <g className="in">
            <line x1={370.0} y1={216.0} x2={400.0} y2={216.0} className="lbl" />
            <circle cx={370.0} cy={216.0} r={3.5} className="dotl lbl" />
            <text x={408.0} y={220.0} className="lb">
              Solar
            </text>
            <polygon points="330.0,260.0 392.5,223.9 330.0,187.8 267.5,223.9" className="t" />
          </g>
        </g>
      </svg>

      {/* Motion Toggle (Pause / Play) */}
      <button
        type="button"
        onClick={onTogglePause}
        aria-label={isPaused ? "Play animation" : "Pause animation"}
        className="absolute left-[calc(50%-100px)] sm:left-4 top-[440px] sm:top-[420px] inline-flex items-center h-10 px-2 bg-transparent border-0 cursor-pointer font-mono text-[13px] text-[var(--ink)] whitespace-nowrap z-10 group"
      >
        <span
          aria-hidden="true"
          className="w-2 h-2.5 mr-2 inline-block bg-[var(--ink)]"
          style={
            isPaused
              ? { clipPath: "polygon(0 0, 100% 50%, 0 100%)" }
              : {
                  backgroundImage:
                    "linear-gradient(90deg, var(--ink) 0 2.5px, transparent 2.5px 5.5px, var(--ink) 5.5px 8px)",
                }
          }
        />
        <span className="relative font-medium py-0.5 pb-1.5">
          <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[var(--green)]" />
          <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[var(--ink)] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
          {isPaused ? "Play" : "Pause"}
        </span>
      </button>
    </div>
  );
};
