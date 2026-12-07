import React from "react";
import { Download, ArrowUpRight, ArrowRight, Terminal } from "lucide-react";
import ProfilePic from "../../assets/img/profile.jpg";
import { AALogo } from "../brand/AALogo";
import SpotlightCard from "../ui/SpotlightCard";
import { usePortfolioActions } from "../../context/PortfolioContext";
import { useGuadalajaraTime } from "../../hooks/useGuadalajaraTime";

const metrics = [
  { value: "10+ yrs", label: "Mobile & Systems Engineering" },
  { value: "iOS & Android", label: "Swift, SwiftUI, UIKit & Kotlin" },
  { value: "Millions", label: "Users in Aviation & FinTech" },
  { value: "−30% / −90%", label: "Measured RAM & Peak CPU Gains" },
];

export default function HeroSection() {
  const { downloadCV, openCommandPalette, shortcutLabel } = usePortfolioActions();
  const gdlTime = useGuadalajaraTime();

  return (
    <section id="hero" className="scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Column: Primary Identity & Narrative */}
        <div className="lg:col-span-7 flex flex-col justify-between pt-2">
          {/* Status Eyebrow */}
          <div className="inline-flex items-center gap-2.5 self-start px-3 py-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-subtle)] text-xs font-mono text-[var(--fg-secondary)] mb-7">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[var(--status-active)] shrink-0"
              aria-hidden="true"
            />
            <span className="text-[var(--fg-primary)] font-medium">
              Senior iOS @ Luxoft
            </span>
            <span className="text-[var(--fg-subtle)]">/</span>
            <span className="text-[var(--accent)] font-medium">United Airlines</span>
          </div>

          {/* Display Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.035em] leading-[1.05] text-[var(--fg-primary)] mb-5">
            Alan Anaya
          </h1>

          <p className="text-lg sm:text-xl font-medium tracking-[-0.015em] text-[var(--fg-secondary)] leading-snug mb-5 max-w-xl">
            Senior iOS &amp; Android Software Engineer building resilient,
            high-precision native mobile applications at scale.
          </p>

          <p className="text-sm sm:text-[15px] text-[var(--fg-muted)] leading-relaxed max-w-xl mb-8">
            Over a decade crafting production mobile software across aviation,
            banking, and consumer products. Focused on native iOS (Swift,
            SwiftUI, UIKit) and Android (Kotlin) architecture, performance
            profiling, and maintainable modular systems.
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 mb-7">
            <button
              type="button"
              onClick={downloadCV}
              className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)] transition-colors text-sm font-medium"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Resume</span>
            </button>

            <a
              href="#experience"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--fg-primary)] hover:border-[var(--accent-border)] hover:bg-[var(--accent-subtle)] transition-colors text-sm font-medium"
            >
              <span>Experience</span>
              <ArrowRight className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
            </a>

            <a
              href="https://blog.alananaya.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 h-10 px-3 rounded-lg text-sm font-medium text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors"
            >
              <span>Dev Blog</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Subtle Command-First Hint */}
          <button
            type="button"
            onClick={openCommandPalette}
            className="inline-flex items-center gap-2 self-start text-xs font-mono text-[var(--fg-subtle)] hover:text-[var(--accent)] transition-colors group"
          >
            <Terminal className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>
              Press{" "}
              <kbd className="px-1.5 py-0.5 rounded border border-[var(--border-hairline)] group-hover:border-[var(--accent-border)] bg-[var(--bg-surface)] text-[var(--fg-secondary)] transition-colors">
                {shortcutLabel}
              </kbd>{" "}
              to jump anywhere or switch theme
            </span>
          </button>
        </div>

        {/* Right Column: Architectural Identity / Spec Card */}
        <div className="lg:col-span-5">
          <SpotlightCard className="p-4 sm:p-5 overflow-hidden">
            {/* Monochrome Editorial Portrait */}
            <div className="relative aspect-[5/4] w-full rounded-lg overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] mb-4 group">
              <img
                src={ProfilePic}
                alt="Alan Anaya working at his laptop"
                className="w-full h-full object-cover object-top grayscale contrast-[1.06] group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-500"
              />
              {/* Subtle Brand Stamp Corner */}
              <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#0A0A0B]/80 text-[#FAFAFA] backdrop-blur-sm border border-white/15">
                <AALogo className="w-4 h-4" />
                <span className="font-mono text-[10px] tracking-wider uppercase">
                  alananaya.dev
                </span>
              </div>
            </div>

            {/* Precision Spec Sheet Table */}
            <dl className="divide-y divide-[var(--border-hairline)] text-xs">
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="font-mono uppercase tracking-wider text-[11px] text-[var(--fg-subtle)]">
                  Role
                </dt>
                <dd className="font-medium text-[var(--fg-primary)] text-right">
                  Senior iOS Developer · Luxoft
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="font-mono uppercase tracking-wider text-[11px] text-[var(--fg-subtle)]">
                  Client
                </dt>
                <dd className="font-medium text-[var(--accent)] text-right">
                  United Airlines
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="font-mono uppercase tracking-wider text-[11px] text-[var(--fg-subtle)]">
                  Primary
                </dt>
                <dd className="font-mono text-[var(--fg-secondary)] text-right">
                  Swift · SwiftUI · Kotlin
                </dd>
              </div>
              <div className="pt-2.5 flex items-center justify-between gap-4">
                <dt className="font-mono uppercase tracking-wider text-[11px] text-[var(--fg-subtle)]">
                  Base
                </dt>
                <dd className="font-mono text-[var(--fg-secondary)] text-right inline-flex items-center gap-1.5">
                  <span>Guadalajara, MX</span>
                  {gdlTime && (
                    <span className="text-[var(--fg-subtle)]">· {gdlTime}</span>
                  )}
                </dd>
              </div>
            </dl>
          </SpotlightCard>
        </div>
      </div>

      {/* Hairline Architectural Metric Strip */}
      <div className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 border border-[var(--border-hairline)] rounded-xl overflow-hidden bg-[var(--bg-surface)] divide-y lg:divide-y-0 lg:divide-x divide-[var(--border-hairline)]">
        {metrics.map((metric, idx) => (
          <div
            key={metric.label}
            className={`p-5 sm:p-6 hover:bg-[var(--accent-subtle)] transition-colors group ${
              idx % 2 === 1 ? "border-l border-[var(--border-hairline)] lg:border-l-0" : ""
            }`}
          >
            <div className="font-mono text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-[var(--fg-primary)] group-hover:text-[var(--accent)] transition-colors mb-1">
              {metric.value}
            </div>
            <div className="text-xs text-[var(--fg-muted)] leading-snug">
              {metric.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
