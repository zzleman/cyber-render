import { WireframeGem } from "./wireframe-gem";

/**
 * Radar hub for the process section: concentric mint rings, a faceted core,
 * and leader lines that the surrounding steps snap to.
 */
export function ProcessCore() {
  return (
    <div className="process-core" aria-hidden>
      <span className="process-ring process-ring-1" />
      <span className="process-ring process-ring-2" />
      <span className="process-ring process-ring-3" />
      <span className="process-pulse" />
      <WireframeGem className="process-gem text-accent" />
    </div>
  );
}
