"use client";

import { useEffect, type ReactNode } from "react";
import type { LenisOptions } from "lenis";
import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "@/i18n/navigation";

const lenisOptions: LenisOptions = {
  autoRaf: true,
  /*
   * Low lerp values read as lag on a trackpad, where the input is already
   * continuous. This only takes the edge off the wheel, it does not glide.
   */
  lerp: 0.3,
  smoothWheel: true,
  syncTouch: false,
  /* Header clearance comes from `scroll-padding-top`, which Lenis already reads. */
  anchors: true,
  stopInertiaOnNavigate: true,
  respectReducedMotion: true,
  allowNestedScroll: true,
};

/**
 * Lenis caches page height, so a route change has to re-measure once the new
 * document has painted. Scroll position itself is left to the router, which
 * restores it on back/forward.
 */
function RouteScroll() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const frame = requestAnimationFrame(() => lenis.resize());
    return () => cancelAnimationFrame(frame);
  }, [pathname, lenis]);

  return null;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={lenisOptions}>
      <RouteScroll />
      {children}
    </ReactLenis>
  );
}
