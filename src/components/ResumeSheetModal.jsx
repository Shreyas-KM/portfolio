import React, { useEffect } from "react";
import { X, Printer, Download } from "lucide-react";
import {
  PROFILE,
  EXPERIENCE,
  PROJECTS,
  SKILL_GROUPS,
  EDUCATION,
  CERTIFICATIONS,
} from "../data/resumeData";

export function ResumeSheetModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Updated Resume Preview"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[820px] bg-alabaster border border-ink shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Toolbar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 px-5 py-3 bg-ink text-paper border-b border-ink">
          <span className="font-mono text-[11px] uppercase tracking-widest">
            Curriculum Vitae · 2026 Edition
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider bg-vermilion hover:bg-vermilionDeep text-alabaster transition"
            >
              <Printer size={13} /> Print / Save PDF
            </button>
            <a
              href={PROFILE.resumePdfPath}
              download={PROFILE.resumeDownloadName}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border border-paper/30 hover:bg-paper hover:text-ink transition"
            >
              <Download size={13} /> Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-1.5 text-paper/75 hover:text-paper transition"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Printable Classic Resume Body */}
        <div className="printable-resume bg-white text-[#151515] px-7 sm:px-12 py-9 sm:py-10 font-serif text-[12.5px] leading-[1.42] max-h-[82vh] overflow-y-auto">
          <header className="text-center pb-3">
            <h1 className="text-[22px] font-bold tracking-[0.06em] uppercase text-[#111]">
              {PROFILE.name}
            </h1>
            <p className="mt-1 text-[11.5px] text-[#222]">
              {PROFILE.location} | {PROFILE.phone} | {PROFILE.email}
            </p>
            <p className="text-[11.5px] text-[#222]">
              LinkedIn: {PROFILE.links.linkedin.label} | GitHub:{" "}
              {PROFILE.links.github.label} | LeetCode: {PROFILE.links.leetcode.label}
            </p>
          </header>

          {/* Summary */}
          <section className="mt-2">
            <h2 className="text-[13px] font-bold border-b border-[#222] pb-0.5 mb-1.5">
              Summary
            </h2>
            <p className="text-[12px] text-[#222]">{PROFILE.summary}</p>
          </section>

          {/* Experience */}
          <section className="mt-3.5">
            <h2 className="text-[13px] font-bold border-b border-[#222] pb-0.5 mb-1.5">
              Experience
            </h2>
            <div className="space-y-2.5">
              {EXPERIENCE.map((item) => (
                <div key={item.id}>
                  <div className="flex justify-between gap-4 font-bold text-[12.2px]">
                    <span>
                      {item.role}, {item.company}
                    </span>
                    <span className="font-normal whitespace-nowrap">{item.period}</span>
                  </div>
                  <ul className="list-disc pl-5 mt-1 space-y-0.5 text-[11.8px]">
                    {item.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mt-3.5">
            <h2 className="text-[13px] font-bold border-b border-[#222] pb-0.5 mb-1.5">
              Projects
            </h2>
            <div className="space-y-2.5">
              {PROJECTS.map((proj) => (
                <div key={proj.id}>
                  <div className="flex justify-between gap-4 text-[12.2px]">
                    <span>
                      <strong className="font-bold">{proj.title}</strong> |{" "}
                      <span>{proj.stack.join(", ")}</span>
                    </span>
                    <span className="whitespace-nowrap">
                      {proj.year} – {proj.org}
                    </span>
                  </div>
                  <ul className="list-disc pl-5 mt-1 space-y-0.5 text-[11.8px]">
                    {proj.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="mt-3.5">
            <h2 className="text-[13px] font-bold border-b border-[#222] pb-0.5 mb-1.5">
              Technical Skills
            </h2>
            <div className="space-y-0.5 text-[11.8px]">
              {SKILL_GROUPS.map((g) => (
                <p key={g.id}>
                  <strong>{g.label}:</strong> {g.items.join(", ")}
                </p>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="mt-3.5">
            <h2 className="text-[13px] font-bold border-b border-[#222] pb-0.5 mb-1.5">
              Education
            </h2>
            <div className="space-y-1.5 text-[11.8px]">
              {EDUCATION.map((ed) => (
                <div key={ed.school} className="flex justify-between gap-4">
                  <div>
                    <p className="font-bold">{ed.school}</p>
                    <p className="italic">{ed.credential}</p>
                  </div>
                  <div className="text-right whitespace-nowrap">
                    <p>{ed.period}</p>
                    <p className="italic">{ed.score}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section className="mt-3.5">
            <h2 className="text-[13px] font-bold border-b border-[#222] pb-0.5 mb-1.5">
              Certifications
            </h2>
            <p className="text-[11.8px]">
              {CERTIFICATIONS.map((c) => `${c.name} (${c.date})`).join("  |  ")}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
