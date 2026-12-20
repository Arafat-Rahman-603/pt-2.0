"use client";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import Reveal, { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import { hexToRgb } from "@/lib/utils";

export default function Skills({ data }) {
  return (
    <section id="skills" className="section-pad relative">
      <div className="container-x">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} subtitle={data.subtitle} />

        <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.categories.map((cat, ci) => (
            <Reveal key={cat.title} delay={ci * 0.08} y={50} className="h-full">
              <TiltCard max={6} accent={hexToRgb(cat.accentFrom)} className="h-full rounded-3xl">
                <div className="glass relative h-full overflow-hidden rounded-3xl p-5 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full opacity-40 blur-3xl"
                    style={{ background: cat.accentFrom }}
                  />
                  <div className="relative mb-6 flex items-center gap-4">
                    <span
                      className="grid size-11 shrink-0 place-items-center rounded-2xl text-white shadow-lg sm:size-12"
                      style={{ background: `linear-gradient(135deg, ${cat.accentFrom}, ${cat.accentTo})` }}
                    >
                      <Icon name={cat.icon} className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-semibold text-white sm:text-xl">{cat.title}</h3>
                      <p className="text-xs text-gray-500">{cat.skills.length} capabilities</p>
                    </div>
                  </div>
                  <ul className="relative flex flex-wrap gap-2">
                    {cat.skills.map((skill) => {
                      const label = typeof skill === "string" ? skill : skill.name;
                      return (
                        <li
                          key={label}
                          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-gray-200 transition-colors hover:border-white/25 hover:bg-white/[0.06] sm:px-3.5 sm:py-2 sm:text-sm"
                        >
                          <span
                            aria-hidden="true"
                            className="size-1.5 shrink-0 rounded-full"
                            style={{ background: cat.accentFrom }}
                          />
                          {label}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {data.badges?.length > 0 && (
          <div className="mt-16 sm:mt-20">
            <Reveal y={16}>
              <p className="mb-5 text-center font-display text-xs uppercase tracking-[0.26em] text-gray-500 sm:mb-6 sm:tracking-[0.3em]">
                {data.toolsLabel || "Tools & Technologies"}
              </p>
            </Reveal>
            <RevealGroup as="ul" stagger={0.035} className="mx-auto flex max-w-4xl flex-wrap justify-center gap-2.5 sm:gap-3">
              {data.badges.map((b) => (
                <RevealItem
                  as="li"
                  key={b}
                  y={16}
                  whileHover={{ y: -4, scale: 1.05 }}
                  className="glass cursor-default rounded-full px-3.5 py-1.5 text-xs text-gray-300 transition-[color,border-color,box-shadow] hover:border-cyan-400/40 hover:text-white hover:shadow-[0_0_24px_rgba(34,211,238,0.25)] sm:px-4 sm:py-2 sm:text-sm"
                >
                  {b}
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        )}

        {data.exploring?.items?.length > 0 && (
          <Reveal y={32} className="mx-auto mt-12 max-w-4xl sm:mt-16">
            <div className="glass relative overflow-hidden rounded-3xl p-5 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -bottom-20 size-56 rounded-full bg-violet-500/15 blur-3xl"
              />
              <div className="relative flex flex-col gap-5 md:flex-row md:items-start md:justify-between md:gap-8">
                <div className="max-w-xs shrink-0">
                  <div className="mb-2 inline-flex items-center gap-2 text-cyan-300/90">
                    <Icon name="compass" className="size-4" />
                    <span className="font-display text-xs font-medium uppercase tracking-[0.24em]">
                      {data.exploring.label}
                    </span>
                  </div>
                  {data.exploring.subtitle && (
                    <p className="text-sm leading-relaxed text-gray-400">{data.exploring.subtitle}</p>
                  )}
                </div>
                <ul className="flex flex-wrap gap-2 md:justify-end">
                  {data.exploring.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1.5 text-xs text-violet-100/90 sm:px-3.5 sm:text-sm"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
