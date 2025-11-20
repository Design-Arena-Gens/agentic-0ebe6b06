"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLongLeftIcon,
  ArrowLongRightIcon,
  PauseCircleIcon,
  PlayCircleIcon
} from "@heroicons/react/24/solid";
import { slides, type SlideContent } from "@/lib/slides";
import SlideView from "./SlideView";
import classNames from "classnames";

const AUTO_ADVANCE_MS = 20000;

export default function SlideDeck() {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const activeSlide = slides[index];
  const progress = useMemo(
    () => Math.round(((index + 1) / slides.length) * 100),
    [index]
  );

  const goTo = useCallback(
    (next: number) => {
      setIndex((current) => {
        if (next < 0) {
          return 0;
        }
        if (next >= slides.length) {
          return slides.length - 1;
        }
        return next;
      });
    },
    [setIndex]
  );

  const goNext = useCallback(() => goTo(index + 1), [goTo, index]);
  const goPrev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (!isPlaying) {
      return;
    }
    const timer = setInterval(() => {
      setIndex((current) => {
        if (current >= slides.length - 1) {
          return 0;
        }
        return current + 1;
      });
    }, AUTO_ADVANCE_MS);

    return () => clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === " ") {
        event.preventDefault();
        goNext();
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNext, goPrev]);

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <header className="flex items-center justify-between border-b border-white/10 px-8 py-6">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-brand-300">
            Trainer Orientation
          </p>
          <h1 className="mt-1 text-2xl font-semibold">
            Trainer Orientation Deck
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-brand-200">
            {progress}% Complete
          </span>
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:border-brand-400 hover:bg-brand-500/20"
          >
            {isPlaying ? (
              <>
                <PauseCircleIcon className="h-5 w-5" />
                Pause
              </>
            ) : (
              <>
                <PlayCircleIcon className="h-5 w-5" />
                Auto Play
              </>
            )}
          </button>
        </div>
      </header>

      <main className="relative isolate flex flex-1 items-center justify-center overflow-hidden p-8">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.12),_transparent_55%)]" />
        <div className="relative flex h-full w-full max-w-6xl flex-col rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-0.5 shadow-[0_20px_60px_rgba(15,23,42,0.5)] backdrop-blur">
          <div className="flex h-2 w-full overflow-hidden rounded-t-[24px]">
            {slides.map((slide, slideIndex) => (
              <div
                key={slide.id}
                className={classNames(
                  "h-full transition-all",
                  slideIndex <= index ? "bg-brand-400" : "bg-white/10"
                )}
                style={{ width: `${100 / slides.length}%` }}
              />
            ))}
          </div>
          <div className="relative flex flex-1 flex-col overflow-hidden rounded-[22px] bg-slate-950/70 p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="flex h-full flex-col"
              >
                <SlideView slide={activeSlide} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="absolute bottom-12 right-16 flex items-center gap-4 text-sm text-slate-300">
          <kbd className="rounded-md border border-white/10 bg-white/10 px-2 py-1">
            ←
          </kbd>
          <span>Prev</span>
          <kbd className="rounded-md border border-white/10 bg-white/10 px-2 py-1">
            →
          </kbd>
          <span>Next</span>
          <kbd className="rounded-md border border-white/10 bg-white/10 px-2 py-1">
            Space
          </kbd>
          <span>Advance</span>
        </div>
      </main>

      <footer className="flex items-center justify-between border-t border-white/10 px-8 py-6 text-sm text-slate-400">
        <p>
          Slide {index + 1} of {slides.length}
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:border-brand-400 hover:bg-brand-500/20 disabled:opacity-40"
            disabled={index === 0}
          >
            <ArrowLongLeftIcon className="h-5 w-5" />
            Previous
          </button>
          <button
            type="button"
            onClick={goNext}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-brand-500/20 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-500/40 disabled:opacity-40"
            disabled={index === slides.length - 1}
          >
            Next
            <ArrowLongRightIcon className="h-5 w-5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
