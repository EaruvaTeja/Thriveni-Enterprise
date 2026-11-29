"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Tabs } from "@/components/ui/tabs";
import { CallBox } from "./call-box";
import { ContourMap } from "./contour-map";
import { HouseStage } from "./house-stage";
import { Header } from "@/components/layout/header";
import { ClickRing } from "@/components/effects/click-ring";
import { LayerKey, LAYER_INFOS, KEYS } from "@/lib/iso";

export const Hero: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<LayerKey>("cons");
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveLayer((prev) => {
        const idx = KEYS.indexOf(prev);
        return KEYS[(idx + 1) % KEYS.length];
      });
    }, 5200);

    return () => clearInterval(interval);
  }, [isPaused]);

  const [step, setStep] = useState(0);
  useEffect(() => {
    if (isPaused) return;
    const stepInterval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(stepInterval);
  }, [isPaused]);

  const tabItems = KEYS.map((k) => ({
    id: k,
    label: LAYER_INFOS[k][0],
  }));

  const stepsList = [
    "Tell us what you need",
    "Site visit or call",
    "Clear written quote",
    "Build and support",
  ];

  return (
    <section className="relative isolation-isolate min-h-[100svh] flex flex-col overflow-hidden border-b border-[var(--line)] bg-[var(--bg)]" id="home">
      <ContourMap />
      <ClickRing />
      <Header />

      <div className="flex-1 flex flex-col justify-center max-w-[1360px] w-full mx-auto px-4 md:px-10 pt-8 pb-32">
        <div className="max-w-[42rem]">
          <h1 className="font-bricolage font-bold text-[clamp(3.4rem,8.6vw,7.6rem)] leading-[0.93] tracking-[-0.05em] text-[var(--ink)]">
            <span className="block">Build well.</span>
            <span className="block">Use the sun.</span>
          </h1>

          <p className="mt-6 font-instrument text-[clamp(1.1rem,1.6vw,1.3rem)] leading-normal text-[var(--soft)] max-w-[30em]">
            Rooftop solar, home construction and AutoCAD drawings from one Hyderabad team. Tally accounting and websites too.
          </p>

          <div className="flex flex-wrap gap-3 mt-8">
            <Link href="#contact" className={buttonVariants({ variant: "primary" })}>
              Get a free quote
            </Link>
            <Link href="https://wa.me/919704618853" target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "secondary" })}>
              WhatsApp us
            </Link>
          </div>

          <CallBox />
        </div>
      </div>

      <div className="absolute top-[92px] right-0 w-[56%] bottom-[150px] pointer-events-auto hidden md:block">
        <HouseStage
          activeLayer={activeLayer}
          onSelectLayer={(k) => {
            setActiveLayer(k);
            setIsPaused(true);
          }}
          isPaused={isPaused}
          onTogglePause={() => setIsPaused(!isPaused)}
        />
      </div>

      <div className="absolute right-4 md:right-10 bottom-[74px] w-full md:w-[min(640px,54%)] z-20 px-4 md:px-0">
        <p className="mb-2.5 flex flex-wrap items-baseline gap-1 md:gap-2.5 text-[0.92rem] text-[var(--soft)] leading-snug min-h-[1.5em]">
          <strong className="font-semibold text-[0.95rem] text-[var(--ink)]">
            {LAYER_INFOS[activeLayer][0]}
          </strong>
          <span>{LAYER_INFOS[activeLayer][1]}</span>
        </p>

        <Tabs
          tabs={tabItems}
          activeTab={activeLayer}
          onChange={(id) => {
            setActiveLayer(id as LayerKey);
            setIsPaused(true);
          }}
        />
      </div>

      <div className="relative border-t border-[var(--line)] bg-[rgba(235,238,232,0.9)] z-10" id="steps">
        <div
          className="absolute left-0 -top-[1.5px] h-[2px] bg-[var(--green)] transition-[width] duration-800 ease-out"
          style={{ width: `${(step + 1) * 25}%` }}
        />
        <ol className="max-w-[1360px] mx-auto px-4 md:px-10 py-3 grid grid-cols-4 gap-2 md:gap-4 list-none" aria-label="How a job works">
          {stepsList.map((st, i) => (
            <li
              key={st}
              onMouseEnter={() => setStep(i)}
              className={`flex flex-col items-start gap-1.5 cursor-pointer ${
                i === step ? "text-[var(--ink)]" : "text-[var(--soft)]"
              }`}
            >
              <b
                className={`w-5.5 h-5.5 rounded-full border text-[11px] font-mono leading-5 text-center transition-colors duration-300 ${
                  i === step
                    ? "bg-[var(--ink)] border-[var(--ink)] text-[var(--white)]"
                    : i < step
                    ? "bg-[#D9F0E1] border-[var(--green)] text-[var(--ink)]"
                    : "bg-[var(--bg)] border-[rgba(15,29,24,0.28)] text-[var(--soft)]"
                }`}
              >
                {i + 1}
              </b>
              <span className="text-[0.76rem] md:text-[0.9rem] leading-tight font-instrument">{st}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
