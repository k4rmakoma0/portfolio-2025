import React from "react";
import { ArrowUpRight, Globe, Coffee } from "lucide-react";
import SpotlightCard from "../ui/SpotlightCard";

const capabilityDomains = [
  {
    index: "01",
    title: "Apple & iOS Core",
    summary:
      "Native iOS engineering from enterprise UIKit modernization to pure SwiftUI.",
    skills: [
      "Swift 6",
      "SwiftUI",
      "UIKit",
      "Combine",
      "Async/Await",
      "CoreData",
      "CloudKit",
      "XCTest",
      "Instruments",
    ],
  },
  {
    index: "02",
    title: "Android & Cross-Platform",
    summary:
      "Production Android apps and multi-platform mobile delivery across both stores.",
    skills: [
      "Kotlin",
      "Android SDK",
      "Jetpack Compose",
      "Coroutines",
      "SQLite / Room",
      "Flutter & Dart",
      "React Native",
    ],
  },
  {
    index: "03",
    title: "Architecture & Quality",
    summary:
      "Modular boundaries, predictable state flow, and measurable performance.",
    skills: [
      "Modular SPM",
      "Clean Architecture",
      "MVVM-C",
      "Memory & CPU Profiling",
      "Unit & UI Testing",
      "REST & GraphQL",
      "Code Reviews",
    ],
  },
  {
    index: "04",
    title: "Web, CI/CD & Cloud",
    summary:
      "Full-stack web companions and automated release pipelines from CI to store launch.",
    skills: [
      "TypeScript",
      "React & Next.js",
      "Node.js",
      "Fastlane",
      "GitHub Actions",
      "CI/CD",
      "Docker",
      "AWS",
    ],
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24">
      {/* Architectural Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--border-hairline)] mb-10">
        <div>
          <span className="block font-mono text-xs tracking-[0.14em] uppercase text-[var(--accent)] mb-2">
            01 // Profile &amp; Architecture
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[var(--fg-primary)]">
            Engineering Philosophy
          </h2>
        </div>
        <p className="text-sm text-[var(--fg-muted)] max-w-md sm:text-right">
          Clean architecture, measurable performance, and software built to
          endure daily use by millions.
        </p>
      </div>

      {/* Editorial Narrative & Context (2 columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        <SpotlightCard className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <blockquote className="text-lg sm:text-xl font-medium tracking-[-0.015em] text-[var(--fg-primary)] leading-snug mb-5 pl-4 border-l-2 border-[var(--accent)]">
              &ldquo;Great mobile engineering isn&rsquo;t just about clean
              code&mdash;it&rsquo;s about building responsive, dependable
              software people trust every day.&rdquo;
            </blockquote>
            <p className="text-sm sm:text-[15px] text-[var(--fg-secondary)] leading-relaxed mb-4">
              Over the past decade I&rsquo;ve worked across the full software
              spectrum&mdash;from enterprise systems administration at IBM and
              high-traffic banking apps at Globant to native iOS feature
              delivery and UIKit-to-SwiftUI modernization for United Airlines at
              Luxoft.
            </p>
            <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
              My focus is always on modular iOS and Android codebases, testable
              boundaries, smooth frame rates, and pragmatic collaboration across
              mobile, backend, QA, and product teams.
            </p>
          </div>
        </SpotlightCard>

        <div className="lg:col-span-5 grid grid-cols-1 gap-6">
          {/* Languages & Remote Sync */}
          <SpotlightCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                Global Collaboration
              </span>
              <Globe className="w-4 h-4 text-[var(--fg-subtle)]" aria-hidden="true" />
            </div>
            <div className="space-y-3 mb-4">
              <div className="flex items-baseline justify-between gap-2 pb-2.5 border-b border-[var(--border-hairline)]">
                <div>
                  <div className="text-sm font-medium text-[var(--fg-primary)]">
                    English
                  </div>
                  <div className="text-xs text-[var(--fg-muted)]">
                    Daily standups &amp; architecture reviews with US teams
                  </div>
                </div>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded border border-[var(--accent-border)] bg-[var(--accent-subtle)] text-[var(--accent)] shrink-0">
                  C1 Advanced
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <div className="text-sm font-medium text-[var(--fg-primary)]">
                    Spanish
                  </div>
                  <div className="text-xs text-[var(--fg-muted)]">
                    Guadalajara, MX · US Central Timezone
                  </div>
                </div>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface-subtle)] text-[var(--fg-secondary)] shrink-0">
                  Native
                </span>
              </div>
            </div>
          </SpotlightCard>

          {/* Beyond the Terminal */}
          <SpotlightCard className="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                  Beyond the Terminal
                </span>
                <Coffee className="w-4 h-4 text-[var(--fg-subtle)]" aria-hidden="true" />
              </div>
              <p className="text-sm text-[var(--fg-secondary)] leading-relaxed mb-4">
                Off the keyboard you&rsquo;ll find me on the football pitch,
                exploring specialty coffee shops, or documenting iOS patterns on
                my blog and Dev.to.
              </p>
            </div>
            <a
              href="https://blog.alananaya.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-[var(--accent)] hover:text-[var(--accent-strong)] hover:underline underline-offset-4 self-start transition-colors"
            >
              <span>blog.alananaya.dev</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </SpotlightCard>
        </div>
      </div>

      {/* Technical Capabilities Matrix (No percentage bars) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {capabilityDomains.map((domain) => (
          <SpotlightCard key={domain.index} className="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="font-mono text-[11px] text-[var(--accent)]">
                  {domain.index} /
                </span>
                <h3 className="text-base font-semibold tracking-[-0.015em] text-[var(--fg-primary)]">
                  {domain.title}
                </h3>
              </div>
              <p className="text-xs text-[var(--fg-muted)] leading-relaxed mb-4">
                {domain.summary}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {domain.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface-subtle)] font-mono text-[11px] text-[var(--fg-secondary)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
