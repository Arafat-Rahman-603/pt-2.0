"use client";
import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
  useInView,
} from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import SplitText from "@/components/ui/SplitText";
import TiltCard from "@/components/ui/TiltCard";
import { useIsDesktop } from "@/hooks/useMediaQuery";
import { cn, hexToRgb, isExternal } from "@/lib/utils";

const STATUS_STYLES = {
  Completed: "border-emerald-400/50 bg-[#041a12]/80 text-emerald-200",
  "In Progress": "border-amber-400/50 bg-[#1f1404]/80 text-amber-200",
  Experimental: "border-violet-400/50 bg-[#160b29]/80 text-violet-200",
};

function clamp01(t) {
  return Math.max(0, Math.min(1, t));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function ProjectCard({ project, index, total, className, zoomOnScroll = false, eager = false, compact = false, useTilt = true }) {
  const liveExternal = isExternal(project.live);
  const statusClass = STATUS_STYLES[project.status] ?? "border-cyan-400/50 bg-[#061822]/80 text-cyan-200";
  const visibleTech = compact ? project.tech.slice(0, 6) : project.tech;
  const extraTech = compact ? Math.max(0, project.tech.length - visibleTech.length) : 0;

  const cardBody = (
    <article
      className={cn(
        "glass group flex h-full flex-col overflow-hidden rounded-3xl border-white/10 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.88)] transition-colors duration-300 hover:border-white/25",
        compact && "bg-[#060b18]/92"
      )}
    >
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden">
        <Image
          src={project.image}
          alt={`${project.title} — screenshot`}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes={compact ? "(min-width: 1280px) 432px, (min-width: 1024px) 384px, 100vw" : "(min-width: 640px) 50vw, 100vw"}
          className={cn(
            "object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105",
            zoomOnScroll && "sd-zoom"
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060b18] via-transparent to-transparent" />
        {project.status && (
          <span
            className={cn(
              "absolute left-3 top-3 rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] backdrop-blur",
              !compact && "sm:left-4 sm:top-4",
              statusClass
            )}
          >
            {project.status}
          </span>
        )}
        <span
          className={cn(
            "absolute right-3 top-3 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[10px] text-gray-200 backdrop-blur",
            !compact && "sm:right-4 sm:top-4 sm:text-[11px]"
          )}
        >
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
          style={{ background: project.accent }}
        />
      </div>

      <div className={cn("flex flex-1 flex-col", compact ? "p-4 xl:p-5" : "p-5 sm:p-6 md:p-7")}>
        {project.category && (
          <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.16em] text-cyan-300/85 sm:text-[11px]">
            {project.category}
          </p>
        )}
        <h3 className={cn("font-display font-semibold text-white", compact ? "text-lg xl:text-xl" : "text-xl sm:text-2xl")}>
          {project.title}
        </h3>
        <p
          className={cn(
            "mt-1.5 text-gray-400",
            compact ? "line-clamp-2 text-xs leading-relaxed xl:text-[13px]" : "mt-2 line-clamp-3 text-sm leading-relaxed"
          )}
        >
          {project.description}
        </p>

        <ul className={cn("flex flex-wrap gap-1.5", compact ? "mt-3" : "mt-4")}>
          {visibleTech.map((t) => (
            <li
              key={t}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-gray-300 sm:text-[11px]"
            >
              {t}
            </li>
          ))}
          {extraTech > 0 && (
            <li className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-gray-400 sm:text-[11px]">
              +{extraTech}
            </li>
          )}
        </ul>

        {(project.live || project.code) && (
          <div className={cn("mt-auto flex flex-wrap gap-2.5", compact ? "pt-4" : "pt-6 sm:gap-3")}>
            {project.live && (
              <a
                href={project.live}
                target={liveExternal ? "_blank" : undefined}
                rel={liveExternal ? "noopener noreferrer" : undefined}
                data-cursor="hover"
                className={cn(
                  "group/btn inline-flex min-w-[6.5rem] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3.5 font-semibold text-black transition-colors hover:bg-cyan-300",
                  compact ? "py-2 text-xs" : "py-2.5 text-xs sm:px-4 sm:text-sm"
                )}
              >
                Live Demo <span className="sr-only">of {project.title}</span>
                <ArrowUpRight className="size-3.5 shrink-0 transition-transform group-hover/btn:rotate-45 sm:size-4" aria-hidden="true" />
              </a>
            )}
            {project.code && (
              <a
                href={project.code}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className={cn(
                  "inline-flex min-w-[6.5rem] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 px-3.5 text-gray-200 transition-colors hover:border-white/40 hover:bg-white/5",
                  compact ? "py-2 text-xs" : "py-2.5 text-xs sm:px-4 sm:text-sm"
                )}
              >
                <Github className="size-3.5 shrink-0 sm:size-4" aria-hidden="true" />
                Code <span className="sr-only">of {project.title}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );

  if (!useTilt) {
    return <div className={cn("h-full rounded-3xl", className)}>{cardBody}</div>;
  }

  return (
    <TiltCard max={6} accent={hexToRgb(project.accent)} className={cn("h-full rounded-3xl", className)}>
      {cardBody}
    </TiltCard>
  );
}

/* ── Desktop: Continuous Exponential 3D Z-Depth Fly-Through ── */
const Y_LANES = [-2.6, 2.2, -1.2, 2.6];

function TunnelCard({ project, index, total, progress, center, span, eager }) {
  const side = index % 2 === 0 ? -1 : 1;
  const yWorld = Y_LANES[index % Y_LANES.length];
  const c = center;
  const s = span;
  const rgb = hexToRgb(project.accent);

  const depthOf = (v) => (v - c) / s;
  const scaleOf = (u) => Math.exp(Math.max(-3.4, Math.min(1.0, u)) * 0.68);

  const scale = useTransform(progress, (v) => scaleOf(depthOf(v)));
  const xVw = useTransform(progress, (v) => side * 21.5 * scaleOf(depthOf(v)));
  const yVh = useTransform(progress, (v) => {
    const u = depthOf(v);
    const sc = scaleOf(u);
    return yWorld * Math.max(0, 1 - sc * 0.85) - Math.max(0, u) * 3.5;
  });
  const rotateY = useTransform(progress, (v) => {
    const sc = scaleOf(depthOf(v));
    return -side * Math.max(-3.5, Math.min(13, 12 * (1 - sc)));
  });
  const opacity = useTransform(progress, (v) => {
    const u = depthOf(v);
    const fadeIn = smoothstep(-3.1, -1.3, u);
    const fadeOut = 1 - smoothstep(0.24, 0.84, u);
    return fadeIn * fadeOut;
  });
  const dimOpacity = useTransform(progress, (v) => {
    const u = depthOf(v);
    if (u < 0) return Math.min(0.86, Math.pow(Math.min(1, -u / 2.6), 1.35) * 0.86);
    return smoothstep(0.35, 0.85, u) * 0.35;
  });
  const haloOpacity = useTransform(progress, (v) => {
    const u = depthOf(v);
    return smoothstep(-1.1, 0, u) * (1 - smoothstep(0.15, 0.75, u)) * 0.45;
  });
  const pointerEvents = useTransform(progress, (v) => {
    const u = depthOf(v);
    return u >= -0.52 && u <= 0.38 ? "auto" : "none";
  });
  const visibility = useTransform(progress, (v) => {
    const u = depthOf(v);
    return u >= -3.15 && u <= 0.9 ? "visible" : "hidden";
  });

  const transformX = useMotionTemplate`${xVw}vw`;
  const transformY = useMotionTemplate`${yVh}vh`;

  return (
    <motion.div
      style={{
        x: transformX,
        y: transformY,
        scale,
        rotateY,
        opacity,
        pointerEvents,
        visibility,
        zIndex: total - index + 10,
        transformPerspective: 1200,
      }}
      className="absolute left-1/2 top-1/2 w-[clamp(20rem,28vw,27rem)] -translate-x-1/2 -translate-y-1/2 will-change-transform"
    >
      {/* Subtle focal accent halo */}
      <motion.div
        aria-hidden="true"
        style={{
          opacity: haloOpacity,
          background: `radial-gradient(circle, rgba(${rgb}, 0.36), transparent 68%)`,
        }}
        className="pointer-events-none absolute -inset-10 -z-10 rounded-full blur-3xl"
      />
      <div className="relative rounded-3xl">
        <ProjectCard project={project} index={index} total={total} eager={eager} compact useTilt={false} />
        {/* Smooth atmospheric depth veil */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: dimOpacity }}
          className="pointer-events-none absolute inset-0 rounded-3xl bg-[#030712]"
        />
      </div>
    </motion.div>
  );
}

function FlyThroughProjects({ data }) {
  const section = useRef(null);
  const nearViewport = useInView(section, { once: true, margin: "1200px 0px" });
  const total = data.items.length;
  const firstCenter = 0.14;
  const lastCenter = 0.86;
  const span = (lastCenter - firstCenter) / Math.max(1, total - 1);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.25,
    restDelta: 0.0002,
  });

  // Clean intro recedes smoothly to zero so the dark stage stays uncluttered
  const introOpacity = useTransform(smooth, [0, 0.06, 0.12], [1, 0.45, 0]);
  const introScale = useTransform(smooth, [0, 0.12], [1, 0.82]);
  const introVisibility = useTransform(smooth, (v) => (v > 0.14 ? "hidden" : "visible"));

  // Closing CTA glides softly out of the vanishing point
  const outroOpacity = useTransform(smooth, [0.88, 0.95, 1], [0, 0.9, 1]);
  const outroScale = useTransform(smooth, [0.88, 0.98], [0.92, 1]);
  const outroPointer = useTransform(smooth, (v) => (v >= 0.91 ? "auto" : "none"));

  return (
    <section id="projects" ref={section} className="relative" style={{ height: `calc(100dvh + ${total * 56}vh)` }}>
      <div className="sticky top-0 flex h-dvh flex-col justify-center overflow-hidden">
        {/* Ambient vanishing-point depth glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.11),rgba(129,140,248,0.06)_45%,transparent_72%)] blur-2xl"
        />
        <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0 opacity-40" />

        {/* Intro centerpiece */}
        <motion.div
          style={{ opacity: introOpacity, scale: introScale, visibility: introVisibility }}
          className="pointer-events-none absolute left-1/2 top-1/2 z-[2] w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 px-6 text-center"
        >
          <p className="mb-4 font-display text-xs uppercase tracking-[0.34em] text-cyan-300/90">{data.eyebrow}</p>
          <SplitText
            as="h2"
            text={`${data.title} ${data.highlight}`}
            highlight={data.highlight.split(" ")}
            className="block font-display text-[clamp(3rem,2rem+4vw,5.25rem)] font-bold leading-[0.95] tracking-tight text-white"
          />
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-gray-400 lg:text-lg">{data.subtitle}</p>
        </motion.div>

        {/* Continuous 3D Z-Depth flying cards */}
        <div className="relative h-full w-full" style={{ perspective: "1200px" }}>
          {data.items.map((p, i) => (
            <TunnelCard
              key={p.slug}
              project={p}
              index={i}
              total={total}
              progress={smooth}
              center={firstCenter + i * span}
              span={span}
              eager={nearViewport}
            />
          ))}
        </div>

        {/* Closing centerpiece CTA */}
        <motion.div
          style={{ opacity: outroOpacity, scale: outroScale, pointerEvents: outroPointer }}
          className="absolute left-1/2 top-1/2 z-[40] w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 px-6 text-center"
        >
          <p className="mb-4 font-display text-xs uppercase tracking-[0.32em] text-cyan-300/90">
            {total} Featured & Selected Builds
          </p>
          <h3 className="font-display text-[clamp(2.25rem,1.4rem+3.2vw,4rem)] font-bold leading-[1.05] tracking-tight text-white">
            Have a project <span className="text-gradient">in mind?</span>
          </h3>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-gray-400 lg:text-base">
            Let&apos;s turn your next web app, AI integration, or automation workflow into a real product.
          </p>
          <a
            href="#contact"
            data-cursor="hover"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_40px_-10px_rgba(34,211,238,0.65)] transition-transform hover:scale-105"
          >
            Start a Conversation
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* ── Mobile / tablet / reduced motion: depth-zoom grid ─────── */
function GridProjects({ data }) {
  const total = data.items.length;
  return (
    <section id="projects" className="section-pad relative">
      <div className="container-x">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} subtitle={data.subtitle} />
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
          {data.items.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, scale: 0.94, y: 32 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: (i % 2) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <ProjectCard project={p} index={i} total={total} zoomOnScroll />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Projects({ data }) {
  const isDesktop = useIsDesktop();
  const reduce = useReducedMotion();
  return isDesktop && !reduce ? <FlyThroughProjects data={data} /> : <GridProjects data={data} />;
}
