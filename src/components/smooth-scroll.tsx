"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        lerp: 0.08,
        smoothWheel: true,
        anchors: { offset: -72, duration: 1.15 },
        autoToggle: true,
        respectReducedMotion: true,
        prevent: (node) => Boolean(node.closest("[data-lenis-prevent]")),
      }}
    >
      {children}
    </ReactLenis>
  );
}
