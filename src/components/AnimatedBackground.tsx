import React from "react";
export function AnimatedBackground() {
  return (
    <div
      className="dot-grid fixed inset-0 w-full h-full pointer-events-none"
      style={{
        zIndex: 0,
      }}
      aria-hidden="true"
    />
  );
}
