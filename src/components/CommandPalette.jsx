import React, { useEffect, useRef, useState, useMemo, useId } from "react";
import {
  Search,
  X,
  CornerDownLeft,
  ArrowUpRight,
  Copy,
  Download,
  Sun,
  Moon,
  Monitor,
  Compass,
  User,
  Briefcase,
  FolderGit2,
  Mail,
  Github,
  Linkedin,
  BookOpen,
  Check,
  Wallet,
} from "lucide-react";

export default function CommandPalette({
  open,
  onClose,
  onDownloadCV,
  onCopyEmail,
  colorScheme,
}) {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const titleId = useId();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const actions = useMemo(() => {
    const navigateTo = (id) => {
      onClose();
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView();
      });
    };

    const openExternal = (url) => {
      onClose();
      window.open(url, "_blank", "noopener,noreferrer");
    };

    return [
      {
        id: "nav-hero",
        group: "Navigation",
        label: "Home",
        hint: "#hero",
        keywords: "top start intro",
        icon: Compass,
        run: () => navigateTo("hero"),
      },
      {
        id: "nav-about",
        group: "Navigation",
        label: "Profile & Architecture",
        hint: "01",
        keywords: "about skills stack swift swiftui android kotlin languages",
        icon: User,
        run: () => navigateTo("about"),
      },
      {
        id: "nav-experience",
        group: "Navigation",
        label: "Experience Timeline",
        hint: "02",
        keywords: "work career luxoft united airlines globant ibm hpe android ios",
        icon: Briefcase,
        run: () => navigateTo("experience"),
      },
      {
        id: "nav-projects",
        group: "Navigation",
        label: "Selected Work & Writing",
        hint: "03",
        keywords: "projects apps wisespend phonetrackr topoli venuevent blog android ios",
        icon: FolderGit2,
        run: () => navigateTo("projects"),
      },
      {
        id: "nav-contact",
        group: "Navigation",
        label: "Contact",
        hint: "04",
        keywords: "email connect social guadalajara",
        icon: Mail,
        run: () => navigateTo("contact"),
      },
      {
        id: "act-email",
        group: "Quick Actions",
        label: "Copy Email Address",
        hint: "hello@alananaya.dev",
        keywords: "mail clipboard contact",
        icon: Copy,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "act-cv",
        group: "Quick Actions",
        label: "Download Resume (PDF)",
        hint: "PDF",
        keywords: "cv curriculum vitae",
        icon: Download,
        run: () => {
          onDownloadCV();
          onClose();
        },
      },
      {
        id: "act-wisespend",
        group: "Quick Actions",
        label: "Open WiseSpend",
        hint: "getwisespend.com",
        keywords: "finance credit card expense tracker ios android app",
        icon: Wallet,
        external: true,
        run: () => openExternal("https://getwisespend.com/"),
      },
      {
        id: "act-blog",
        group: "Quick Actions",
        label: "Open Dev Blog",
        hint: "blog.alananaya.dev",
        keywords: "articles writing mdx nextjs",
        icon: BookOpen,
        external: true,
        run: () => openExternal("https://blog.alananaya.dev"),
      },
      {
        id: "act-github",
        group: "Quick Actions",
        label: "Open GitHub",
        hint: "@k4rmakoma0",
        keywords: "code repositories open source k4rmakoma0",
        icon: Github,
        external: true,
        run: () => openExternal("https://github.com/k4rmakoma0"),
      },
      {
        id: "act-linkedin",
        group: "Quick Actions",
        label: "Open LinkedIn",
        hint: "/in/alananaya",
        keywords: "profile network alananaya",
        icon: Linkedin,
        external: true,
        run: () => openExternal("https://www.linkedin.com/in/alananaya/"),
      },
      {
        id: "theme-dark",
        group: "Appearance",
        label: "Theme: Dark",
        hint: "#0A0A0B",
        keywords: "color scheme appearance night",
        icon: Moon,
        active: colorScheme.preference === "dark",
        run: () => {
          colorScheme.setScheme("dark");
          onClose();
        },
      },
      {
        id: "theme-light",
        group: "Appearance",
        label: "Theme: Light",
        hint: "#FAFAFA",
        keywords: "color scheme appearance day",
        icon: Sun,
        active: colorScheme.preference === "light",
        run: () => {
          colorScheme.setScheme("light");
          onClose();
        },
      },
      {
        id: "theme-system",
        group: "Appearance",
        label: `Theme: System (Currently ${colorScheme.system})`,
        hint: "Auto",
        keywords: "color scheme os default automatic",
        icon: Monitor,
        active: colorScheme.preference === "system",
        run: () => {
          colorScheme.setScheme("system");
          onClose();
        },
      },
    ];
  }, [onClose, onCopyEmail, onDownloadCV, colorScheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.includes(q)
    );
  }, [actions, query]);

  const grouped = useMemo(() => {
    const map = new Map();
    filtered.forEach((item, index) => {
      if (!map.has(item.group)) map.set(item.group, []);
      map.get(item.group).push({ ...item, flatIndex: index });
    });
    return Array.from(map.entries());
  }, [filtered]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Sync open prop with native dialog.showModal() / dialog.close()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setQuery("");
      setSelectedIndex(0);
      if (!dialog.open) {
        dialog.showModal();
      }
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Sync native Esc / closedby="any" dismissal back to React state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);

    // Safari fallback for light dismiss when closedby="any" is unsupported
    let cleanupFallback;
    if (
      typeof HTMLDialogElement !== "undefined" &&
      !("closedBy" in HTMLDialogElement.prototype)
    ) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      cleanupFallback = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      cleanupFallback?.();
    };
  }, [onClose]);

  const handleKeyDown = (e) => {
    if (filtered.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[selectedIndex]?.run();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      closedby="any"
      className="cmd-dialog"
    >
      <h1 id={titleId} className="sr-only">
        Command Palette
      </h1>

      {/* Search Header */}
      <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-hairline)]">
        <Search className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a command or search..."
          aria-label="Filter commands"
          className="w-full bg-transparent text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:outline-none"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close command palette"
          className="p-1 rounded-md text-[var(--fg-muted)] hover:text-[var(--fg-primary)] hover:bg-[var(--bg-surface-hover)] transition-colors shrink-0"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Results List */}
      <div className="overflow-y-auto p-2 flex-1">
        {grouped.length === 0 ? (
          <p className="py-10 text-center text-xs font-mono text-[var(--fg-muted)]">
            No matching commands for &ldquo;{query}&rdquo;
          </p>
        ) : (
          grouped.map(([group, items]) => (
            <div key={group} className="mb-2 last:mb-0">
              <div className="px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                {group}
              </div>
              <ul className="space-y-0.5">
                {items.map((item) => {
                  const Icon = item.icon;
                  const isSelected = item.flatIndex === selectedIndex;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setSelectedIndex(item.flatIndex)}
                        onClick={item.run}
                        className={`w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg text-left text-sm transition-colors border-l-2 ${
                          isSelected
                            ? "bg-[var(--accent-subtle)] border-[var(--accent)] text-[var(--fg-primary)]"
                            : "border-transparent text-[var(--fg-secondary)] hover:bg-[var(--bg-surface-subtle)]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              isSelected
                                ? "text-[var(--accent)]"
                                : "text-[var(--fg-muted)]"
                            }`}
                            aria-hidden="true"
                          />
                          <span className="truncate font-medium">
                            {item.label}
                          </span>
                        </span>
                        <span className="flex items-center gap-2 shrink-0">
                          {item.active && (
                            <Check
                              className="w-3.5 h-3.5 text-[var(--accent)]"
                              aria-label="Active"
                            />
                          )}
                          <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                            {item.hint}
                          </span>
                          {item.external && (
                            <ArrowUpRight
                              className="w-3.5 h-3.5 text-[var(--fg-muted)]"
                              aria-hidden="true"
                            />
                          )}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))
        )}
      </div>

      {/* Keyboard Hints Footer */}
      <div className="px-4 py-2.5 border-t border-[var(--border-hairline)] bg-[var(--bg-surface-subtle)] flex items-center justify-between text-[11px] font-mono text-[var(--fg-muted)]">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[10px]">
              ↑↓
            </kbd>
            <span>Navigate</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[10px] inline-flex items-center">
              <CornerDownLeft className="w-2.5 h-2.5" aria-hidden="true" />
            </kbd>
            <span>Select</span>
          </span>
        </div>
        <span className="inline-flex items-center gap-1">
          <kbd className="px-1.5 py-0.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[10px]">
            Esc
          </kbd>
          <span>Close</span>
        </span>
      </div>
    </dialog>
  );
}
