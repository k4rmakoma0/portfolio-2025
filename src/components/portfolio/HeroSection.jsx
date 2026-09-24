import React, { useState, useEffect } from "react";
import {
  Download,
  ChevronDown,
  Plane,
  Sparkles,
  ShieldCheck,
  Smartphone,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import ProfilePic from "../../assets/img/profile.jpg";

export default function HeroSection() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 150);
    return () => clearTimeout(timer);
  }, []);

  const handleDownload = async () => {
    const file = await import("../../assets/files/Alan_Anaya_CV.pdf");
    window.open(file.default, "_blank");
  };

  return (
    <section
      id="hero"
      className="min-h-[92vh] flex flex-col justify-center items-center relative pt-8 pb-16"
    >
      <div
        className={`w-full max-w-4xl text-center transition-all duration-1000 ease-out ${
          showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Current Role Spotlight Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel-airline border border-sky-400/40 shadow-xl shadow-sky-950/50 text-xs sm:text-sm text-sky-100 mb-8 animate-flight-pulse">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-400"></span>
          </span>
          <span className="font-medium text-white flex items-center gap-1.5">
            Senior iOS Developer @ Luxoft
          </span>
          <span className="text-sky-300/40">•</span>
          <span className="flex items-center gap-1.5 font-light text-sky-200">
            <Plane className="w-3.5 h-3.5 -rotate-45 text-sky-300" />
            Engineering for <strong className="font-semibold text-white">United Airlines</strong>
          </span>
        </div>

        {/* Profile Avatar with Ambient Glowing Halo */}
        <div className="relative w-32 h-32 md:w-36 md:h-36 mx-auto mb-8 group">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-sky-500 via-blue-600 to-indigo-500 blur-md opacity-60 group-hover:opacity-100 group-hover:blur-lg transition-all duration-500" />
          <div className="relative w-full h-full rounded-full p-[2px] bg-gradient-to-tr from-sky-400 via-white/50 to-indigo-400 overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-105">
            <img
              src={ProfilePic}
              alt="Portrait of Alan Anaya"
              className="w-full h-full object-cover rounded-full"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-2 right-0 bg-[#0c1427] border border-sky-400/40 rounded-full px-2.5 py-0.5 text-[11px] font-medium text-sky-200 shadow-lg flex items-center gap-1">
            <Plane className="w-3 h-3 text-sky-400" />
            <span>Senior iOS</span>
          </div>
        </div>

        {/* Name and Modern Headline */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-extralight text-white tracking-tight mb-3">
          Alan <span className="font-normal text-gradient-sky">Anaya</span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-sky-200/80 font-light mb-6 uppercase tracking-[0.25em]">
          Senior iOS & Mobile Software Engineer
        </p>

        {/* Value Proposition Glass Card */}
        <div className="glass-panel rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto mb-8 border border-white/15 shadow-2xl">
          <p className="text-base sm:text-lg text-white/90 leading-relaxed font-light">
            Senior iOS Developer with over a decade of experience crafting high-quality mobile applications.
            Currently at{" "}
            <span className="text-white font-medium underline decoration-sky-400/50 underline-offset-4">
              Luxoft
            </span>
            , developing enterprise iOS software for{" "}
            <span className="text-white font-medium underline decoration-sky-400/50 underline-offset-4">
              United Airlines
            </span>{" "}
            using Swift, SwiftUI, and UIKit within a collaborative global engineering team.
          </p>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-14">
          <button
            className="group px-7 py-3.5 bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 text-white font-medium text-sm rounded-full shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2"
            onClick={handleDownload}
          >
            <Download className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
            Download Resume (PDF)
          </button>
          <a
            href="#experience"
            className="px-7 py-3.5 glass-panel rounded-full border border-white/20 text-white/90 hover:text-white hover:bg-white/10 hover:border-white/30 text-sm font-light transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <span>View Experience</span>
            <ArrowRight className="w-3.5 h-3.5 text-sky-300" />
          </a>
          <a
            href="https://blog.alananaya.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 glass-panel rounded-full border border-white/15 text-white/80 hover:text-white hover:bg-white/10 text-sm font-light transition-all duration-300 hover:scale-105 flex items-center gap-1.5"
          >
            <span>Dev Blog</span>
            <ExternalLink className="w-3.5 h-3.5 text-white/50" />
          </a>
        </div>

        {/* Hero Quick Impact Highlights Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-left max-w-4xl mx-auto">
          <div className="glass-panel p-4 rounded-xl border border-sky-500/20 bg-gradient-to-br from-sky-500/10 to-transparent">
            <div className="flex items-center gap-2 text-sky-300 mb-1">
              <Plane className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider font-medium text-sky-200">
                Current Role
              </span>
            </div>
            <p className="text-white text-sm font-normal">United Airlines</p>
            <p className="text-white/60 text-xs font-light">Senior iOS via Luxoft</p>
          </div>

          <div className="glass-panel p-4 rounded-xl border border-white/10">
            <div className="flex items-center gap-2 text-blue-300 mb-1">
              <Smartphone className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider font-medium text-white/70">
                Experience
              </span>
            </div>
            <p className="text-white text-sm font-normal">10+ Years Mobile</p>
            <p className="text-white/60 text-xs font-light">Swift, SwiftUI & Kotlin</p>
          </div>

          <div className="glass-panel p-4 rounded-xl border border-white/10">
            <div className="flex items-center gap-2 text-indigo-300 mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider font-medium text-white/70">
                Architecture
              </span>
            </div>
            <p className="text-white text-sm font-normal">Native Quality</p>
            <p className="text-white/60 text-xs font-light">Modular Swift & CI/CD</p>
          </div>

          <div className="glass-panel p-4 rounded-xl border border-white/10">
            <div className="flex items-center gap-2 text-emerald-300 mb-1">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wider font-medium text-white/70">
                Scale
              </span>
            </div>
            <p className="text-white text-sm font-normal">Millions of Users</p>
            <p className="text-white/60 text-xs font-light">Aviation & FinTech apps</p>
          </div>
        </div>
      </div>

      {/* Modern Scroll Down Indicator */}
      <div className="pt-12 text-center">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="inline-flex flex-col items-center gap-1 text-white/40 hover:text-white transition-colors"
        >
          <span className="text-[10px] uppercase tracking-widest font-light">Explore</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}


