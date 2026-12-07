import React from "react";
import { Copy, Check, ArrowUpRight, Download, MapPin } from "lucide-react";
import SpotlightCard from "../ui/SpotlightCard";
import { AALogo } from "../brand/AALogo";
import { usePortfolioActions } from "../../context/PortfolioContext";

const socialLinks = [
  { label: "GitHub", handle: "@k4rmakoma0", url: "https://github.com/k4rmakoma0" },
  { label: "LinkedIn", handle: "/in/alananaya", url: "https://www.linkedin.com/in/alananaya/" },
  { label: "Dev Blog", handle: "blog.alananaya.dev", url: "https://blog.alananaya.dev" },
  { label: "Dev.to", handle: "@alananayadev", url: "https://dev.to/alananayadev" },
];

export default function ContactSection() {
  const { copyEmail, emailCopied, emailAddress, downloadCV } =
    usePortfolioActions();

  return (
    <section id="contact" className="scroll-mt-24">
      {/* Architectural Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--border-hairline)] mb-10">
        <div>
          <span className="block font-mono text-xs tracking-[0.14em] uppercase text-[var(--accent)] mb-2">
            04 // Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[var(--fg-primary)]">
            Get in Touch
          </h2>
        </div>
        <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--fg-muted)]">
          <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>Guadalajara, MX · US &amp; Global Remote</span>
        </div>
      </div>

      {/* Editorial Brand Finale Card */}
      <SpotlightCard className="relative overflow-hidden p-7 sm:p-10">
        {/* Subtle Oversized AA Interlock Watermark */}
        <AALogo
          ariaHidden
          className="hidden sm:block pointer-events-none select-none absolute -right-8 -bottom-10 w-64 h-64 text-[var(--fg-primary)] opacity-[0.04]"
        />

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--accent-border)] bg-[var(--accent-subtle)] font-mono text-[11px] text-[var(--fg-secondary)] mb-6">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[var(--status-active)]"
              aria-hidden="true"
            />
            <span>Active @ Luxoft / United Airlines · Open to Advisory &amp; Tech Discussions</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[var(--fg-primary)] mb-3">
            Let&rsquo;s talk mobile architecture.
          </h3>

          <p className="text-sm sm:text-[15px] text-[var(--fg-muted)] leading-relaxed mb-7">
            Whether you want to discuss mission-critical iOS &amp; Android
            systems, SwiftUI or Kotlin architecture, performance optimization,
            or technical collaboration, my inbox is always open.
          </p>

          {/* Direct Email Action Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8">
            <div className="flex items-center justify-between gap-3 h-11 pl-4 pr-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] flex-1 sm:max-w-xs">
              <span className="font-mono text-sm text-[var(--fg-primary)] select-all truncate">
                {emailAddress}
              </span>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent-border)] text-xs font-mono text-[var(--fg-secondary)] hover:text-[var(--accent)] transition-colors shrink-0"
              >
                {emailCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--status-active)]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={`mailto:${emailAddress}`}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)] transition-colors text-sm font-medium"
            >
              <span>Send Email</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={downloadCV}
              className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--fg-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors text-sm font-medium"
            >
              <Download className="w-4 h-4 text-[var(--fg-muted)]" aria-hidden="true" />
              <span>Resume</span>
            </button>
          </div>

          {/* Direct Links Row */}
          <div className="pt-6 border-t border-[var(--border-hairline)] grid grid-cols-2 sm:grid-cols-4 gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-0.5"
              >
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--fg-primary)] group-hover:text-[var(--accent)] transition-colors">
                  <span>{link.label}</span>
                  <ArrowUpRight
                    className="w-3 h-3 text-[var(--fg-muted)] group-hover:text-[var(--accent)] transition-colors"
                    aria-hidden="true"
                  />
                </span>
                <span className="font-mono text-[11px] text-[var(--fg-muted)] truncate">
                  {link.handle}
                </span>
              </a>
            ))}
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
}
