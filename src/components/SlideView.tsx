import { Fragment } from "react";
import classNames from "classnames";
import type { SlideContent } from "@/lib/slides";

function Eyebrow({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-400/40 bg-brand-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-brand-200">
      <span className="h-1 w-1 rounded-full bg-brand-300" />
      {text}
    </span>
  );
}

function SlideShell({
  slide,
  children,
  sidebar
}: {
  slide: SlideContent;
  children: React.ReactNode;
  sidebar?: React.ReactNode;
}) {
  return (
    <div className="grid h-full gap-12 md:grid-cols-[3fr_2fr]">
      <div className="flex flex-col gap-6">
        <Eyebrow text={slide.eyebrow} />
        <div className="space-y-4">
          {slide.title && (
            <h2 className="text-4xl font-semibold text-white md:text-5xl">
              {slide.title}
            </h2>
          )}
          {slide.subtitle && (
            <p className="text-lg text-slate-200">{slide.subtitle}</p>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-4 text-lg text-slate-200">
          {children}
        </div>
      </div>
      <div className="hidden flex-col gap-6 md:flex">
        {sidebar}
        {slide.highlight && (
          <div className="mt-auto rounded-2xl border border-brand-400/30 bg-brand-400/10 p-6 text-brand-100 shadow-[0_15px_40px_rgba(32,125,255,0.15)]">
            <h3 className="text-xs uppercase tracking-[0.4em] text-brand-200">
              Spotlight
            </h3>
            <p className="mt-2 text-base font-medium text-brand-50">
              {slide.highlight}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function BulletList({ items }: { items?: string[] }) {
  if (!items?.length) return null;
  return (
    <ul className="space-y-4 text-base text-slate-200">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className="mt-2 inline-block h-2 w-2 flex-none rounded-full bg-brand-300 shadow-[0_0_0_4px_rgba(32,125,255,0.15)]" />
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}

const layoutRenderers: Record<
  SlideContent["layout"],
  (slide: SlideContent) => React.ReactNode
> = {
  title: (slide) => (
    <div className="relative grid flex-1 place-items-center">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,_rgba(32,125,255,0.2),_transparent_65%)]" />
      <div className="flex max-w-3xl flex-col items-center gap-6 text-center">
        <Eyebrow text={slide.eyebrow ?? "trainer orientation"} />
        <h1 className="bg-gradient-to-br from-white via-brand-100 to-brand-400 bg-clip-text text-6xl font-bold text-transparent md:text-7xl">
          {slide.title}
        </h1>
        {slide.subtitle && (
          <p className="text-xl text-slate-200 md:text-2xl">{slide.subtitle}</p>
        )}
        {slide.highlight && (
          <div className="rounded-full border border-brand-300/40 bg-brand-300/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-brand-100">
            {slide.highlight}
          </div>
        )}
      </div>
    </div>
  ),
  agenda: (slide) => (
    <SlideShell slide={slide}>
      <BulletList items={slide.bullets} />
    </SlideShell>
  ),
  "two-column": (slide) => (
    <SlideShell
      slide={slide}
      sidebar={
        slide.visual ? (
          <div className="relative flex flex-1 items-center justify-center">
            <div className="absolute inset-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur" />
            <div className="relative flex flex-col items-center gap-4 rounded-3xl border border-brand-400/30 bg-slate-950/80 p-10 text-center">
              <span className="text-sm uppercase tracking-[0.3em] text-brand-200">
                Visual Cue
              </span>
              <span className="text-lg text-brand-50">
                Imagine: {slide.visual.replace("/images/", "").replace(".svg", "")}
              </span>
            </div>
          </div>
        ) : null
      }
    >
      {slide.description && (
        <p className="text-lg leading-relaxed text-slate-200">
          {slide.description}
        </p>
      )}
      <BulletList items={slide.bullets} />
    </SlideShell>
  ),
  timeline: (slide) => (
    <SlideShell slide={slide}>
      <ol className="space-y-6">
        {slide.steps?.map((step) => (
          <li
            key={step.label}
            className="group relative rounded-2xl border border-white/10 bg-white/5 px-6 py-4 transition hover:border-brand-400/40 hover:bg-brand-400/10"
          >
            <div className="flex items-start gap-4">
              <div className="mt-1 h-3 w-3 rounded-full border border-brand-300 bg-brand-400 shadow-[0_0_0_8px_rgba(32,125,255,0.15)]" />
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-brand-200">
                  {step.label}
                </p>
                <p className="mt-2 text-base text-slate-200">{step.detail}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </SlideShell>
  ),
  metrics: (slide) => (
    <SlideShell slide={slide}>
      {slide.statBlocks && (
        <div className="grid gap-6 md:grid-cols-3">
          {slide.statBlocks.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-brand-400/30 bg-gradient-to-br from-brand-500/30 via-brand-500/10 to-brand-500/40 p-6 shadow-[0_25px_50px_-12px_rgba(32,125,255,0.45)]"
            >
              <p className="text-xs uppercase tracking-[0.4em] text-brand-100">
                {stat.label}
              </p>
              <p className="mt-3 text-4xl font-bold text-white">{stat.value}</p>
              {stat.trend && (
                <p className="mt-3 text-sm text-brand-50">{stat.trend}</p>
              )}
            </div>
          ))}
        </div>
      )}
      {slide.description && (
        <p className="text-base text-slate-200">{slide.description}</p>
      )}
    </SlideShell>
  ),
  quote: (slide) => (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 text-center">
      <div className="relative">
        <div className="absolute -top-12 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-gradient-to-br from-brand-500/50 to-brand-300/20 blur-2xl" />
        <p className="text-4xl font-light leading-snug text-white md:text-5xl">
          “{slide.quote?.text}”
        </p>
      </div>
      <div className="text-brand-100">
        <p className="text-lg font-semibold">{slide.quote?.author}</p>
        {slide.quote?.role && (
          <p className="text-sm uppercase tracking-[0.3em] text-brand-200">
            {slide.quote.role}
          </p>
        )}
      </div>
    </div>
  ),
  checklist: (slide) => (
    <SlideShell slide={slide}>
      <div className="grid gap-4">
        {slide.checklist?.map((item) => (
          <label
            key={item.label}
            className="group flex gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 transition hover:border-brand-400/40 hover:bg-brand-400/10"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-brand-300 bg-slate-950 text-brand-200 transition group-hover:bg-brand-400 group-hover:text-white">
              ✓
            </span>
            <span>
              <span className="block text-base font-semibold text-white">
                {item.label}
              </span>
              {item.detail && (
                <span className="block text-sm text-slate-300">
                  {item.detail}
                </span>
              )}
            </span>
          </label>
        ))}
      </div>
    </SlideShell>
  ),
  "call-to-action": (slide) => (
    <SlideShell slide={slide}>
      {slide.description && (
        <p className="text-lg text-slate-200">{slide.description}</p>
      )}
      {slide.callToAction && (
        <a
          href={slide.callToAction.href}
          className="mt-8 inline-flex w-fit items-center justify-center gap-3 rounded-full bg-brand-500 px-8 py-3 text-lg font-semibold text-white shadow-[0_20px_40px_rgba(32,125,255,0.4)] transition hover:bg-brand-600"
        >
          {slide.callToAction.label}
        </a>
      )}
    </SlideShell>
  )
};

export default function SlideView({ slide }: { slide: SlideContent }) {
  const renderer = layoutRenderers[slide.layout];
  return (
    <div className="flex h-full flex-1 flex-col">
      <div className="flex h-full flex-1 flex-col">{renderer(slide)}</div>
      {slide.highlight && slide.layout === "title" && (
        <div className="mt-12 flex items-center justify-center">
          <div className="rounded-full border border-brand-400/20 bg-brand-400/10 px-6 py-2 text-sm font-semibold uppercase tracking-[0.4em] text-brand-100">
            {slide.highlight}
          </div>
        </div>
      )}
    </div>
  );
}
