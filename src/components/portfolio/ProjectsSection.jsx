import React from "react";
import {
  ExternalLink,
  Smartphone,
  Globe,
  Calendar,
  CheckSquare,
  BookOpen,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const ProjectCard = ({
  title,
  category,
  description,
  technologies,
  highlights,
  status,
  icon: Icon,
  url,
}) => (
  <div className="glass-panel rounded-3xl overflow-hidden hover:border-white/30 transition-all duration-500 flex flex-col justify-between group">
    <div>
      {/* Visual Header */}
      <div className="h-44 bg-gradient-to-b from-white/5 to-transparent flex flex-col items-center justify-center border-b border-white/10 relative overflow-hidden group-hover:from-sky-500/10 transition-colors duration-500">
        <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/10 via-transparent to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 group-hover:text-sky-300 group-hover:border-sky-400/40 group-hover:scale-110 transition-all duration-300 shadow-inner z-10">
          <Icon className="w-7 h-7" />
        </div>
        <span className="text-[11px] font-mono tracking-widest text-white/40 uppercase mt-3 z-10">
          {category}
        </span>
      </div>

      {/* Body Content */}
      <div className="p-6 sm:p-7">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/70 text-xs font-mono">
            {category}
          </span>
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
              status === "live" || status === "published"
                ? "bg-emerald-400/15 text-emerald-300 border border-emerald-400/30"
                : status === "enterprise"
                ? "bg-sky-400/15 text-sky-200 border border-sky-400/30"
                : "bg-blue-400/15 text-blue-300 border border-blue-400/30"
            }`}
          >
            {status === "live"
              ? "Live in Production"
              : status === "published"
              ? "Published"
              : status === "enterprise"
              ? "Enterprise Active"
              : status}
          </span>
        </div>

        <h3 className="text-xl font-normal text-white mb-2 group-hover:text-sky-200 transition-colors">
          {title}
        </h3>
        <p className="text-white/75 text-sm font-light leading-relaxed mb-5">
          {description}
        </p>

        {highlights && (
          <div className="mb-6 p-3.5 rounded-xl bg-white/5 border border-white/10">
            <ul className="space-y-1.5">
              {highlights.map((highlight, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs text-white/70 font-light"
                >
                  <span className="text-sky-400 mt-0.5 font-bold">•</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap gap-1.5 mb-6">
          {technologies.map((tech, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/70 text-xs font-light"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>

    {/* Footer CTA */}
    <div className="p-6 sm:p-7 pt-0">
      {url && url.length > 0 ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 rounded-xl glass-panel text-white/90 hover:text-white hover:bg-white/10 hover:border-white/30 text-xs font-normal transition-all duration-300 flex items-center justify-center gap-1.5 group-hover:border-sky-400/40"
        >
          <span>Explore Product / Article</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-sky-300" />
        </a>
      ) : (
        <div className="w-full py-2.5 rounded-xl bg-white/5 text-white/40 text-xs text-center font-mono">
          Private Enterprise Codebase
        </div>
      )}
    </div>
  </div>
);

export default function ProjectsSection() {
  const projects = [
    {
      title: "PhoneTrackr",
      category: "Mobile · Flutter & iOS/Android",
      description:
        "A safety-first mobile application that identifies the approximate municipality origin of incoming phone calls using Mexican IFT data. Created to help users identify potential fraud and unknown origins.",
      highlights: [
        "First personal app architected and published with Flutter & Dart",
        "Live on both Apple App Store and Google Play Store",
        "Clean, modern UI designed with reactive local caching for fast lookups",
      ],
      technologies: ["Flutter", "Dart", "iOS", "Android", "REST APIs", "SQLite"],
      status: "live",
      icon: Smartphone,
      url: "https://phonetrackr.alananaya.dev/",
    },
    {
      title: "ToPoLi (Tasks + Pomodoro)",
      category: "Productivity & Mobile",
      description:
        "A minimalist productivity platform pairing structured to-do checklists with customizable Pomodoro focus cycles to maintain peak deep-work momentum.",
      highlights: [
        "Blends structured checklists with timed intervals for enhanced daily flow",
        "Cross-platform responsive release on iOS and Android",
        "Sleek distraction-free user interface focused on frictionless usability",
      ],
      technologies: ["Flutter", "Dart", "iOS", "Android", "State Management"],
      status: "live",
      icon: CheckSquare,
      url: "https://topoli.alananaya.dev/",
    },
    {
      title: "VenueVent",
      category: "SwiftUI · Event Management",
      description:
        "A native iOS application engineered 100% with modern SwiftUI, tailored for event venue operators and event planners in Mexico to manage bookings, track inventory, and calculate revenue.",
      highlights: [
        "Built with 100% native SwiftUI and modern Apple human interface guidelines",
        "Automated booking schedules, inventory tracking, and revenue reporting",
        "CloudKit synchronization and local persistence via CoreData",
      ],
      technologies: ["SwiftUI", "Swift", "iOS", "CloudKit", "CoreData"],
      status: "live",
      icon: Calendar,
      url: "https://venuevent.alananaya.dev/",
    },
    {
      title: "Optimizing Xcode Workflows with AI",
      category: "Technical Writing · Dev.to",
      description:
        "In-depth technical publication exploring pragmatic workflows for integrating generative AI and ChatGPT into Xcode for Swift refactoring, unit test generation, and architectural design.",
      highlights: [
        "Detailed real-world Xcode prompt engineering strategies for iOS engineers",
        "Analyzes safety, hallucinations, and code review verifications",
        "Read and discussed by thousands in the global iOS community",
      ],
      technologies: ["Xcode", "iOS", "Swift", "ChatGPT API", "Dev.to"],
      status: "published",
      icon: BookOpen,
      url: "https://dev.to/alananayadev",
    },
    {
      title: "Personal Tech Blog",
      category: "Web Platform · MDX & Next.js",
      description:
        "A customized digital publication where I document technical deep dives on iOS architecture, Swift concurrency, cross-platform benchmarks, and real-world mobile development.",
      highlights: [
        "Custom design system optimized for code readability and dark mode",
        "High performance metrics with Next.js and MDX content processing",
        "Covers topics from low-level memory leaks to mobile system design",
      ],
      technologies: ["Next.js", "React", "Tailwind CSS", "MDX", "TypeScript"],
      status: "live",
      icon: Globe,
      url: "https://blog.alananaya.dev/",
    },
    {
      title: "Custom Enterprise & Client Mobile Apps",
      category: "Consulting · Mobile",
      description:
        "Tailored mobile and web solutions delivered for startup founders and enterprise partners across the Americas, ensuring reliable releases and solid foundations.",
      highlights: [
        "Delivered native iOS and Android modules on schedule",
        "Integrated secure payment gateways and authenticated APIs",
        "Long-term maintenance and store update support",
      ],
      technologies: ["Swift", "Kotlin", "React Native", "REST APIs", "Git"],
      status: "live",
      icon: Smartphone,
      url: "",
    },
  ];

  return (
    <section id="projects" className="fade-in scroll-mt-28">
      {/* Section Header */}
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs uppercase tracking-widest text-sky-300 mb-3 border border-sky-400/20">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Selected Work</span>
        </div>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extralight text-white tracking-tight">
          Featured <span className="font-normal text-gradient-sky">Projects</span>
        </h2>
        <p className="text-white/60 font-light mt-3 max-w-xl mx-auto text-sm sm:text-base">
          A showcase of enterprise mobile solutions, published applications, and developer publications.
        </p>
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
}


