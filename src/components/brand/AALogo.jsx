import React from "react";

/**
 * AA · Precision Interlock Monogram
 * Exact vector geometry from src/alananaya-brand/final-aa-interlock/aa-icon.svg
 */
export function AALogo({
  className = "w-7 h-7",
  animated = false,
  interactive = false,
  ariaHidden = true,
  ...props
}) {
  const motionClasses = [
    animated ? "aa-logo-animated" : "",
    interactive ? "aa-logo-interactive" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden={ariaHidden}
      className={motionClasses}
      {...props}
    >
      {/* Left A */}
      <g className="aa-left">
        <path
          fill="currentColor"
          d="M 18.9 12 L 25.1 12 L 30.7 28 L 27.6 36.86 L 22 20.86 L 11.1 52 L 4.9 52 Z"
        />
        <path
          fill="currentColor"
          d="M 36.4 44.29 L 39.1 52 L 33.7 52 Z"
        />
        <path
          fill="currentColor"
          d="M 13.5 39 L 26.85 39 L 25.28 43.5 L 12.0 43.5 Z"
        />
      </g>
      {/* Right Interlocking A */}
      <g className="aa-right">
        <path
          fill="currentColor"
          d="M 38.9 12 L 45.1 12 L 59.1 52 L 52.9 52 L 42 20.86 L 31.1 52 L 24.9 52 Z"
        />
        <path
          fill="currentColor"
          d="M 33.5 39 L 50.5 39 L 52.0 43.5 L 32.0 43.5 Z"
        />
      </g>
    </svg>
  );
}

/**
 * Horizontal brand lockup matching lockup-dark.svg / lockup-light.svg
 */
export function AALockup({ showDomain = false, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <AALogo className="w-7 h-7 text-[var(--fg-primary)]" animated interactive />
      <span
        aria-hidden="true"
        className="h-5 w-px bg-[var(--border-strong)]"
      />
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-[-0.03em] text-[var(--fg-primary)]">
          Alan Anaya
        </span>
        {showDomain && (
          <span className="font-mono text-[11px] text-[var(--fg-muted)] mt-0.5 tracking-[0.02em]">
            alananaya.dev
          </span>
        )}
      </span>
    </span>
  );
}
