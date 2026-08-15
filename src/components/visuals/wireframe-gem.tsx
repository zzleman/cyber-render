/**
 * Shared geometric mark: a faceted cage, drawn in the brand mint.
 * Used as the light-catching object in the hero and as the hub of the process diagram.
 */
export function WireframeGem({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 220"
      fill="none"
      aria-hidden
      className={className}
    >
      {/* Outer cage */}
      <path
        d="M100 8 L188 64 L188 156 L100 212 L12 156 L12 64 Z"
        stroke="currentColor"
        strokeWidth="0.9"
        opacity="0.55"
      />
      {/* Inner facet star */}
      <path
        d="M100 8 L100 212 M12 64 L188 156 M188 64 L12 156 M12 64 L188 64 M12 156 L188 156"
        stroke="currentColor"
        strokeWidth="0.6"
        opacity="0.35"
      />
      {/* Mid belt */}
      <path
        d="M12 110 L100 78 L188 110 L100 142 Z"
        stroke="currentColor"
        strokeWidth="1.1"
        opacity="0.8"
      />
      {/* Nodes */}
      {[
        [100, 8],
        [188, 64],
        [188, 156],
        [100, 212],
        [12, 156],
        [12, 64],
        [100, 78],
        [100, 142],
        [12, 110],
        [188, 110],
      ].map(([x, y]) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r="2.2"
          fill="currentColor"
        />
      ))}
    </svg>
  );
}
