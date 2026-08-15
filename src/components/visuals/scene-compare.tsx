import Image from "next/image";

export function SceneCompare({
  leftLabel,
  rightLabel,
  leftNote,
  rightNote,
}: {
  leftLabel: string;
  rightLabel: string;
  leftNote: string;
  rightNote: string;
}) {
  return (
    <figure className="scene-compare">
      <div className="scene-compare-pane">
        <Image
          src="/renders/work-1.webp"
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover grayscale contrast-[1.2] brightness-[0.55]"
        />
        <WireMesh />
        <div className="scene-compare-scrim" />
        <figcaption className="scene-compare-copy">
          <p className="meta text-white/70">{leftLabel}</p>
          <p className="mt-2 font-sans text-[2.25rem] font-semibold leading-none tracking-[-0.04em] text-white">
            —
          </p>
          <p className="mt-2 text-xs text-white/55">{leftNote}</p>
        </figcaption>
      </div>

      <div className="scene-compare-pane">
        <Image
          src="/renders/work-1.webp"
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover saturate-[1.05] contrast-[1.05]"
        />
        <div className="scene-compare-scrim" />
        <figcaption className="scene-compare-copy">
          <p className="meta text-mint-200">{rightLabel}</p>
          <p className="mt-2 font-sans text-[2.25rem] font-semibold leading-none tracking-[-0.04em] text-white">
            —
          </p>
          <p className="mt-2 text-xs text-white/55">{rightNote}</p>
        </figcaption>
      </div>
    </figure>
  );
}

function WireMesh() {
  return (
    <svg className="scene-compare-mesh" aria-hidden>
      <defs>
        <pattern
          id="scene-wire"
          width="44"
          height="44"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0 H44 M0 0 V44 M44 0 L0 44"
            stroke="currentColor"
            strokeWidth="0.7"
            fill="none"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#scene-wire)" />
    </svg>
  );
}
