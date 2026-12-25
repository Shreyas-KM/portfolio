import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import {
  PROFILE,
  KEY_FIGURES,
  EXPERIENCE,
  PROJECTS,
  SKILL_GROUPS,
  EDUCATION,
  CERTIFICATIONS,
} from "./data/resumeData";
import { ProjectDiagram } from "./components/ProjectDiagrams";
import { ResumeSheetModal } from "./components/ResumeSheetModal";

const MARQUEE_ITEMS = [
  "Vulnerability Assessment",
  "OWASP",
  "HTTP Security Headers",
  "Python",
  "Django",
  "ClickHouse",
  "MCP",
  "React.js",
  "REST APIs",
  "AWS Multi-AZ VPC",
  "Docker",
  "LangGraph & RAG",
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState(PROJECTS[0].id);
  const [selectedSkillId, setSelectedSkillId] = useState(null);

  const activeProject =
    PROJECTS.find((p) => p.id === activeProjectId) || PROJECTS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const el = document.createElement("textarea");
      el.value = PROFILE.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleSkillJump = (skill) => {
    setSelectedSkillId(skill.id);
    if (skill.linkedProject) {
      setActiveProjectId(skill.linkedProject);
      const target = document.getElementById("projects");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <div className="min-h-screen bg-pine text-paper draft-grid-dark paper-grain relative">
      {/* Running Masthead Header */}
      <header className="sticky top-0 z-30 bg-pine/92 backdrop-blur-md border-b border-paper/15">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 group shrink-0">
            <span className="w-8 h-8 border border-paper bg-paper text-ink flex items-center justify-center font-display-tight italic text-lg leading-none group-hover:bg-[#E06C4A] group-hover:border-[#E06C4A] group-hover:text-ink transition">
              S
            </span>
            <div className="leading-none">
              <span className="block font-display-editorial text-[17px] font-medium tracking-tight text-paper">
                {PROFILE.name}
              </span>
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-paper/55 mt-0.5">
              
              </span>
            </div>
          </a>

          <nav
            className="hidden lg:flex items-center gap-7 font-mono text-[11px] uppercase tracking-[0.12em] text-paper/65"
            aria-label="Primary"
          >
            <a href="#experience" className="hover:text-paper transition">
              Experience
            </a>
            <a href="#projects" className="hover:text-paper transition">
              Projects
            </a>
            <a href="#skills" className="hover:text-paper transition">
              Skills
            </a>
            <a href="#education" className="hover:text-paper transition">
              Education
            </a>
            <a href="#contact" className="hover:text-paper transition">
              Contact
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.1em] border border-paper/35 text-paper hover:bg-pineSoft transition"
            >
              <FileText size={13} /> Preview CV
            </button>
            <a
              href={PROFILE.resumePdfPath}
              download={PROFILE.resumeDownloadName}
              className="inline-flex items-center gap-1.5 px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.1em] bg-paper text-ink border border-paper hover:bg-[#E06C4A] hover:border-[#E06C4A] hover:text-ink transition"
            >
              <Download size={13} /> PDF
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 border border-paper/40 text-paper"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-paper/15 bg-[#121511] px-5 py-5 space-y-3">
            {[
              { href: "#experience", label: "01 / Experience" },
              { href: "#projects", label: "02 / Projects" },
              { href: "#skills", label: "03 / Technical Skills" },
              { href: "#education", label: "04 / Education" },
              { href: "#contact", label: "05 / Contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block font-mono text-xs uppercase tracking-widest text-paper py-1 border-b border-paper/10"
              >
                {item.label}
              </a>
            ))}
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setResumeOpen(true);
                }}
                className="flex-1 py-2.5 px-3 border border-paper/35 font-mono text-[11px] uppercase tracking-wider text-center text-paper"
              >
                Preview CV
              </button>
              <a
                href={PROFILE.resumePdfPath}
                download={PROFILE.resumeDownloadName}
                className="flex-1 py-2.5 px-3 bg-paper text-ink font-mono text-[11px] uppercase tracking-wider text-center"
              >
                Download PDF
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero: Asymmetric Editorial Blueprint */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-14 lg:pb-20">
          {/* Thin top folio metadata line */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-6 border-b border-paper/15 font-mono text-[10.5px] uppercase tracking-[0.16em] text-paper/60">
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 bg-[#E06C4A] inline-block" />
              AppSec · Backend · Cloud · AI
            </span>
            <span>{PROFILE.coordinates}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pt-10 lg:pt-12 items-start">
            {/* Editorial Headline & Intro */}
            <div className="lg:col-span-7">
              <h1 className="rise-in font-display-tight text-[clamp(2.75rem,6.1vw,5.05rem)] leading-[0.94] font-normal text-paper">
                Finding the <em className="italic text-[#E06C4A]">cracks</em>
                <br />
                before production
                <br />
                does.
              </h1>

              <p className="rise-in rise-in-delay-1 mt-8 text-[16px] sm:text-[17px] leading-[1.65] text-paper/75 max-w-[58ch]">
                I&rsquo;m <strong className="font-semibold text-paper">Shreyas K M</strong>, an
                application security engineer (B.E. Information Science, 2026). I have assessed
                30+ web apps for XSS, insecure headers, and exposed services, built 20+
                automated Python checks, and shipped an AI log-analysis assistant on ClickHouse
                and MCP.
              </p>

              {/* Primary Action Row */}
              <div className="rise-in rise-in-delay-2 mt-9 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#B83B24] hover:bg-[#cf462d] text-alabaster font-mono text-[11.5px] uppercase tracking-[0.12em] transition"
                >
                  <Mail size={14} /> Write to Shreyas
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-paper/40 text-paper hover:bg-paper hover:text-ink font-mono text-[11.5px] uppercase tracking-[0.12em] transition"
                >
                  <FileText size={14} /> Read Resume
                </button>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-3 border border-paper/20 text-paper/70 hover:border-paper/60 hover:text-paper font-mono text-[11.5px] uppercase tracking-[0.08em] transition"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={14} className="text-[#7CC49E]" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={14} /> Copy Email
                    </>
                  )}
                </button>
              </div>

              {/* Clean Profile Links */}
              <div className="rise-in rise-in-delay-3 mt-9 pt-6 border-t border-paper/15 flex flex-wrap items-center gap-x-7 gap-y-2 font-mono text-[11.5px] text-paper/85">
                <a
                  href={PROFILE.links.linkedin.href}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link hover:text-[#E06C4A] transition"
                >
                  LinkedIn <ArrowUpRight size={13} />
                </a>
                <a
                  href={PROFILE.links.github.href}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link hover:text-[#E06C4A] transition"
                >
                  GitHub <ArrowUpRight size={13} />
                </a>
                <a
                  href={PROFILE.links.leetcode.href}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link hover:text-[#E06C4A] transition"
                >
                  LeetCode · 150+ <ArrowUpRight size={13} />
                </a>
              </div>
            </div>

            {/* Archival Portrait Plate */}
            <div className="lg:col-span-5 lg:pl-6 rise-in rise-in-delay-2">
              <div className="relative max-w-sm mx-auto lg:ml-auto lg:mr-0">
                <div className="crop-mark border border-paper/30 bg-pineSoft/70 p-2.5">
                  <div className="relative aspect-[4/4.3] overflow-hidden bg-[#ECE6DA]">
                    <img
                      src="/profile.JPG"
                      alt="Shreyas K M portrait"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Caption */}
                <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/60">
                  <span> {PROFILE.location}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Figures Ledger Strip */}
        <section className="border-y border-paper/20 bg-pineSoft/65">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-paper/15">
              {KEY_FIGURES.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`py-7 sm:py-9 ${
                    idx % 2 === 1 ? "pl-5 lg:pl-8" : "pr-4 lg:pr-8"
                  } ${idx >= 2 ? "lg:pl-8" : ""}`}
                >
                  <p className="font-display-tight lining-nums tabular-nums text-[clamp(2.4rem,4.6vw,3.8rem)] leading-none text-paper">
                    {stat.value}
                  </p>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#E06C4A] mt-3">
                    {stat.label}
                  </p>
                  <p className="text-xs text-paper/60 mt-1">{stat.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Slow Monochrome Discipline Strip */}
        <div
          className="border-b border-paper/15 overflow-hidden bg-[#121511]/85 py-3 select-none"
          aria-hidden="true"
        >
          <div className="ledger-track font-mono text-[11px] uppercase tracking-[0.16em] text-paper/70">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span key={i} className="inline-flex items-center gap-6 pr-6">
                <span>{item}</span>
                <span className="text-[#E06C4A]">◆</span>
              </span>
            ))}
          </div>
        </div>

        {/* 01 / Experience */}
        <section id="experience" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-paper/25">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E06C4A] mb-2">
                01 / Field Record
              </p>
              <h2 className="font-display-editorial text-4xl sm:text-5xl font-normal leading-none text-paper">
                Experience
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-paper/55">
              Two internships · Production AppSec &amp; React
            </p>
          </div>

          <div className="divide-y divide-paper/15">
            {EXPERIENCE.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-10 lg:py-12"
              >
                {/* Left Margin Column */}
                <div className="lg:col-span-4 space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="font-display-editorial italic text-2xl text-paper/55">
                      {item.index}
                    </span>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 border ${
                        item.status === "CURRENT"
                          ? "border-[#7CC49E]/60 text-[#7CC49E] bg-[#7CC49E]/10"
                          : "border-paper/25 text-paper/60"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-paper pt-1">{item.period}</p>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-paper/55">
                    {item.domain}
                  </p>
                </div>

                {/* Right Report Body */}
                <div className="lg:col-span-8">
                  <h3 className="font-display-editorial text-3xl sm:text-[34px] leading-tight font-normal text-paper">
                    {item.role}
                    <span className="block italic text-[#E06C4A] text-[26px] sm:text-[28px] mt-0.5">
                      {item.company}
                    </span>
                  </h3>

                  <ul className="mt-6 space-y-3 text-[15px] leading-[1.6] text-paper/80 max-w-[65ch]">
                    {item.bullets.map((bullet, i) => (
                      <li key={i} className="flex gap-3">
                        <span
                          className="font-mono text-[#E06C4A] text-xs mt-1 shrink-0"
                          aria-hidden="true"
                        >
                          —
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-paper/15 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-paper/55">
                    {item.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 02 / Projects Interactive Case-File Index */}
        <section id="projects" className="bg-[#121511]/55 border-y border-paper/15">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-paper/25">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E06C4A] mb-2">
                  02 / Selected Builds
                </p>
                <h2 className="font-display-editorial text-4xl sm:text-5xl font-normal leading-none text-paper">
                  Projects <em className="italic text-[#E8DAC3]">&amp; schematics</em>
                </h2>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-paper/55">
                Select a row to inspect diagram
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-8">
              {/* Left Index List */}
              <div className="lg:col-span-5 divide-y divide-paper/15 border-b border-paper/15 lg:border-b-0">
                {PROJECTS.map((proj) => {
                  const isActive = proj.id === activeProject.id;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setActiveProjectId(proj.id)}
                      className={`w-full text-left py-6 px-3 sm:px-4 transition group ${
                        isActive
                          ? "bg-pineSoft/85 border-l-[3px] border-l-[#E06C4A]"
                          : "hover:bg-pineSoft/45 border-l-[3px] border-l-transparent"
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span
                          className={`font-mono text-[11px] tracking-[0.14em] ${
                            isActive ? "text-[#E06C4A] font-bold" : "text-paper/55"
                          }`}
                        >
                          {proj.index} · {proj.year}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-paper/50">
                          {proj.org}
                        </span>
                      </div>
                      <h3 className="font-display-editorial text-2xl sm:text-[26px] leading-tight mt-2 text-paper group-hover:text-[#E8DAC3] transition">
                        {proj.title}
                      </h3>
                      <p className="text-sm text-paper/60 mt-1.5">{proj.subtitle}</p>
                    </button>
                  );
                })}
              </div>

              {/* Right Active Case-File Plate */}
              <div className="lg:col-span-7">
                <div className="crop-mark border border-paper/25 bg-pineSoft/70 p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-paper/15 font-mono text-[10.5px] uppercase tracking-[0.14em] text-paper/55">
                    <span className="text-[#E06C4A] font-bold">
                      {activeProject.artifactTag}
                    </span>
                    <span>
                      {activeProject.year} — {activeProject.org}
                    </span>
                  </div>

                  {/* Custom Editorial SVG Schematic */}
                  <div className="my-6 border border-paper/15 bg-[#121511] p-3 sm:p-5">
                    <ProjectDiagram type={activeProject.diagramKey} />
                  </div>

                  <h3 className="font-display-editorial text-3xl text-paper leading-tight">
                    {activeProject.title}
                  </h3>

                  <ul className="mt-4 space-y-2.5 text-[14.5px] leading-[1.6] text-paper/80">
                    {activeProject.highlights.map((line, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="font-mono text-[#E06C4A] text-xs mt-1 shrink-0">
                          —
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-paper/15 flex flex-wrap gap-2">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10.5px] uppercase tracking-[0.08em] px-2.5 py-1 border border-paper/25 bg-pine text-paper/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03 / Technical Skills Spec Sheet */}
        <section id="skills" className="max-w-6xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-paper/25">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E06C4A] mb-2">
                03 / Technical Specification
              </p>
              <h2 className="font-display-editorial text-4xl sm:text-5xl font-normal leading-none text-paper">
                Skills <em className="italic text-[#E8DAC3]">inventory</em>
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-paper/55">
              Click any domain to open related build
            </p>
          </div>

          <div className="divide-y divide-paper/15 border-b border-paper/25">
            {SKILL_GROUPS.map((group) => {
              const highlighted = selectedSkillId === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => handleSkillJump(group)}
                  className={`w-full text-left grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-6 px-2 transition group ${
                    highlighted ? "bg-pineSoft/80" : "hover:bg-pineSoft/45"
                  }`}
                >
                  <div className="md:col-span-4 flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#E06C4A] font-bold">
                      {group.index}.
                    </span>
                    <span className="font-display-editorial text-2xl sm:text-[26px] text-paper group-hover:text-[#E8DAC3] transition">
                      {group.label}
                    </span>
                  </div>
                  <div className="md:col-span-7 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[15px] text-paper/80">
                    {group.items.map((item, idx) => (
                      <React.Fragment key={item}>
                        <span>{item}</span>
                        {idx < group.items.length - 1 && (
                          <span className="text-paper/25 select-none" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="md:col-span-1 hidden md:flex items-center justify-end text-paper/45 group-hover:text-[#E06C4A] transition">
                    <ArrowUpRight size={17} />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 04 / Education & 05 / Certifications */}
        <section
          id="education"
          className="border-t border-paper/15 bg-pineSoft/45"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
              {/* Education */}
              <div className="lg:col-span-7">
                <div className="pb-5 border-b border-paper/25">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E06C4A] mb-2">
                    04 / Academic Record
                  </p>
                  <h2 className="font-display-editorial text-4xl font-normal leading-none text-paper">
                    Education
                  </h2>
                </div>

                <div className="divide-y divide-paper/15">
                  {EDUCATION.map((ed) => (
                    <div
                      key={ed.school}
                      className="py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-6"
                    >
                      <div>
                        <h3 className="font-display-editorial text-xl sm:text-2xl text-paper leading-snug">
                          {ed.school}
                        </h3>
                        <p className="text-sm text-paper/65 mt-1 italic">{ed.credential}</p>
                      </div>
                      <div className="sm:text-right shrink-0">
                        <p className="font-mono text-xs text-paper/85">{ed.period}</p>
                        <p className="font-mono text-xs font-bold text-[#E06C4A] mt-1">
                          {ed.score}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="lg:col-span-5">
                <div className="pb-5 border-b border-paper/25">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E06C4A] mb-2">
                    05 / Credentials
                  </p>
                  <h2 className="font-display-editorial text-4xl font-normal leading-none text-paper">
                    Certifications
                  </h2>
                </div>

                <div className="divide-y divide-paper/15">
                  {CERTIFICATIONS.map((cert) => (
                    <div key={cert.name} className="py-6 flex items-baseline justify-between gap-4">
                      <span className="font-display-editorial text-xl text-paper">
                        {cert.name}
                      </span>
                      <span className="font-mono text-xs text-paper/60 whitespace-nowrap">
                        {cert.date}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Compact Resume Note */}
                <div className="mt-8 border border-paper/20 bg-pine p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E06C4A] mb-2">
                    Note on Resume File
                  </p>
                  <p className="text-sm text-paper/70 leading-relaxed">
                    All experience, project metrics, education entries, and certifications on
                    this page mirror the 2026 resume.
                  </p>
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="mt-3 editorial-link font-mono text-[11px] uppercase tracking-[0.12em] text-paper hover:text-[#E06C4A] transition"
                  >
                    Open full printable CV <ArrowUpRight size={13} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Sign-Off Band */}
        <section id="contact" className="border-t border-paper/20 bg-[#121511]/75">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E06C4A] mb-4">
              06 / Correspondence
            </p>
            <h2 className="font-display-tight text-[clamp(2.5rem,6vw,4.9rem)] leading-[0.96] text-paper max-w-4xl">
              Have a system worth <em className="italic text-[#E06C4A]">hardening</em> or
              building right?
            </h2>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#B83B24] hover:bg-[#cf462d] text-alabaster font-mono text-xs uppercase tracking-[0.12em] transition"
              >
                <Mail size={15} /> {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-paper/35 text-paper hover:bg-pineSoft font-mono text-xs uppercase tracking-[0.12em] transition"
              >
                {copiedEmail ? (
                  <>
                    <Check size={15} className="text-[#7CC49E]" /> Email Copied
                  </>
                ) : (
                  <>
                    <Copy size={15} /> Copy Address
                  </>
                )}
              </button>
              <a
                href={PROFILE.resumePdfPath}
                download={PROFILE.resumeDownloadName}
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-paper/35 text-paper hover:bg-pineSoft font-mono text-xs uppercase tracking-[0.12em] transition"
              >
                <Download size={15} /> Download Resume
              </a>
            </div>

            <div className="mt-12 pt-8 border-t border-paper/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-mono text-xs text-paper/60">
              <div className="flex items-start gap-2.5">
                <MapPin size={15} className="text-[#E06C4A] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-paper">{PROFILE.location}</span>
                  <span className="text-[10.5px]">{PROFILE.coordinates}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone size={15} className="text-[#E06C4A] shrink-0 mt-0.5" />
                <div>
                  <a href="tel:+916363171766" className="block text-paper hover:text-[#E06C4A]">
                    {PROFILE.phone}
                  </a>
                  <span className="text-[10.5px]">Direct line</span>
                </div>
              </div>
              <div>
                <a
                  href={PROFILE.links.linkedin.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-paper hover:text-[#E06C4A] inline-flex items-center gap-1"
                >
                  LinkedIn <ArrowUpRight size={13} />
                </a>
                <span className="block text-[10.5px] mt-0.5">
                  {PROFILE.links.linkedin.label}
                </span>
              </div>
              <div>
                <a
                  href={PROFILE.links.github.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-paper hover:text-[#E06C4A] inline-flex items-center gap-1"
                >
                  GitHub <ArrowUpRight size={13} />
                </a>
                <span className="block text-[10.5px] mt-0.5">
                  {PROFILE.links.github.label}
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#121511] text-paper/55 border-t border-paper/15">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em]">
          <span>&copy; 2026 {PROFILE.name}</span>
          <span>Set in Fraunces, Albert Sans &amp; Space Mono</span>
        </div>
      </footer>

      <ResumeSheetModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
