import React from "react";
import { ArrowUpRight } from "lucide-react";
import SpotlightCard from "../ui/SpotlightCard";

/* Custom Minimalist Monochrome + Tech Blue Schematics for Published Apps */

function WiseSpendSchematic() {
  return (
    <svg
      viewBox="0 0 280 120"
      fill="none"
      aria-hidden="true"
      className="w-full h-full text-[var(--fg-primary)]"
    >
      {/* Minimalist Credit Card Frame */}
      <rect x="24" y="24" width="114" height="72" rx="8" stroke="currentColor" strokeOpacity="0.24" />
      <rect x="34" y="36" width="18" height="12" rx="2.5" stroke="var(--accent)" strokeOpacity="0.7" />
      <line x1="34" y1="62" x2="96" y2="62" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" />
      <line x1="34" y1="74" x2="72" y2="74" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2" />
      <circle cx="118" cy="74" r="6" fill="var(--accent)" fillOpacity="0.82" />
      <circle cx="126" cy="74" r="6" stroke="currentColor" strokeOpacity="0.28" />

      {/* Utilization & Installment Bars */}
      <rect x="152" y="24" width="104" height="72" rx="8" stroke="currentColor" strokeOpacity="0.18" />
      <text
        x="164"
        y="40"
        fill="currentColor"
        fillOpacity="0.55"
        fontSize="8.5"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        CREDIT FLOW
      </text>
      <rect x="164" y="49" width="80" height="6" rx="3" fill="currentColor" fillOpacity="0.1" />
      <rect x="164" y="49" width="52" height="6" rx="3" fill="var(--accent)" fillOpacity="0.9" />

      <rect x="164" y="63" width="80" height="6" rx="3" fill="currentColor" fillOpacity="0.1" />
      <rect x="164" y="63" width="34" height="6" rx="3" fill="var(--accent)" fillOpacity="0.45" />

      <line x1="164" y1="81" x2="210" y2="81" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
      <circle cx="238" cy="81" r="3" fill="var(--accent)" />
    </svg>
  );
}

function PhoneTrackrSchematic() {
  return (
    <svg
      viewBox="0 0 280 120"
      fill="none"
      aria-hidden="true"
      className="w-full h-full text-[var(--fg-primary)]"
    >
      {/* Subtle coordinate rings */}
      <circle cx="72" cy="60" r="36" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="3 3" />
      <circle cx="72" cy="60" r="22" stroke="var(--accent)" strokeOpacity="0.45" />
      <circle cx="72" cy="60" r="7" fill="var(--accent)" fillOpacity="0.92" />
      <line x1="72" y1="16" x2="72" y2="104" stroke="currentColor" strokeOpacity="0.1" />
      <line x1="28" y1="60" x2="116" y2="60" stroke="currentColor" strokeOpacity="0.1" />

      {/* Lookup Card Frame */}
      <rect x="130" y="26" width="126" height="68" rx="8" stroke="currentColor" strokeOpacity="0.22" />
      <line x1="142" y1="44" x2="206" y2="44" stroke="currentColor" strokeWidth="2" strokeOpacity="0.7" />
      <line x1="142" y1="58" x2="236" y2="58" stroke="currentColor" strokeOpacity="0.25" />
      <line x1="142" y1="68" x2="218" y2="68" stroke="currentColor" strokeOpacity="0.18" />
      <rect x="142" y="77" width="44" height="8" rx="2" fill="var(--accent)" fillOpacity="0.28" />
      <rect x="192" y="77" width="32" height="8" rx="2" stroke="currentColor" strokeOpacity="0.22" />
    </svg>
  );
}

function ToPoLiSchematic() {
  return (
    <svg
      viewBox="0 0 280 120"
      fill="none"
      aria-hidden="true"
      className="w-full h-full text-[var(--fg-primary)]"
    >
      {/* Pomodoro Precision Dial */}
      <circle cx="76" cy="60" r="34" stroke="currentColor" strokeOpacity="0.15" strokeWidth="2" />
      <path
        d="M 76 26 A 34 34 0 1 1 46 76"
        stroke="var(--accent)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeOpacity="0.92"
      />
      <text
        x="76"
        y="64"
        textAnchor="middle"
        fill="currentColor"
        fillOpacity="0.88"
        fontSize="11"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
      >
        25:00
      </text>

      {/* Checklist Rows */}
      <rect x="132" y="30" width="12" height="12" rx="3" fill="var(--accent)" fillOpacity="0.9" />
      <line x1="154" y1="36" x2="244" y2="36" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />

      <rect x="132" y="54" width="12" height="12" rx="3" stroke="var(--accent)" strokeOpacity="0.6" />
      <line x1="154" y1="60" x2="230" y2="60" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.5" />

      <rect x="132" y="78" width="12" height="12" rx="3" stroke="currentColor" strokeOpacity="0.25" />
      <line x1="154" y1="84" x2="210" y2="84" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
    </svg>
  );
}

function VenueVentSchematic() {
  return (
    <svg
      viewBox="0 0 280 120"
      fill="none"
      aria-hidden="true"
      className="w-full h-full text-[var(--fg-primary)]"
    >
      {/* Calendar / Booking Grid */}
      <rect x="34" y="20" width="212" height="80" rx="8" stroke="currentColor" strokeOpacity="0.22" />
      <line x1="34" y1="40" x2="246" y2="40" stroke="currentColor" strokeOpacity="0.15" />
      <circle cx="48" cy="30" r="2.5" fill="var(--accent)" fillOpacity="0.85" />
      <circle cx="58" cy="30" r="2.5" fill="currentColor" fillOpacity="0.3" />
      <line x1="196" y1="30" x2="234" y2="30" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />

      {/* Slots */}
      <rect x="46" y="50" width="38" height="18" rx="3" stroke="currentColor" strokeOpacity="0.18" />
      <rect x="92" y="50" width="58" height="18" rx="3" fill="var(--accent)" fillOpacity="0.86" />
      <rect x="158" y="50" width="76" height="18" rx="3" stroke="currentColor" strokeOpacity="0.18" />

      <rect x="46" y="74" width="66" height="16" rx="3" fill="var(--accent)" fillOpacity="0.22" />
      <rect x="120" y="74" width="52" height="16" rx="3" stroke="currentColor" strokeOpacity="0.18" />
      <rect x="180" y="74" width="54" height="16" rx="3" fill="currentColor" fillOpacity="0.12" />
    </svg>
  );
}

const publishedApps = [
  {
    title: "WiseSpend",
    tag: "iOS & Android · FinTech",
    status: "LIVE",
    description:
      "Privacy-first personal finance and credit card manager for iOS and Android. Track credit limits, statement cycles, due dates, daily expenses, and installment plans locally on-device.",
    highlights: [
      "Built for iOS and Android, live on Apple App Store & Google Play",
      "Offline-first local privacy, biometric lock, and statement reminders",
    ],
    technologies: ["iOS", "Android", "Swift", "Kotlin", "Offline-First"],
    url: "https://getwisespend.com/",
    domain: "getwisespend.com",
    Schematic: WiseSpendSchematic,
  },
  {
    title: "PhoneTrackr",
    tag: "iOS & Android",
    status: "LIVE",
    description:
      "Safety-first mobile app identifying the approximate municipality origin of incoming calls using Mexican IFT telecom data.",
    highlights: [
      "Published on Apple App Store & Google Play",
      "Fast local SQLite lookup with reactive caching",
    ],
    technologies: ["Flutter", "Dart", "SQLite", "REST APIs"],
    url: "https://phonetrackr.alananaya.dev/",
    domain: "phonetrackr.alananaya.dev",
    Schematic: PhoneTrackrSchematic,
  },
  {
    title: "ToPoLi",
    tag: "Productivity",
    status: "LIVE",
    description:
      "Minimalist productivity tool pairing structured to-do checklists with customizable Pomodoro focus intervals for deep work.",
    highlights: [
      "Distraction-free cross-platform mobile UX",
      "Unified checklist & timed interval workflow",
    ],
    technologies: ["Flutter", "Dart", "iOS", "Android"],
    url: "https://topoli.alananaya.dev/",
    domain: "topoli.alananaya.dev",
    Schematic: ToPoLiSchematic,
  },
  {
    title: "VenueVent",
    tag: "Native SwiftUI",
    status: "LIVE",
    description:
      "100% native SwiftUI iOS platform built for event venue operators in Mexico to manage bookings, inventory, and revenue.",
    highlights: [
      "Built strictly on Apple HIG & modern SwiftUI",
      "CloudKit sync with offline-first CoreData",
    ],
    technologies: ["SwiftUI", "Swift", "CloudKit", "CoreData"],
    url: "https://venuevent.alananaya.dev/",
    domain: "venuevent.alananaya.dev",
    Schematic: VenueVentSchematic,
  },
];

const writingAndConsulting = [
  {
    category: "PUBLICATION",
    title: "Personal Engineering Blog",
    description:
      "Technical deep dives on iOS architecture, Swift concurrency, memory leaks, and cross-platform engineering.",
    meta: "Next.js · MDX · TypeScript",
    url: "https://blog.alananaya.dev/",
    cta: "blog.alananaya.dev",
  },
  {
    category: "ARTICLE · DEV.TO",
    title: "Optimizing Xcode Workflows with AI",
    description:
      "Pragmatic guide to integrating generative AI into Xcode for Swift refactoring, test generation, and safe code reviews.",
    meta: "Xcode · Swift · AI Workflows",
    url: "https://dev.to/alananayadev",
    cta: "dev.to/alananayadev",
  },
  {
    category: "CONSULTING",
    title: "Enterprise & Client Mobile Systems",
    description:
      "Tailored native iOS, Android, and React Native delivery for startup founders and enterprise partners across the Americas.",
    meta: "Swift · Kotlin · React Native",
    url: null,
    cta: "Private Codebases",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-24">
      {/* Architectural Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--border-hairline)] mb-10">
        <div>
          <span className="block font-mono text-xs tracking-[0.14em] uppercase text-[var(--accent)] mb-2">
            03 // Selected Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[var(--fg-primary)]">
            Products &amp; Writing
          </h2>
        </div>
        <p className="text-sm text-[var(--fg-muted)] max-w-md sm:text-right">
          Independent mobile apps shipped to production alongside technical
          writing on iOS engineering.
        </p>
      </div>

      {/* Published Apps Grid (2x2 Architectural Bento) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
        {publishedApps.map((app) => {
          const Schematic = app.Schematic;
          return (
            <SpotlightCard
              key={app.title}
              className="flex flex-col justify-between overflow-hidden group"
            >
              <div>
                {/* Monochrome Blueprint Schematic Header */}
                <div className="h-32 px-3 py-2 border-b border-[var(--border-hairline)] bg-[var(--bg-surface-subtle)] flex items-center justify-center">
                  <Schematic />
                </div>

                {/* Body */}
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 mb-3 font-mono text-[11px]">
                    <span className="text-[var(--fg-muted)]">{app.tag}</span>
                    <span className="inline-flex items-center gap-1.5 text-[var(--fg-secondary)]">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[var(--status-active)]"
                        aria-hidden="true"
                      />
                      {app.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-[var(--fg-primary)] mb-2">
                    {app.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[var(--fg-muted)] leading-relaxed mb-4">
                    {app.description}
                  </p>

                  <ul className="space-y-1.5 mb-5">
                    {app.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[var(--fg-secondary)]"
                      >
                        <span
                          className="font-mono text-[var(--fg-subtle)] select-none"
                          aria-hidden="true"
                        >
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {app.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface-subtle)] font-mono text-[10px] text-[var(--fg-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Clean Footer Link */}
              <div className="px-5 sm:px-6 py-3.5 border-t border-[var(--border-hairline)] bg-[var(--bg-surface-subtle)]">
                <a
                  href={app.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full font-mono text-xs text-[var(--fg-secondary)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>{app.domain}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </SpotlightCard>
          );
        })}
      </div>

      {/* Editorial Writing & Consulting Index */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden divide-y divide-[var(--border-hairline)]">
        {writingAndConsulting.map((item) => {
          const inner = (
            <div className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-6">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5 mb-1">
                  <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--accent)]">
                    {item.category}
                  </span>
                  <span className="text-[var(--fg-subtle)]">·</span>
                  <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                    {item.meta}
                  </span>
                </div>
                <h3 className="text-base font-semibold tracking-[-0.015em] text-[var(--fg-primary)] mb-1">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--fg-muted)] leading-relaxed max-w-2xl">
                  {item.description}
                </p>
              </div>

              <div className="shrink-0 font-mono text-xs inline-flex items-center gap-1 text-[var(--fg-secondary)] group-hover:text-[var(--accent)] transition-colors">
                <span>{item.cta}</span>
                {item.url && <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />}
              </div>
            </div>
          );

          return item.url ? (
            <a
              key={item.title}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block hover:bg-[var(--bg-surface-subtle)] transition-colors"
            >
              {inner}
            </a>
          ) : (
            <div key={item.title}>{inner}</div>
          );
        })}
      </div>
    </section>
  );
}
