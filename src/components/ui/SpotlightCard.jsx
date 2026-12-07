import React, { useCallback } from "react";

export default function SpotlightCard({
  as: Component = "div",
  className = "",
  children,
  ...props
}) {
  const handlePointerMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }, []);

  return (
    <Component
      onPointerMove={handlePointerMove}
      className={`spotlight-card rounded-xl ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
