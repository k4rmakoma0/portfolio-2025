import React, { useState } from "react";
import {
  Briefcase,
  MapPin,
  Calendar,
  Plane,
  Building2,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  GraduationCap,
  Layers,
  Radio,
  Compass,
} from "lucide-react";

export default function ExperienceSection() {
  const [filter, setFilter] = useState("all");

  const experiences = [
    {
      id: "luxoft-united",
      category: "aviation",
      title: "Senior iOS Developer",
      company: "Luxoft",
      client: "United Airlines",
      location: "Remote (US Timezone)",
      period: "March 2025 - Present",
      isCurrent: true,
      tagline: "Enterprise iOS Application Development & Feature Delivery",
      description:
        "Contributing as a Senior iOS Developer at Luxoft for United Airlines, focusing on feature development, code modernization, and delivering reliable mobile experiences. Collaborating within a global cross-functional agile team to implement user-facing capabilities, refactor existing codebases, and optimize development workflows.",
      detailedAccomplishments: [
        {
          title: "Native iOS Feature Implementation",
          detail:
            "Designed and built new modules for United Airlines' iOS applications using Swift, SwiftUI, and UIKit, ensuring intuitive interactions and consistent UI standards.",
        },
        {
          title: "Legacy Code Refactoring & Modernization",
          detail:
            "Refactored existing UIKit code into clean, modern Swift and SwiftUI patterns, improving code readability, modularity, and overall maintainability.",
        },
        {
          title: "CI/CD & Release Automation",
          detail:
            "Collaborated on streamlining deployment pipelines using Fastlane and GitHub Actions, speeding up test distribution and app release cycles.",
        },
        {
          title: "API Integration & Cross-Team Collaboration",
          detail:
            "Partnered directly with backend engineers and QA teams to integrate REST APIs smoothly, handle edge cases, and maintain app stability.",
        },
        {
          title: "Code Quality & Mentorship",
          detail:
            "Participated actively in architectural discussions, thorough pull request reviews, and mentoring fellow developers on modern iOS practices.",
        },
      ],
      technologies: [
        "Swift",
        "SwiftUI",
        "UIKit",
        "iOS",
        "Architecture",
        "REST APIs",
        "CI/CD",
        "Fastlane",
        "XCTest",
        "Git",
      ],
    },
    {
      id: "globant",
      category: "fintech",
      title: "iOS Mobile Developer & Tech Lead",
      company: "Globant",
      client: "Citibanamex, BAZ SuperApp & Mental Health Startup",
      location: "Zapopan, Mexico",
      period: "November 2021 - March 2025",
      isCurrent: false,
      tagline: "Large-Scale FinTech Mobile Platforms & AI Integrations",
      description:
        "Served as an iOS engineer and tech lead on large-scale mobile initiatives, delivering high-performance applications with modern architectures for millions of active daily users.",
      detailedAccomplishments: [
        {
          title: "BAZ SuperApp 'My Purchases' Module",
          detail:
            "Led the end-to-end iOS development of the high-traffic 'My Purchases' commerce module, serving millions of active users daily in Mexico with instant payment verification.",
        },
        {
          title: "Citibanamex Mobile Banking Rebranding",
          detail:
            "Contributed to Citibanamex’s flagship mobile banking iOS application, driving the technical migration and UI rebranding to Banamex with strict financial security standards.",
        },
        {
          title: "AI Mental Health App Tech Leadership",
          detail:
            "Served as iOS Tech Lead for a Toronto-based mental health platform, integrating ChatGPT APIs for real-time personalized conversational support.",
        },
        {
          title: "Architecture & Performance Optimization",
          detail:
            "Achieved a 30% reduction in RAM consumption and up to 90% reduction in peak CPU spikes through strategic architecture refactoring and reactive data binding.",
        },
      ],
      technologies: [
        "Swift",
        "SwiftUI",
        "UIKit",
        "MVVM-C",
        "Combine",
        "ChatGPT API",
        "Instruments",
        "Unit Testing",
        "SCRUM",
      ],
    },
    {
      id: "freelance",
      category: "consumer",
      title: "Senior Web & Mobile Solutions Engineer",
      company: "Self-Employed / Independent Consultant",
      location: "Remote",
      period: "June 2015 - Present",
      isCurrent: false,
      tagline: "End-to-End Product Engineering & Native/Cross-Platform Apps",
      description:
        "Building and shipping full-lifecycle mobile and web products for diverse international startups and clients, driving technical roadmaps from conception to store releases.",
      detailedAccomplishments: [
        {
          title: "Published Mobile Applications",
          detail:
            "Created and shipped PhoneTrackr, ToPoLi, and VenueVent across the Apple App Store and Google Play, implementing modern design patterns and automated cloud sync.",
        },
        {
          title: "Cross-Platform & Native Versatility",
          detail:
            "Delivered native iOS (Swift/SwiftUI/Obj-C), Android (Kotlin), and hybrid apps (Flutter, React Native) tailored to client budgets and speed-to-market targets.",
        },
        {
          title: "Full-Stack Web & Automation",
          detail:
            "Built responsive web applications with React, Next.js, and TypeScript, backed by Node.js and automated Python workflow scripts.",
        },
      ],
      technologies: [
        "Swift",
        "SwiftUI",
        "Kotlin",
        "Flutter",
        "React",
        "Next.js",
        "Node.js",
        "TypeScript",
        "Python",
      ],
    },
    {
      id: "oomovil",
      category: "consumer",
      title: "Full Stack Developer",
      company: "oOMovil",
      location: "Guadalajara, Mexico",
      period: "November 2020 - November 2021",
      isCurrent: false,
      tagline: "Mobile & MERN Stack Product Engineering",
      description:
        "Delivered full-stack web and mobile systems for commercial clients, modernizing legacy mobile apps while building greenfield platforms.",
      detailedAccomplishments: [
        {
          title: "Full Stack Architecture",
          detail:
            "Architected and deployed responsive MERN applications (MongoDB, Express, React, Node.js) paired with REST APIs.",
        },
        {
          title: "iOS Legacy Modernization",
          detail:
            "Refactored legacy Objective-C code into modern Swift modules, drastically improving app maintainability and launch stability.",
        },
      ],
      technologies: [
        "React",
        "Node.js",
        "Swift",
        "React Native",
        "Objective-C",
        "MongoDB",
        "MySQL",
      ],
    },
    {
      id: "ibm",
      category: "systems",
      title: "IT Specialist",
      company: "IBM",
      location: "El Salto, Jalisco, Mexico",
      period: "October 2016 - May 2019",
      isCurrent: false,
      tagline: "Enterprise Cloud Infrastructure & System Automation",
      description:
        "Managed enterprise-grade server infrastructure and built internal automation tools for Fortune 500 accounts across private cloud environments.",
      detailedAccomplishments: [
        {
          title: "Enterprise Systems Administration",
          detail:
            "Administered AIX, Linux, and Windows Server infrastructure supporting high-availability enterprise services.",
        },
        {
          title: "Team Tracking Tool (TTT)",
          detail:
            "Engineered the internal 'TTT' productivity and ticketing suite, significantly accelerating ticket turnaround for global client accounts.",
        },
        {
          title: "Infrastructure Automation",
          detail:
            "Automated provisioning and maintenance routines using Shell scripts, standardizing OS templates across IBM private cloud VPS instances.",
        },
      ],
      technologies: [
        "AIX",
        "Linux",
        "Windows Server",
        "VMware",
        "AWS",
        "Bash & Shell",
        "System Automation",
      ],
    },
    {
      id: "hpe",
      category: "systems",
      title: "ABAP Developer & Business Analyst Intern",
      company: "Hewlett Packard Enterprise (HPE)",
      location: "Guadalajara, Mexico",
      period: "February 2016 - October 2016",
      isCurrent: false,
      tagline: "SAP R/3 SD Module & Business Process Optimization",
      description:
        "Specialized in the SAP R/3 Sales and Distribution (SD) enterprise module, authoring custom ABAP enhancements for corporate clients.",
      detailedAccomplishments: [
        {
          title: "ABAP Development & Customization",
          detail:
            "Designed and deployed custom ABAP reports and functional enhancements streamlining corporate order processing.",
        },
      ],
      technologies: [
        "SAP R/3",
        "ABAP",
        "Sales & Distribution",
        "SQL",
        "Enterprise Workflows",
      ],
    },
  ];

  const filteredExperiences =
    filter === "all"
      ? experiences
      : filter === "aviation"
      ? experiences.filter((e) => e.category === "aviation")
      : filter === "fintech"
      ? experiences.filter((e) => e.category === "fintech")
      : experiences.filter((e) => e.category === "systems" || e.category === "consumer");

  return (
    <section id="experience" className="fade-in scroll-mt-28">
      {/* Section Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs uppercase tracking-widest text-sky-300 mb-3 border border-sky-400/20">
          <Briefcase className="w-3.5 h-3.5" />
          <span>Track Record & Roles</span>
        </div>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extralight text-white tracking-tight">
          Professional <span className="font-normal text-gradient-sky">Experience</span>
        </h2>
        <p className="text-white/60 font-light mt-3 max-w-xl mx-auto text-sm sm:text-base">
          From enterprise iOS software for United Airlines to high-scale financial apps and independent products.
        </p>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          {[
            { id: "all", label: "All Experience", count: experiences.length },
            { id: "aviation", label: "✈️ United Airlines (Luxoft)", count: 1 },
            { id: "fintech", label: "💳 FinTech & Globant", count: 1 },
            { id: "systems", label: "⚙️ Infrastructure & Products", count: 4 },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-light transition-all duration-300 ${
                filter === tab.id
                  ? "bg-white text-black shadow-lg shadow-white/20 font-medium scale-105"
                  : "glass-panel text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Experience Cards Container */}
      <div className="space-y-8 max-w-5xl mx-auto">
        {filteredExperiences.map((exp, index) => {
          const isAviation = exp.id === "luxoft-united";

          return (
            <div
              key={exp.id}
              className={`rounded-3xl transition-all duration-500 overflow-hidden ${
                isAviation
                  ? "glass-panel-airline p-7 sm:p-9 border-2 border-sky-400/40 shadow-2xl shadow-sky-950/60"
                  : "glass-panel p-7 sm:p-8 hover:border-white/25"
              }`}
            >
              {/* Top Banner / Badge Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  {exp.isCurrent && (
                    <span className="px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 text-xs font-medium flex items-center gap-1.5 animate-pulse">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Current Role
                    </span>
                  )}
                  {isAviation && (
                    <span className="px-3 py-1 rounded-full bg-sky-400/20 border border-sky-400/40 text-sky-200 text-xs font-medium flex items-center gap-1.5">
                      <Plane className="w-3.5 h-3.5 -rotate-45 text-sky-300" />
                      Client: United Airlines
                    </span>
                  )}
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/70 text-xs font-light">
                    {exp.company}
                  </span>
                </div>

                <div className="flex items-center gap-1 text-white/60 text-xs sm:text-sm font-mono">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Title & Organization Header */}
              <div className="mb-4">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-normal text-white">
                  {exp.title}
                </h3>
                <p className="text-sm sm:text-base text-sky-300 font-light mt-1">
                  {exp.tagline}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-white/60 font-light mt-2">
                  <div className="flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>{exp.company}</span>
                    {exp.client && <span>({exp.client})</span>}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Overview Description */}
              <p className="text-white/85 text-sm sm:text-base font-light leading-relaxed mb-6">
                {exp.description}
              </p>

              {/* Detailed Accomplishments */}
              {exp.detailedAccomplishments && (
                <div className="mb-6 pt-5 border-t border-white/10">
                  <h4 className="text-xs uppercase tracking-widest text-white/50 font-mono mb-4">
                    Key Technical Deliverables & Impact
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {exp.detailedAccomplishments.map((item, idx) => (
                      <div
                        key={idx}
                        className={`p-3.5 rounded-2xl border transition-all ${
                          isAviation
                            ? "bg-sky-950/40 border-sky-400/20 hover:border-sky-400/40"
                            : "bg-white/5 border-white/10 hover:bg-white/10"
                        }`}
                      >
                        <div className="flex items-start gap-2 mb-1">
                          <CheckCircle2
                            className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                              isAviation ? "text-sky-300" : "text-emerald-400"
                            }`}
                          />
                          <h5 className="text-sm font-medium text-white">{item.title}</h5>
                        </div>
                        <p className="text-xs text-white/70 font-light leading-relaxed pl-6">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tech Stack Badges */}
              <div className="pt-4 border-t border-white/10">
                <span className="text-[11px] uppercase tracking-wider text-white/50 block mb-2 font-mono">
                  Technologies & Ecosystem
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className={`px-2.5 py-1 rounded-lg text-xs font-light border ${
                        isAviation
                          ? "bg-sky-950/30 border-sky-400/30 text-sky-200"
                          : "bg-white/5 border-white/10 text-white/70"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modern Education Card */}
      <div className="mt-14 max-w-5xl mx-auto glass-panel rounded-3xl p-8 sm:p-10 border border-white/10 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
          <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300 shadow-inner flex-shrink-0">
            <GraduationCap className="w-8 h-8" />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2 mb-2">
              <span className="text-xs font-mono uppercase tracking-widest text-indigo-300">
                Academic Foundation
              </span>
              <span className="text-xs text-white/50 font-mono">August 2013 - July 2016</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-normal text-white mb-1">
              B.S. in Computer Systems Engineering
            </h4>
            <p className="text-white/70 font-light text-sm mb-3">
              Universidad del Valle de México (UVM), Zapopan Campus
            </p>
            <p className="text-white/60 text-xs font-light leading-relaxed max-w-3xl">
              Specialized coursework in software architecture, operating systems, data structures, algorithm optimization, distributed computing, and relational database management systems.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

