import React from "react";
import {
  User,
  Plane,
  Building2,
  Sparkles,
  ShieldCheck,
  Award,
  Target,
  Code,
  Languages,
  Coffee,
  CheckCircle2,
  Cpu,
  Layers,
  ArrowUpRight,
} from "lucide-react";

export default function AboutSection() {
  const coreExpertise = [
    { name: "Native iOS (Swift & SwiftUI)", level: "Principal / Senior", pct: 95 },
    { name: "Enterprise Architecture (SPM / Clean Swift)", level: "Advanced", pct: 92 },
    { name: "REST APIs & App Architecture", level: "Advanced", pct: 90 },
    { name: "Cross-Platform (Kotlin, Flutter, React Native)", level: "Proficient", pct: 85 },
    { name: "Full Stack (React, Next.js, Node.js)", level: "Experienced", pct: 82 },
  ];

  const skillTags = {
    apple: [
      "Swift 5.10+",
      "SwiftUI",
      "UIKit",
      "Combine",
      "Async/Await",
      "Modular SPM",
      "CoreData",
      "CloudKit",
      "XCTest",
      "Instruments",
    ],
    crossPlatform: [
      "Kotlin (Android)",
      "Flutter & Dart",
      "React Native",
      "TypeScript",
      "React 18",
      "Next.js",
      "Tailwind CSS",
    ],
    devopsAndTools: [
      "Fastlane",
      "GitHub Actions",
      "CI/CD",
      "Docker",
      "AWS",
      "Git",
      "REST & GraphQL",
      "Postman",
    ],
  };

  return (
    <section id="about" className="fade-in scroll-mt-28">
      {/* Section Header */}
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs uppercase tracking-widest text-sky-300 mb-3 border border-sky-400/20">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Profile & Focus</span>
        </div>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extralight text-white tracking-tight">
          Engineering <span className="font-normal text-gradient-sky">Mission</span>
        </h2>
        <p className="text-white/60 font-light mt-3 max-w-xl mx-auto text-sm sm:text-base">
          Over 10 years of experience delivering robust mobile applications, from agile projects to large enterprise software.
        </p>
      </div>

      {/* Modern Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-6">
        {/* BENTO ITEM 1: Current Engagement (Luxoft + United Airlines) */}
        <div className="md:col-span-12 lg:col-span-8 glass-panel-airline p-7 sm:p-9 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-sky-500/15 transition-all duration-700" />
          
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-300 shadow-inner">
                <Plane className="w-5 h-5 -rotate-45" />
              </div>
              <div>
                <span className="text-[11px] font-mono tracking-widest text-sky-300 uppercase">
                  Current Role
                </span>
                <h3 className="text-xl sm:text-2xl font-normal text-white">
                  United Airlines <span className="text-white/50 text-base font-light">via Luxoft</span>
                </h3>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 text-xs font-medium flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Active Engagement
            </span>
          </div>

          <div className="space-y-4 text-white/85 font-light leading-relaxed text-sm sm:text-base relative z-10">
            <p>
              As a <strong className="text-white font-medium">Senior iOS Developer at Luxoft</strong>, I work directly on mobile application development for{" "}
              <strong className="text-white font-medium">United Airlines</strong>.
              My core focus is developing new native features in Swift and SwiftUI, refactoring legacy UIKit modules, and delivering reliable iOS experiences.
            </p>
            <p className="text-white/75">
              Collaborating in a global, cross-functional engineering team, I participate in architectural improvements, code reviews, and API integrations, ensuring code quality, testability, and smooth releases across enterprise mobile applications.
            </p>
          </div>

          {/* Key pillars of the role */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6 pt-6 border-t border-sky-400/15 relative z-10">
            <div className="p-3 rounded-xl bg-sky-950/40 border border-sky-400/20">
              <div className="text-sky-300 text-xs font-mono mb-1">01 / NATIVE IOS</div>
              <p className="text-xs text-white/80 font-light">
                Feature development in Swift, SwiftUI, and UIKit.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-sky-950/40 border border-sky-400/20">
              <div className="text-sky-300 text-xs font-mono mb-1">02 / CODE QUALITY</div>
              <p className="text-xs text-white/80 font-light">
                Refactoring, modular code, and automated testing.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-sky-950/40 border border-sky-400/20">
              <div className="text-sky-300 text-xs font-mono mb-1">03 / COLLABORATION</div>
              <p className="text-xs text-white/80 font-light">
                Agile teamwork with QA, backend devs, and product managers.
              </p>
            </div>
          </div>
        </div>

        {/* BENTO ITEM 2: Mission & Philosophy */}
        <div className="md:col-span-12 lg:col-span-4 glass-panel p-7 sm:p-8 rounded-3xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono tracking-widest text-indigo-300 uppercase">
                  Engineering Ethos
                </span>
                <h4 className="text-lg font-normal text-white">Philosophy</h4>
              </div>
            </div>
            <blockquote className="text-white/90 font-light italic leading-relaxed text-sm sm:text-base border-l-2 border-indigo-400/40 pl-4 py-1 mb-5">
              "Great mobile engineering isn't just about clean code — it's about building responsive, reliable software that users can trust every day."
            </blockquote>
            <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
              My focus is always on writing maintainable Swift code, improving architecture, and building user-centric interfaces that perform smoothly.
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
            <span>Primary Focus</span>
            <span className="font-mono text-sky-300 font-medium">Quality & Maintainability</span>
          </div>
        </div>

        {/* BENTO ITEM 3: Core Skills & Architecture */}
        <div className="md:col-span-12 lg:col-span-7 glass-panel p-7 sm:p-8 rounded-3xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-300">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono tracking-widest text-blue-300 uppercase">
                Capabilities
              </span>
              <h4 className="text-lg font-normal text-white">Core Technical Expertise</h4>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            {coreExpertise.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-white/90 font-light">{item.name}</span>
                  <span className="text-white/50 font-mono text-[11px]">{item.level}</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 transition-all duration-1000"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10">
            <span className="text-xs uppercase tracking-wider text-white/50 block mb-3 font-mono">
              Apple Platform Ecosystem
            </span>
            <div className="flex flex-wrap gap-1.5">
              {skillTags.apple.map((tag, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 text-xs font-light hover:bg-white/10 transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* BENTO ITEM 4: Languages & Global Communication */}
        <div className="md:col-span-6 lg:col-span-5 glass-panel p-7 sm:p-8 rounded-3xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                <Languages className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono tracking-widest text-cyan-300 uppercase">
                  Global Collaboration
                </span>
                <h4 className="text-lg font-normal text-white">Languages</h4>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed mb-6">
              Experienced working with distributed engineering squads across the United States, Latin America, and globally in daily technical standups, design reviews, and architectural alignment.
            </p>

            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                <div>
                  <h5 className="text-sm font-medium text-white">English</h5>
                  <p className="text-xs text-white/60 font-light">
                    Full Professional Proficiency (C1) · Daily collaboration with US teams
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-sky-400/15 text-sky-300 text-xs font-mono">
                  C1 Advanced
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                <div>
                  <h5 className="text-sm font-medium text-white">Spanish</h5>
                  <p className="text-xs text-white/60 font-light">Native Speaker</p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-400/15 text-emerald-300 text-xs font-mono">
                  Native
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-white/60">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Based in Guadalajara, MX · Working Remote with US Hours</span>
          </div>
        </div>

        {/* BENTO ITEM 5: Full Stack & Cross-Platform Toolkit */}
        <div className="md:col-span-6 lg:col-span-6 glass-panel p-7 sm:p-8 rounded-3xl">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono tracking-widest text-emerald-300 uppercase">
                Cross-Platform & Web
              </span>
              <h4 className="text-lg font-normal text-white">Extended Tech Stack</h4>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-white/70 font-light mb-4">
            Polyglot capabilities across mobile and modern web technologies to deliver full-spectrum applications.
          </p>

          <div className="flex flex-wrap gap-2 mb-5">
            {skillTags.crossPlatform.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-white/80 text-xs font-light"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10">
            <span className="text-xs uppercase tracking-wider text-white/50 block mb-2 font-mono">
              DevOps & Automation
            </span>
            <div className="flex flex-wrap gap-2">
              {skillTags.devopsAndTools.map((tool, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-sky-950/30 border border-sky-400/20 text-sky-200 text-xs font-light"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* BENTO ITEM 6: Beyond the Terminal */}
        <div className="md:col-span-12 lg:col-span-6 glass-panel p-7 sm:p-8 rounded-3xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-300">
                <Coffee className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono tracking-widest text-amber-300 uppercase">
                  Personal Dynamics
                </span>
                <h4 className="text-lg font-normal text-white">Beyond the Terminal</h4>
              </div>
            </div>

            <p className="text-white/80 font-light leading-relaxed text-sm mb-4">
              When I'm not writing Swift or refactoring architecture, you'll find me on the football field, discovering new specialty coffee shops, or writing technical guides on dev.to and my personal blog.
            </p>
            <p className="text-white/70 font-light leading-relaxed text-sm">
              Continuous learning and sharing insights with fellow developers keep me energized and constantly exploring emerging mobile paradigms.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs text-white/50 font-light">Writing & Thoughts</span>
            <a
              href="https://blog.alananaya.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-sky-300 hover:text-white flex items-center gap-1 transition-colors"
            >
              <span>Visit personal blog</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

