"use client";

import { useState } from "react";

interface WrappedSlide {
  step: string;
  title: string;
  tag: string;
  headline: string;
  detail: string;
  metrics: { label: string; value: string }[];
  bars?: { name: string; pct: number }[];
}

const SLIDES: WrappedSlide[] = [
  {
    step: "01",
    title: "Your year in numbers",
    tag: "Slide 01 · Intro",
    headline: "1,482 tracks across 3 apps",
    detail:
      "Unified into one timeline after ISRC, MusicBrainz, and fuzzy title-artist-duration deduplication.",
    metrics: [
      { label: "Total plays", value: "8,940" },
      { label: "Unique artists", value: "612" },
    ],
  },
  {
    step: "02",
    title: "Total minutes & days",
    tag: "Slide 02 · Time Listened",
    headline: "41,280 minutes listened",
    detail:
      "That's 28.6 full days of music—combining work streams, car rides, and late-night sessions.",
    metrics: [
      { label: "Days non-stop", value: "28.6d" },
      { label: "Longest streak", value: "47 days" },
    ],
  },
  {
    step: "03",
    title: "Top artist",
    tag: "Slide 03 · #1 Artist",
    headline: "Unified across every source",
    detail:
      "Your true #1 artist even when half your plays happened on YouTube Music and half on Spotify.",
    metrics: [
      { label: "Combined plays", value: "684" },
      { label: "Platform share", value: "3 sources" },
    ],
  },
  {
    step: "04",
    title: "Top 5 tracks",
    tag: "Slide 04 · Top 5 Tracks",
    headline: "Cross-platform rankings",
    detail:
      "Same song played on Apple Music at home and Spotify at work? Merged into one accurate play count.",
    metrics: [
      { label: "Match accuracy", value: "95%+" },
      { label: "Duplicates merged", value: "318" },
    ],
  },
  {
    step: "05",
    title: "Top genres",
    tag: "Slide 05 · Genres",
    headline: "Your sound palette",
    detail:
      "Genre tags reconciled across platforms so live DJ sets and album listens tell one story.",
    metrics: [
      { label: "Top genre", value: "Electronic" },
      { label: "Genres explored", value: "19" },
    ],
  },
  {
    step: "06",
    title: "Where you listen",
    tag: "Slide 06 · Platform Split",
    headline: "62% Spotify · 30% YouTube",
    detail:
      "See exactly where your listening happens across desktop, commute, and home setups.",
    metrics: [
      { label: "Connected sources", value: "3" },
      { label: "Primary source", value: "62%" },
    ],
    bars: [
      { name: "Spotify", pct: 62 },
      { name: "YouTube Music", pct: 30 },
      { name: "Apple Music", pct: 8 },
    ],
  },
  {
    step: "07",
    title: "Peak hour & busiest day",
    tag: "Slide 07 · Rhythm",
    headline: "10 PM · Friday nights",
    detail:
      "Pinpoints your peak listening hour, highest-volume calendar day, and longest consecutive streak.",
    metrics: [
      { label: "Peak hour", value: "22:00" },
      { label: "Busiest day", value: "Oct 18" },
    ],
  },
  {
    step: "08",
    title: "Discovery: new artists",
    tag: "Slide 08 · Discovery",
    headline: "144 new artists found",
    detail:
      "Tracks the exact date and platform where you first discovered your #1 artist of the year.",
    metrics: [
      { label: "New artists", value: "144" },
      { label: "First listen", value: "Feb 11" },
    ],
  },
  {
    step: "09",
    title: "Listening personality",
    tag: "Slide 09 · Mood & Personality",
    headline: "Night-owl explorer",
    detail:
      "Summarizes your listening personality and month-by-month shifts across the entire year.",
    metrics: [
      { label: "Peak mood", value: "High energy" },
      { label: "Top quarter", value: "Q4" },
    ],
  },
  {
    step: "10",
    title: "Summary card (shareable)",
    tag: "Slide 10 · Share & Export",
    headline: "Ready to post anywhere",
    detail:
      "Export crisp high-res cards for social sharing or download your full normalized history anytime.",
    metrics: [
      { label: "Card format", value: "9:16 & 1:1" },
      { label: "Data export", value: "JSON / CSV" },
    ],
  },
];

export function WrappedSlidesPreview() {
  const [activeIndex, setActiveIndex] = useState(5);
  const activeSlide = SLIDES[activeIndex];

  return (
    <section
      id="wrapped-story"
      aria-labelledby="story-heading"
      className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mb-10 max-w-2xl">
        <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.26em] text-cyan-200/80">
          03 · The 10-slide story
        </p>
        <h2
          id="story-heading"
          className="font-display text-[clamp(2.25rem,1rem+5vw,4.5rem)] font-black italic leading-[0.9] tracking-[-0.04em] text-white text-neon-heading"
        >
          swipe your whole year
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
          Mobile-first, full-screen story slides with a reduced-motion option
          and one-tap shareable summary cards. Select any slide to preview.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* 10-slide selector list */}
        <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-2 lg:col-span-7">
          {SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <li key={slide.step} className="flex">
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-all ${
                    isActive
                      ? "border-cyan-200/75 bg-white/[0.1] text-white shadow-[0_0_24px_rgba(56,130,255,0.28)]"
                      : "border-white/10 bg-black/50 text-zinc-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-bold ${
                      isActive ? "text-cyan-200" : "text-zinc-500"
                    }`}
                  >
                    {slide.step}
                  </span>
                  <span className="text-xs font-bold italic tracking-tight sm:text-sm">
                    {slide.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Preview story card */}
        <div className="neon-card relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-cyan-400/15 blur-3xl"
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
                {activeSlide.tag}
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                Sample preview
              </span>
            </div>

            <h3 className="mt-5 font-display text-[clamp(1.75rem,1rem+2.5vw,2.75rem)] font-black italic leading-[0.95] tracking-[-0.03em] text-white text-neon-sm">
              {activeSlide.headline}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {activeSlide.detail}
            </p>

            {activeSlide.bars && (
              <dl className="mt-6 space-y-3">
                {activeSlide.bars.map((bar) => (
                  <div key={bar.name}>
                    <div className="mb-1 flex justify-between text-xs font-medium">
                      <dt className="text-zinc-200">{bar.name}</dt>
                      <dd className="font-mono text-cyan-200">{bar.pct}%</dd>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-blue-500 shadow-[0_0_12px_rgba(153,230,255,0.6)]"
                        style={{ width: `${bar.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <dl className="relative z-10 mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
            {activeSlide.metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="text-xs text-zinc-400">{metric.label}</dt>
                <dd className="mt-1 font-display text-2xl font-black italic text-white text-neon-sm">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
