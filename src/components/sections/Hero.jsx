"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import SplitText from "@/components/ui/SplitText";
import MagneticButton from "@/components/ui/MagneticButton";
import Counter from "@/components/ui/Counter";
import PortraitStage from "@/components/three/PortraitStage";

const EASE = [0.16, 1, 0.3, 1];

/** Typewriter that cycles through roles */
function RoleTyper({ roles }) {
  const [state, setState] = useState({ text: "", i: 0, del: false });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const { text, i, del } = state;
    const current = roles[i];
    let delay = del ? 45 : 95;
    let next;
    if (!del && text === current) {
      delay = 1400;
      next = { ...state, del: true };
    } else if (del && text === "") {
      delay = 250;
      next = { text: "", i: (i + 1) % roles.length, del: false };
    } else {
      next = { ...state, text: del ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1) };
    }
    const t = setTimeout(() => setState(next), delay);
    return () => clearTimeout(t);
  }, [state, roles, reduce]);

  return (
    <span className="inline-flex items-center">
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden="true">{reduce ? roles[0] : state.text}</span>
      <span aria-hidden="true" className="ml-1 inline-block h-[1em] w-[2px] animate-pulse bg-cyan-400" />
    </span>
  );
}

export default function Hero({ data }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-dvh items-center overflow-hidden px-4 pb-14 pt-24 sm:px-8 sm:pb-16 sm:pt-28 lg:px-16 lg:pb-20 lg:pt-24"
    >
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0" />

      <div className="container-x relative grid items-center gap-8 sm:gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6">
        {/* ── Copy ── */}
        <motion.div style={{ y: textY, opacity: textOpacity }} className="order-2 min-w-0 text-center lg:order-1 lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7, ease: EASE }}
            className="glass mb-6 inline-flex max-w-full items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] text-gray-300 sm:mb-7 sm:gap-2.5 sm:px-4 sm:text-xs"
          >
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            <span className="truncate">{data.badge}</span>
          </motion.div>

          <h1 className="font-display text-[clamp(1.95rem,1.1rem+3.2vw,4.25rem)] font-bold leading-[1.04] tracking-tight text-white">
            <SplitText
              text={data.greeting}
              animateOnMount
              delay={0.15}
              className="mb-2 block text-[0.38em] font-medium tracking-normal text-gray-400"
            />
            <SplitText
              text={data.headline || data.name}
              highlight={data.headlineHighlight || []}
              animateOnMount
              delay={0.28}
              className="block"
            />
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-4 min-h-[2.25rem] font-display text-base text-cyan-200/90 sm:mt-5 sm:min-h-[2.5rem] sm:text-lg md:text-2xl"
          >
            <RoleTyper roles={data.roles} />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease: EASE }}
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-400 sm:mt-6 sm:text-base md:text-lg lg:mx-0"
          >
            {data.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.8, ease: EASE }}
            className="mt-7 flex flex-wrap justify-center gap-3 sm:mt-9 sm:gap-4 lg:justify-start"
          >
            <MagneticButton href={data.primaryCta.href}>
              {data.primaryCta.label}
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href={data.secondaryCta.href} download={data.secondaryCta.download} variant="ghost">
              <Download className="size-4" aria-hidden="true" />
              {data.secondaryCta.label}
            </MagneticButton>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.15, duration: 0.8 }}
            className="mt-10 grid max-w-md grid-cols-3 gap-3 sm:mt-12 sm:gap-6 max-lg:mx-auto"
          >
            {data.stats.map((s) => (
              <div key={s.label} className="min-w-0 border-l border-white/10 pl-3 text-left sm:pl-4">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </dd>
                <dd aria-hidden="true" className="mt-1 break-words text-[10px] uppercase leading-snug tracking-[0.1em] text-gray-500 sm:text-[11px] sm:tracking-[0.18em]">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* ── 3D Portrait ── */}
        <motion.div
          style={{ y: portraitY, scale: portraitScale }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE }}
          className="order-1 min-w-0 lg:order-2"
        >
          <PortraitStage
            portrait={data.portrait}
            className="mx-auto aspect-[4/5] w-full max-w-[16rem] sm:max-w-[21rem] md:max-w-[24rem] lg:max-w-[34rem]"
          />
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#journey"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gray-500 hover:text-cyan-300 xl:flex [@media(max-height:820px)]:hidden"
      >
        Scroll
        <span className="flex h-9 w-5 justify-center rounded-full border border-white/15 pt-1.5">
          <motion.span
            className="block h-2 w-0.5 rounded-full bg-cyan-400"
            animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
