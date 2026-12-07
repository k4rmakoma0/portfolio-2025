import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  Search,
  Sun,
  Moon,
  Download,
  Menu,
  X,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { AALockup } from "./components/brand/AALogo";
import CommandPalette from "./components/CommandPalette";
import { useColorScheme } from "./hooks/useColorScheme";
import { useGuadalajaraTime } from "./hooks/useGuadalajaraTime";
import { PortfolioContext } from "./context/PortfolioContext";

const EMAIL_ADDRESS = "hello@alananaya.dev";

const navItems = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

export default function Layout({ children }) {
  const [activeSection, setActiveSection] = useState("hero");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isMac, setIsMac] = useState(true);

  const colorScheme = useColorScheme();
  const gdlTime = useGuadalajaraTime();

  useEffect(() => {
    if (typeof navigator !== "undefined") {
      setIsMac(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent));
    }
  }, []);

  // Track active section cleanly without recreating observers on every state change
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("section[id]"));
    if (sections.length === 0) return;

    const ratios = new Map(sections.map((el) => [el.id, 0]));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        });

        let bestId = null;
        let bestRatio = 0;
        ratios.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        threshold: [0, 0.15, 0.35, 0.55, 0.75, 1],
        rootMargin: "-18% 0px -48% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Global ⌘K / Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    window.clearTimeout(window.__aaToastTimer);
    window.__aaToastTimer = window.setTimeout(() => {
      setToastMessage("");
    }, 2600);
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setEmailCopied(true);
      showToast(`Copied ${EMAIL_ADDRESS}`);
      window.clearTimeout(window.__aaCopyTimer);
      window.__aaCopyTimer = window.setTimeout(() => {
        setEmailCopied(false);
      }, 2400);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  }, [showToast]);

  const downloadCV = useCallback(async () => {
    const file = await import("./assets/files/Alan_Anaya_CV.pdf");
    window.open(file.default, "_blank", "noopener,noreferrer");
  }, []);

  const openCommandPalette = useCallback(() => {
    setMobileMenuOpen(false);
    setCmdOpen(true);
  }, []);

  const closeCommandPalette = useCallback(() => {
    setCmdOpen(false);
  }, []);

  const contextValue = useMemo(
    () => ({
      openCommandPalette,
      copyEmail,
      downloadCV,
      emailCopied,
      emailAddress: EMAIL_ADDRESS,
      shortcutLabel: isMac ? "⌘K" : "Ctrl K",
    }),
    [openCommandPalette, copyEmail, downloadCV, emailCopied, isMac]
  );

  return (
    <PortfolioContext.Provider value={contextValue}>
      <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--fg-primary)] font-sans flex flex-col">
        {/* Skip to content link for keyboard users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:px-3 focus:py-2 focus:rounded-lg focus:bg-[var(--btn-primary-bg)] focus:text-[var(--btn-primary-fg)] focus:text-xs focus:font-mono"
        >
          Skip to content
        </a>

        {/* Architectural Blueprint Grid + Subtle Tech Blue Horizon Wash */}
        <div
          aria-hidden="true"
          className="blueprint-horizon fixed inset-x-0 top-0 h-[520px] pointer-events-none z-0 print:hidden"
        />
        <div
          aria-hidden="true"
          className="blueprint-grid fixed inset-x-0 top-0 h-[560px] pointer-events-none z-0 print:hidden"
        />

        {/* Sticky Minimalist Top Navigation */}
        <header className="sticky top-0 z-40 h-16 border-b border-[var(--border-hairline)] bg-[var(--bg-nav)] backdrop-blur-md print:hidden">
          <div className="max-w-5xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
            {/* Brand Lockup */}
            <a
              href="#hero"
              aria-label="Alan Anaya — Back to top"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md py-1"
            >
              <AALockup />
            </a>

            {/* Desktop Section Links */}
            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors ${
                      isActive
                        ? "text-[var(--fg-primary)] bg-[var(--accent-subtle)]"
                        : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)] hover:bg-[var(--bg-surface-subtle)]"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 -bottom-px h-[2px] rounded-full bg-[var(--accent)]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right Utility Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Command Palette Trigger (⌘K) */}
              <button
                type="button"
                onClick={openCommandPalette}
                aria-label="Open command palette"
                className="inline-flex items-center gap-2 h-8 px-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--fg-muted)] hover:text-[var(--fg-primary)] hover:border-[var(--accent-border)] transition-colors text-xs"
              >
                <Search className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span className="hidden lg:inline text-[12px]">Search</span>
                <kbd className="font-mono text-[10px] tracking-tight px-1 py-0.5 rounded bg-[var(--bg-surface-subtle)] border border-[var(--border-hairline)] text-[var(--fg-muted)]">
                  {isMac ? "⌘K" : "Ctrl K"}
                </kbd>
              </button>

              {/* Two-State Adaptive Theme Toggle */}
              <button
                type="button"
                onClick={colorScheme.toggleTwoState}
                title="Toggle color theme"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--fg-muted)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition-colors"
              >
                <span className="theme-show-when-dark items-center justify-center">
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="sr-only">Switch to light theme</span>
                </span>
                <span className="theme-show-when-light items-center justify-center">
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="sr-only">Switch to dark theme</span>
                </span>
              </button>

              {/* Compact Resume Button */}
              <button
                type="button"
                onClick={downloadCV}
                className="hidden sm:inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-hover)] transition-colors text-xs font-medium"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>CV</span>
              </button>

              {/* Mobile Navigation Menu Trigger */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-menu"
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--fg-muted)] hover:text-[var(--fg-primary)] transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Menu className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Sheet */}
          {mobileMenuOpen && (
            <nav
              id="mobile-nav-menu"
              aria-label="Mobile navigation"
              className="md:hidden border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3"
            >
              <div className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-[var(--bg-surface-hover)] text-[var(--fg-primary)]"
                          : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    downloadCV();
                  }}
                  className="mt-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] text-sm font-medium"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </button>
              </div>
            </nav>
          )}
        </header>

        {/* Main Content */}
        <main
          id="main-content"
          className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6"
        >
          {children}
        </main>

        {/* Architectural Footer */}
        <footer className="relative z-10 mt-24 border-t border-[var(--border-hairline)] print:hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <AALockup showDomain />

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[var(--fg-muted)]">
                <span className="inline-flex items-center gap-2 font-mono">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[var(--status-active)]"
                    aria-hidden="true"
                  />
                  <span>
                    GDL, MX{gdlTime ? ` · ${gdlTime} CST` : " · CST"}
                  </span>
                </span>
                <a
                  href="https://github.com/k4rmakoma0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 hover:text-[var(--fg-primary)] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/in/alananaya/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 hover:text-[var(--fg-primary)] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
                <a
                  href="https://blog.alananaya.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 hover:text-[var(--fg-primary)] transition-colors"
                >
                  <span>Blog</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="pt-5 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] font-mono text-[var(--fg-subtle)]">
              <span>© {new Date().getFullYear()} Alan Anaya · Senior iOS &amp; Android Engineer</span>
              <button
                type="button"
                onClick={openCommandPalette}
                className="hover:text-[var(--fg-primary)] transition-colors"
              >
                Press {isMac ? "⌘K" : "Ctrl+K"} for quick commands
              </button>
            </div>
          </div>
        </footer>

        {/* Command Palette Native Modal (<dialog>) */}
        <CommandPalette
          open={cmdOpen}
          onClose={closeCommandPalette}
          onDownloadCV={downloadCV}
          onCopyEmail={copyEmail}
          colorScheme={colorScheme}
        />

        {/* Subtle Status Toast */}
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 pointer-events-none"
        >
          {toastMessage && (
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] text-xs font-mono shadow-lg border border-[var(--border-strong)]">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{toastMessage}</span>
            </div>
          )}
        </div>
      </div>
    </PortfolioContext.Provider>
  );
}
