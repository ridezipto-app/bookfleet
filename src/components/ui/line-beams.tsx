import { cn } from "@/lib/utils";

// Edit these paths to reposition the circuit traces.
// ViewBox is 1200 × 760. Lines run off the edges intentionally.
const PATHS = [
  // 1 — Down from top-left, turn left toward left edge, run down left side, diagonal off bottom-left
  "M 190 -50 L 190 290 Q 190 330 150 330 L 55 330 L 55 590 L -50 760",
  // 2 — Down from top right-of-centre, turn right, step down once, exit right edge
  "M 610 -50 L 610 155 Q 610 195 650 195 L 890 195 L 890 350 Q 890 390 930 390 L 1250 390",
  // 3 — Enter from left side mid-section, curve down and exit bottom
  "M -50 510 L 270 510 Q 310 510 310 550 L 310 810",
  // 4 — Rise from bottom right-of-centre, run right, diagonal toward bottom-right corner
  "M 790 810 L 790 555 Q 790 515 830 515 L 1090 515 L 1250 710",
];

interface LineBeamsProps {
  beamColor?: string;
  duration?: number;
  className?: string;
}

export function LineBeams({
  beamColor = "#f08a3c",
  duration = 1.5,
  className,
}: LineBeamsProps) {
  return (
    <svg
      viewBox="0 0 1200 760"
      preserveAspectRatio="xMidYMid slice"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 h-full w-full",
        className,
      )}
      aria-hidden
    >
      <defs>
        {/* Per-beam glow filter — filterUnits="userSpaceOnUse" prevents clipping on straight lines */}
        <filter
          id="lb-glow"
          filterUnits="userSpaceOnUse"
          x="-10%"
          y="-10%"
          width="120%"
          height="120%"
        >
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Static trace lines — very faint circuit guides */}
      {PATHS.map((d, i) => (
        <path
          key={`trace-${i}`}
          d={d}
          fill="none"
          stroke="rgba(205,236,230,0.10)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      ))}

      {/* Animated beams — one core + one glow per path */}
      {PATHS.map((d, i) => (
        <g key={`beam-${i}`}>
          {/* Glow layer */}
          <path
            d={d}
            fill="none"
            stroke={beamColor}
            strokeWidth="3"
            strokeLinecap="round"
            strokeOpacity={0.55}
            pathLength={1000}
            strokeDasharray="35 2000"
            filter="url(#lb-glow)"
            className="lb-beam"
            style={
              {
                "--lb-duration": `${duration}s`,
                animationDelay: `-${(duration / 4) * i}s`,
              } as React.CSSProperties
            }
          />
          {/* Core beam */}
          <path
            d={d}
            fill="none"
            stroke={beamColor}
            strokeWidth="1.2"
            strokeLinecap="round"
            pathLength={1000}
            strokeDasharray="35 2000"
            className="lb-beam"
            style={
              {
                "--lb-duration": `${duration}s`,
                animationDelay: `-${(duration / 4) * i}s`,
              } as React.CSSProperties
            }
          />
        </g>
      ))}
    </svg>
  );
}
