"use client";
import { useRef, useState } from "react";
import { Download, Eye, FileText, X } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Resume({ data }) {
  const dialog = useRef(null);
  const [loaded, setLoaded] = useState(false); // only mount the PDF iframe once opened

  const open = () => {
    setLoaded(true);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <section id="resume" className="section-pad defer-section relative">
      <div className="container-x">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} subtitle={data.subtitle} />

        <Reveal y={40}>
          <div className="glass relative flex flex-col items-center justify-between gap-6 overflow-hidden rounded-3xl p-6 text-center sm:p-8 md:flex-row md:p-10 md:text-left">
            <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-20 size-56 rounded-full bg-cyan-500/15 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -right-20 size-56 rounded-full bg-violet-500/15 blur-3xl" />
            <div className="relative flex flex-col items-center gap-4 md:flex-row md:gap-5">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 text-white shadow-[0_10px_32px_-10px_rgba(34,211,238,0.55)]">
                <FileText className="size-6" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-xl font-semibold text-white">{data.modalTitle}</h3>
                <p className="mt-1 max-w-lg text-sm text-gray-400">
                  Single-page ATS-standard resume covering Manageo experience, featured projects, and full technical stack.
                </p>
              </div>
            </div>
            <div className="relative flex shrink-0 flex-wrap justify-center gap-3 md:justify-end">
              <MagneticButton href={data.file} download>
                <Download className="size-4" aria-hidden="true" />
                {data.downloadLabel}
              </MagneticButton>
              <MagneticButton onClick={open} variant="ghost" aria-haspopup="dialog">
                <Eye className="size-4" aria-hidden="true" />
                {data.viewLabel}
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </div>

      <dialog
        ref={dialog}
        className="modal m-auto w-[min(64rem,calc(100%-1.5rem))] overflow-hidden rounded-2xl border border-white/10 bg-[#0b1022] p-0 text-white shadow-2xl sm:w-[min(64rem,calc(100%-2rem))]"
        aria-labelledby="resume-title"
        onClick={(e) => e.target === e.currentTarget && close()}
        data-lenis-prevent
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5 sm:py-4">
          <h3 id="resume-title" className="font-display text-base font-semibold sm:text-lg">{data.modalTitle}</h3>
          <div className="flex shrink-0 items-center gap-2">
            <a href={data.file} download className="whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-black hover:bg-cyan-300 sm:px-4 sm:text-sm">
              Download
            </a>
            <button onClick={close} className="grid size-9 place-items-center rounded-full border border-white/15 hover:bg-white/10" aria-label="Close resume preview">
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="h-[75dvh] bg-white/5">
          {loaded && <iframe src={data.file} title="Resume preview" className="size-full" />}
        </div>
      </dialog>
    </section>
  );
}
