import React, { useState, useMemo } from "react";
import { ChevronDown, MapPin, GraduationCap } from "lucide-react";

const experiences = [
  {
    id: "luxoft-united",
    category: "aviation",
    title: "Senior iOS Developer",
    company: "Luxoft",
    client: "United Airlines",
    location: "Remote · US Timezone",
    period: "2025 — PRESENT",
    fullPeriod: "March 2025 — Present",
    isCurrent: true,
    tagline: "Enterprise iOS feature delivery & UIKit-to-SwiftUI modernization",
    description:
      "Contributing as a Senior iOS Developer at Luxoft for United Airlines, focusing on native feature development, legacy code modernization, and reliable mobile releases within a global cross-functional engineering team.",
    deliverables: [
      {
        title: "Native iOS Feature Delivery",
        detail:
          "Designed and built new modules for United Airlines' iOS applications using Swift, SwiftUI, and UIKit with consistent native interaction standards.",
      },
      {
        title: "Legacy Refactoring & Modernization",
        detail:
          "Refactored legacy UIKit code into modular Swift and SwiftUI patterns, improving readability, testability, and long-term maintainability.",
      },
      {
        title: "CI/CD & Release Automation",
        detail:
          "Streamlined build and test distribution pipelines with Fastlane and GitHub Actions to accelerate release cycles.",
      },
      {
        title: "API Integration & Quality Mentorship",
        detail:
          "Partnered closely with backend engineers and QA on REST API integrations, architectural reviews, pull requests, and mentoring.",
      },
    ],
    technologies: [
      "Swift",
      "SwiftUI",
      "UIKit",
      "Modular SPM",
      "REST APIs",
      "Fastlane",
      "GitHub Actions",
      "XCTest",
    ],
  },
  {
    id: "globant",
    category: "fintech",
    title: "iOS Mobile Developer & Tech Lead",
    company: "Globant",
    client: "Citibanamex · BAZ SuperApp · AI Mental Health Startup",
    location: "Zapopan, MX",
    period: "2021 — 2025",
    fullPeriod: "November 2021 — March 2025",
    isCurrent: false,
    tagline:
      "High-scale FinTech mobile platforms, AI integrations & performance tuning",
    description:
      "Served as iOS engineer and tech lead on large-scale banking, super-app commerce, and AI initiatives serving millions of daily active users.",
    deliverables: [
      {
        title: "BAZ SuperApp 'My Purchases' Module",
        detail:
          "Led end-to-end iOS engineering of the high-traffic commerce module serving millions of active users in Mexico with instant payment verification.",
      },
      {
        title: "Citibanamex Mobile Banking Rebranding",
        detail:
          "Contributed to the flagship mobile banking iOS app, driving technical migration and UI rebranding to Banamex under strict financial security requirements.",
      },
      {
        title: "AI Mental Health App Tech Leadership",
        detail:
          "Acted as iOS Tech Lead for a Toronto-based mental health platform, integrating ChatGPT APIs for real-time personalized conversational support.",
      },
      {
        title: "Measured Performance Optimization",
        detail:
          "Reduced RAM footprint by 30% and peak CPU spikes by up to 90% through architectural refactoring, Instruments profiling, and reactive data binding.",
      },
    ],
    technologies: [
      "Swift",
      "SwiftUI",
      "UIKit",
      "MVVM-C",
      "Combine",
      "Instruments",
      "ChatGPT API",
      "Unit Testing",
    ],
  },
  {
    id: "freelance",
    category: "products",
    title: "Senior Web & Mobile Solutions Engineer",
    company: "Independent Consultant",
    client: null,
    location: "Remote",
    period: "2015 — PRESENT",
    fullPeriod: "June 2015 — Present",
    isCurrent: false,
    tagline: "End-to-end native, cross-platform & full-stack product delivery",
    description:
      "Shipping full-lifecycle mobile and web products for international startups and independent releases from architecture to App Store and Google Play launch.",
    deliverables: [
      {
        title: "Published Consumer Apps (iOS & Android)",
        detail:
          "Engineered and shipped WiseSpend, PhoneTrackr, ToPoLi, and VenueVent across the Apple App Store and Google Play with native mobile UX and local/cloud persistence.",
      },
      {
        title: "Native iOS, Android & Cross-Platform Delivery",
        detail:
          "Built native iOS (Swift/SwiftUI/Obj-C), native Android (Kotlin/Jetpack Compose), Flutter, and React Native products tailored to performance and product goals.",
      },
      {
        title: "Full-Stack Web & Automation",
        detail:
          "Delivered responsive React, Next.js, and TypeScript applications backed by Node.js services and Python workflow automation.",
      },
    ],
    technologies: [
      "Swift",
      "SwiftUI",
      "Kotlin",
      "Jetpack Compose",
      "Android",
      "Flutter",
      "React",
      "Next.js",
      "Node.js",
      "TypeScript",
    ],
  },
  {
    id: "oomovil",
    category: "products",
    title: "Full Stack & Mobile Developer",
    company: "oOMovil",
    client: null,
    location: "Guadalajara, MX",
    period: "2020 — 2021",
    fullPeriod: "November 2020 — November 2021",
    isCurrent: false,
    tagline: "MERN web platforms & Objective-C to Swift migration",
    description:
      "Engineered full-stack web and mobile products for commercial clients while modernizing legacy iOS codebases.",
    deliverables: [
      {
        title: "Full-Stack MERN Architecture",
        detail:
          "Architected and shipped responsive web platforms with MongoDB, Express, React, Node.js, and structured REST APIs.",
      },
      {
        title: "iOS Legacy Modernization",
        detail:
          "Migrated legacy Objective-C modules into clean Swift components, significantly improving launch stability and maintainability.",
      },
    ],
    technologies: [
      "Swift",
      "Objective-C",
      "React Native",
      "React",
      "Node.js",
      "MongoDB",
      "MySQL",
    ],
  },
  {
    id: "ibm",
    category: "systems",
    title: "IT Specialist",
    company: "IBM",
    client: null,
    location: "El Salto, Jalisco, MX",
    period: "2016 — 2019",
    fullPeriod: "October 2016 — May 2019",
    isCurrent: false,
    tagline: "Enterprise private cloud infrastructure & internal tooling",
    description:
      "Managed mission-critical server infrastructure and built internal automation tools supporting Fortune 500 enterprise accounts.",
    deliverables: [
      {
        title: "Enterprise Systems Administration",
        detail:
          "Administered AIX, Linux, and Windows Server environments supporting high-availability enterprise workloads.",
      },
      {
        title: "Team Tracking Tool (TTT)",
        detail:
          "Engineered the internal 'TTT' ticketing and productivity suite, accelerating ticket turnaround across global client accounts.",
      },
      {
        title: "Infrastructure Automation",
        detail:
          "Automated OS provisioning and maintenance routines via Shell scripts across IBM private cloud VPS templates.",
      },
    ],
    technologies: [
      "Linux",
      "AIX",
      "Windows Server",
      "VMware",
      "AWS",
      "Bash & Shell",
    ],
  },
  {
    id: "hpe",
    category: "systems",
    title: "ABAP Developer & Business Analyst Intern",
    company: "Hewlett Packard Enterprise (HPE)",
    client: null,
    location: "Guadalajara, MX",
    period: "2016",
    fullPeriod: "February 2016 — October 2016",
    isCurrent: false,
    tagline: "SAP R/3 Sales & Distribution custom ABAP enhancements",
    description:
      "Focused on the SAP R/3 Sales and Distribution (SD) enterprise module, delivering custom ABAP reports and order-processing enhancements.",
    deliverables: [
      {
        title: "ABAP Development & Reporting",
        detail:
          "Designed and deployed custom ABAP reports and functional enhancements that streamlined corporate order workflows.",
      },
    ],
    technologies: ["SAP R/3", "ABAP", "Sales & Distribution", "SQL"],
  },
];

const filterTabs = [
  { id: "all", label: "All", count: experiences.length },
  { id: "aviation", label: "Aviation", count: 1 },
  { id: "fintech", label: "FinTech", count: 1 },
  { id: "other", label: "Product & Systems", count: 4 },
];

export default function ExperienceSection() {
  const [filter, setFilter] = useState("all");
  const [openIds, setOpenIds] = useState(() => new Set(["luxoft-united"]));

  const filteredExperiences = useMemo(() => {
    if (filter === "all") return experiences;
    if (filter === "aviation") {
      return experiences.filter((e) => e.category === "aviation");
    }
    if (filter === "fintech") {
      return experiences.filter((e) => e.category === "fintech");
    }
    return experiences.filter(
      (e) => e.category === "products" || e.category === "systems"
    );
  }, [filter]);

  const allExpanded =
    filteredExperiences.length > 0 &&
    filteredExperiences.every((exp) => openIds.has(exp.id));

  const toggleItem = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleFilterChange = (nextFilter) => {
    setFilter(nextFilter);
    if (nextFilter !== "all") {
      const firstMatch = experiences.find((e) =>
        nextFilter === "aviation"
          ? e.category === "aviation"
          : nextFilter === "fintech"
          ? e.category === "fintech"
          : e.category === "products" || e.category === "systems"
      );
      if (firstMatch) {
        setOpenIds((prev) => {
          const next = new Set(prev);
          next.add(firstMatch.id);
          return next;
        });
      }
    }
  };

  const handleToggleAll = () => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (allExpanded) {
        filteredExperiences.forEach((exp) => next.delete(exp.id));
      } else {
        filteredExperiences.forEach((exp) => next.add(exp.id));
      }
      return next;
    });
  };

  return (
    <section id="experience" className="scroll-mt-24">
      {/* Architectural Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--border-hairline)] mb-8">
        <div>
          <span className="block font-mono text-xs tracking-[0.14em] uppercase text-[var(--accent)] mb-2">
            02 // Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[var(--fg-primary)]">
            Career Timeline
          </h2>
        </div>
        <p className="text-sm text-[var(--fg-muted)] max-w-md sm:text-right">
          Expand any entry to inspect key architectural deliverables and stack.
        </p>
      </div>

      {/* Controls Bar: Monochrome + Tech Blue Filters & Expand/Collapse All */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <div
          role="group"
          aria-label="Filter experience by domain"
          className="inline-flex flex-wrap items-center gap-1.5"
        >
          {filterTabs.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleFilterChange(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1.5 border ${
                  isActive
                    ? "bg-[var(--accent-subtle)] border-[var(--accent-border)] text-[var(--fg-primary)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--fg-muted)] hover:text-[var(--fg-primary)] hover:border-[var(--border-strong)]"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-[10px] ${
                    isActive ? "text-[var(--accent)]" : "text-[var(--fg-subtle)]"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleToggleAll}
          aria-expanded={allExpanded}
          className="px-3 py-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-mono text-[var(--fg-muted)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition-colors"
        >
          {allExpanded ? "Collapse all" : "Expand all"}
        </button>
      </div>

      {/* Vertical Technical Timeline with Smooth Cross-Browser Accordions */}
      <div className="relative pl-5 sm:pl-7 border-l border-[var(--border-hairline)] space-y-4">
        {filteredExperiences.map((exp) => {
          const isOpen = openIds.has(exp.id);
          const panelId = `exp-panel-${exp.id}`;
          const triggerId = `exp-trigger-${exp.id}`;

          return (
            <div key={exp.id} className="relative">
              {/* Animated Timeline Node */}
              <span
                aria-hidden="true"
                className={`absolute -left-[25px] sm:-left-[33px] top-6 w-2.5 h-2.5 rounded-full border transition-all duration-300 ${
                  isOpen
                    ? "bg-[var(--accent)] border-[var(--accent)] shadow-[0_0_0_4px_var(--accent-subtle)]"
                    : exp.isCurrent
                    ? "bg-[var(--fg-primary)] border-[var(--fg-primary)]"
                    : "bg-[var(--bg-canvas)] border-[var(--border-strong)]"
                }`}
              />

              <article
                className={`relative rounded-xl border bg-[var(--bg-surface)] transition-colors duration-300 overflow-hidden ${
                  isOpen
                    ? "border-[var(--accent-border)]"
                    : "border-[var(--border-hairline)] hover:border-[var(--border-strong)]"
                }`}
              >
                {/* Surgical Tech Blue Active Left Bar */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 left-0 w-[2px] bg-[var(--accent)] transition-opacity duration-300 ${
                    isOpen ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Accessible Heading + Button Trigger */}
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(exp.id)}
                    className="w-full text-left p-5 sm:p-6 flex flex-col gap-2 hover:bg-[var(--bg-surface-subtle)] transition-colors"
                  >
                    <span className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 w-full">
                      <span className="flex items-start sm:items-center gap-2.5 min-w-0">
                        <ChevronDown
                          data-open={isOpen}
                          className={`exp-chevron w-4 h-4 shrink-0 mt-0.5 sm:mt-0 ${
                            isOpen
                              ? "text-[var(--accent)]"
                              : "text-[var(--fg-muted)]"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 min-w-0">
                          <span className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[var(--fg-primary)]">
                            {exp.title}
                          </span>
                          <span className="text-sm text-[var(--fg-muted)]">
                            @{" "}
                            <span className="text-[var(--fg-secondary)] font-medium">
                              {exp.company}
                            </span>
                          </span>
                          {exp.isCurrent && (
                            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-subtle)] font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-[var(--status-active)]"
                                aria-hidden="true"
                              />
                              Current
                            </span>
                          )}
                        </span>
                      </span>

                      <span
                        className={`pl-6 sm:pl-0 font-mono text-xs shrink-0 transition-colors ${
                          isOpen
                            ? "text-[var(--accent)]"
                            : "text-[var(--fg-muted)]"
                        }`}
                      >
                        {exp.period}
                      </span>
                    </span>

                    <span className="pl-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs sm:text-sm text-[var(--fg-muted)] w-full">
                      <span>{exp.tagline}</span>
                      {exp.client && (
                        <span className="font-mono text-[11px] text-[var(--fg-subtle)]">
                          Client: {exp.client}
                        </span>
                      )}
                    </span>
                  </button>
                </h3>

                {/* Animated Accordion Body (Grid 0fr -> 1fr + Staggered Reveal) */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  data-open={isOpen}
                  className="exp-accordion-panel"
                >
                  <div className="exp-accordion-inner">
                    <div className="exp-accordion-content px-5 sm:px-6 pb-6 pt-4 border-t border-[var(--border-hairline)] bg-[var(--bg-surface-subtle)]">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-[var(--fg-subtle)] mb-4">
                        <span>{exp.fullPeriod}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin
                            className="w-3 h-3 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                          {exp.location}
                        </span>
                      </div>

                      <p className="text-sm text-[var(--fg-secondary)] leading-relaxed mb-5 max-w-3xl">
                        {exp.description}
                      </p>

                      {/* Staggered Deliverables */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
                        {exp.deliverables.map((item, idx) => (
                          <div
                            key={item.title}
                            style={{ "--stagger-delay": `${70 + idx * 45}ms` }}
                            className="exp-deliverable-item p-3.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-border)]"
                          >
                            <div className="flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-[var(--fg-primary)] mb-1">
                              <span
                                aria-hidden="true"
                                className="w-1 h-1 rounded-full bg-[var(--accent)] shrink-0"
                              />
                              <span>{item.title}</span>
                            </div>
                            <p className="text-xs text-[var(--fg-muted)] leading-relaxed pl-3">
                              {item.detail}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Stack Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] font-mono text-[11px] text-[var(--fg-muted)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>

      {/* Compact Architectural Education Strip */}
      <div className="mt-10 p-5 sm:p-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-subtle)] flex items-center justify-center text-[var(--accent)] shrink-0 mt-0.5">
            <GraduationCap className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)] mb-0.5">
              Education
            </div>
            <div className="text-sm sm:text-base font-semibold text-[var(--fg-primary)]">
              B.S. in Computer Systems Engineering
            </div>
            <div className="text-xs text-[var(--fg-muted)] mt-0.5">
              Universidad del Valle de México (UVM), Zapopan Campus · Software
              Architecture, Operating Systems &amp; Distributed Computing
            </div>
          </div>
        </div>
        <span className="font-mono text-xs text-[var(--fg-muted)] shrink-0 sm:self-start">
          2013 — 2016
        </span>
      </div>
    </section>
  );
}
