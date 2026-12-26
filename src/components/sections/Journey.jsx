"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/** Shared chapter card visuals used for both sticky desktop and stacked mobile layouts. */
function ChapterContent({ chapter, total }) {
  return (
    <>
      {/* accent glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full opacity-40 blur-3xl sm:size-80"
        style={{ background: `radial-gradient(circle, ${chapter.accentFrom}, transparent 70%)` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 size-56 rounded-full opacity-25 blur-3xl sm:size-72"
        style={{ background: `radial-gradient(circle, ${chapter.accentTo}, transparent 70%)` }}
      />

      <div className="relative grid gap-5 md:grid-cols-[auto_1fr] md:items-center md:gap-9 lg:gap-11">
        <div className="flex items-center gap-4 md:flex-col md:items-start">
          <span
            className="font-display text-5xl font-bold leading-none text-transparent sm:text-6xl md:text-7xl lg:text-8xl"
            style={{ WebkitTextStroke: `1.5px ${chapter.accentFrom}` }}
            aria-hidden="true"
          >
            {String(chapter.id).padStart(2, "0")}
          </span>
          <span
            className="grid size-11 shrink-0 place-items-center rounded-2xl border sm:size-13"
            style={{
              background: `linear-gradient(135deg, ${chapter.accentFrom}26, ${chapter.accentTo}14)`,
              borderColor: `${chapter.accentFrom}40`,
              color: chapter.accentFrom,
            }}
          >
            <Icon name={chapter.icon} className="size-5 sm:size-6" />
          </span>
        </div>

        <div className="min-w-0">
          <p
            className="mb-1.5 font-display text-[11px] uppercase tracking-[0.26em] sm:mb-2 sm:text-xs sm:tracking-[0.3em]"
            style={{ color: chapter.kicker ? chapter.accentFrom : undefined }}
          >
            {chapter.kicker ? (
              `${String(chapter.id).padStart(2, "0")} / ${String(total).padStart(2, "0")} · ${chapter.kicker}`
            ) : (
              <span className="text-gray-500">Chapter {chapter.id} / {total}</span>
            )}
          </p>
          <h3 className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            {chapter.title}
          </h3>
          {chapter.subtitle && (
            <p className="mt-1 font-display text-xs font-medium tracking-wide text-cyan-200/90 sm:text-sm">
              {chapter.subtitle}
            </p>
          )}
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-gray-400 sm:mt-3 sm:text-[15px] md:text-base">
            {chapter.description}
          </p>
          {chapter.highlights?.length > 0 && (
            <ul className="mt-3 max-w-2xl space-y-1.5 text-xs leading-snug text-gray-300/90 sm:text-[13px]">
              {chapter.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 size-1.5 shrink-0 rounded-full"
                    style={{ background: chapter.accentFrom }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
          {chapter.tags?.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
              {chapter.tags.map((t) => (
                <li
                  key={t}
                  className="rounded-full border px-2.5 py-1 text-[11px] font-medium sm:px-3 sm:text-xs"
                  style={{
                    borderColor: `${chapter.accentFrom}40`,
                    color: chapter.accentFrom,
                    background: `${chapter.accentFrom}10`,
                  }}
                >
                  {t}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}

/**
 * Scroll-stacking chapter cards on tablet/desktop (md+).
 */
function StickyChapterCard({ chapter, index, total, progress }) {
  const targetScale = 1 - (total - index - 1) * 0.04;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const dim = useTransform(
    progress,
    [index / total, Math.min(1, (index + 1) / total)],
    [0, index === total - 1 ? 0 : 0.35]
  );

  const isLast = index === total - 1;
  return (
    <div
      className={
        isLast
          ? "sticky flex items-start justify-center pb-4"
          : "sticky flex min-h-[24rem] items-start justify-center md:h-[62dvh] lg:h-[66dvh]"
      }
      style={{ top: `calc(5.25rem + ${index * 14}px)` }}
    >
      <motion.article
        style={{ scale }}
        className="relative flex min-h-[21rem] w-full origin-top flex-col justify-center overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b1022]/90 p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:p-7 md:min-h-[23rem] md:p-8 lg:min-h-[24rem] lg:p-10"
      >
        <ChapterContent chapter={chapter} total={total} />
        {/* darken when covered by the next card */}
        <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-black" />
      </motion.article>
    </div>
  );
}

export default function Journey({ data }) {
  const container = useRef(null);
  const isTabletUp = useMediaQuery("(min-width: 768px)");
  const { scrollYProgress } = useScroll({ target: container, offset: ["start start", "end end"] });
  const total = data.chapters.length;

  return (
    <section id="journey" className="section-pad relative">
      <div className="container-x">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} subtitle={data.subtitle} />

        <div ref={container} className="relative mx-auto max-w-5xl">
          {isTabletUp ? (
            data.chapters.map((c, i) => (
              <StickyChapterCard key={c.id} chapter={c} index={i} total={total} progress={scrollYProgress} />
            ))
          ) : (
            <div className="space-y-5">
              {data.chapters.map((c, i) => (
                <Reveal key={c.id} delay={i * 0.05} y={32}>
                  <article className="relative w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0b1022]/90 p-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-7">
                    <ChapterContent chapter={c} total={total} />
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
