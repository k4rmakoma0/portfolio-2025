import React, { useState } from "react";
import {
  Mail,
  MapPin,
  Globe,
  Github,
  Linkedin,
  Copy,
  Check,
  Plane,
  Sparkles,
  ArrowUpRight,
  Send,
} from "lucide-react";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const emailAddress = "me@alananaya.dev";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="fade-in scroll-mt-28">
      {/* Section Header */}
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs uppercase tracking-widest text-sky-300 mb-3 border border-sky-400/20">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Get in Touch</span>
        </div>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extralight text-white tracking-tight">
          Let's <span className="font-normal text-gradient-sky">Connect</span>
        </h2>
        <p className="text-white/60 font-light mt-3 max-w-xl mx-auto text-sm sm:text-base">
          Interested in iOS architecture, mobile performance optimization, or tech discussions? Let's talk.
        </p>
      </div>

      <div className="glass-panel rounded-3xl p-8 sm:p-12 text-center max-w-2xl mx-auto relative overflow-hidden shadow-2xl border border-white/15">
        {/* Ambient Top Glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 bg-sky-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Current Availability Status Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/30 text-emerald-300 text-xs font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Active at Luxoft / United Airlines · Open to Advisory & Tech Discussions</span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-normal text-white mb-4">
          Ready to build high-impact software?
        </h3>
        <p className="text-white/80 font-light leading-relaxed mb-8 text-sm sm:text-base">
          Whether you want to discuss mission-critical iOS systems, modern Swift architecture, or explore technical collaboration, my inbox is always open.
        </p>

        {/* Quick Copy Email Box */}
        <div className="mb-8 p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between gap-3 max-w-md mx-auto hover:border-white/20 transition-all">
          <div className="flex items-center gap-3 pl-2 text-white/90 font-mono text-sm">
            <Mail className="w-4 h-4 text-sky-400" />
            <span>{emailAddress}</span>
          </div>
          <button
            onClick={handleCopyEmail}
            className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-light transition-all flex items-center gap-1.5 active:scale-95"
            aria-label="Copy email address"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-300 font-medium">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-white/70" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Location & Remote Metadata */}
        <div className="space-y-2.5 mb-8 text-xs sm:text-sm text-white/70 font-light">
          <div className="flex items-center justify-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-sky-400" />
            <span>Guadalajara, Jalisco, Mexico</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Globe className="w-3.5 h-3.5 text-sky-400" />
            <span>Available for remote collaboration across US & global timezones</span>
          </div>
        </div>

        {/* Social Badges */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <a
            className="w-12 h-12 rounded-2xl glass-panel flex items-center justify-center text-white/70 hover:text-white hover:border-sky-400/50 hover:bg-white/10 transition-all duration-300 hover:scale-110 shadow-lg"
            href="https://github.com/alanXdev0"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            className="w-12 h-12 rounded-2xl glass-panel flex items-center justify-center text-white/70 hover:text-white hover:border-sky-400/50 hover:bg-white/10 transition-all duration-300 hover:scale-110 shadow-lg"
            href="https://www.linkedin.com/in/alanxdev/"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            className="w-12 h-12 rounded-2xl glass-panel flex items-center justify-center text-white/70 hover:text-white hover:border-sky-400/50 hover:bg-white/10 transition-all duration-300 hover:scale-110 shadow-lg"
            href="https://blog.alananaya.dev"
            target="_blank"
            rel="noopener noreferrer"
            title="Dev Blog"
            aria-label="Personal Blog"
          >
            <Globe className="w-5 h-5" />
          </a>
        </div>

        {/* Action Button */}
        <a
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 text-white font-medium rounded-full shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 hover:scale-105 active:scale-95 transition-all duration-300 text-sm"
          href={`mailto:${emailAddress}`}
        >
          <Send className="w-4 h-4" />
          <span>Send an Email</span>
        </a>
      </div>
    </section>
  );
}

