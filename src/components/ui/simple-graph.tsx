import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface DataPoint {
  label: string;
  value: number;
}

interface SimpleGraphProps {
  data: DataPoint[];
  className?: string;
  color?: string;
  gradientFrom?: string;
  gradientTo?: string;
  height?: number;
  showDots?: boolean;
  showLabels?: boolean;
  animate?: boolean;
}

export function SimpleGraph({
  data,
  className,
  color = "#3B82F6",
  gradientFrom = "rgba(59,130,246,0.25)",
  gradientTo = "rgba(59,130,246,0)",
  height = 180,
  showDots = true,
  showLabels = true,
  animate = true,
}: SimpleGraphProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const fillRef = useRef<SVGPathElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [drawn, setDrawn] = useState(!animate);
  const [dims, setDims] = useState({ w: 600, h: height });

  const PAD_X = 16;
  const PAD_TOP = 16;
  const PAD_BOT = showLabels ? 32 : 16;
  const graphH = dims.h - PAD_TOP - PAD_BOT;
  const graphW = dims.w - PAD_X * 2;

  const min = Math.min(...data.map((d) => d.value));
  const max = Math.max(...data.map((d) => d.value));
  const range = max - min || 1;

  const toX = (i: number) => PAD_X + (i / (data.length - 1)) * graphW;
  const toY = (v: number) => PAD_TOP + graphH - ((v - min) / range) * graphH;

  // Smooth bezier path
  const buildPath = (pts: { x: number; y: number }[]) => {
    if (pts.length < 2) return "";
    let d = `M ${pts[0].x},${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const cp1x = (pts[i - 1].x + pts[i].x) / 2;
      d += ` C ${cp1x},${pts[i - 1].y} ${cp1x},${pts[i].y} ${pts[i].x},${pts[i].y}`;
    }
    return d;
  };

  const points = data.map((d, i) => ({ x: toX(i), y: toY(d.value) }));
  const linePath = buildPath(points);
  const fillPath = linePath
    + ` L ${points[points.length - 1].x},${dims.h - PAD_BOT}`
    + ` L ${points[0].x},${dims.h - PAD_BOT} Z`;

  // Measure container
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const obs = new ResizeObserver((entries) => {
      const { width } = entries[0].contentRect;
      setDims({ w: width, h: height });
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [height]);

  // Draw animation
  useEffect(() => {
    if (!animate || !pathRef.current) return;
    const len = pathRef.current.getTotalLength();
    pathRef.current.style.strokeDasharray = `${len}`;
    pathRef.current.style.strokeDashoffset = `${len}`;
    pathRef.current.style.transition = "none";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!pathRef.current) return;
        pathRef.current.style.transition = "stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1)";
        pathRef.current.style.strokeDashoffset = "0";
      });
    });
    const timer = setTimeout(() => setDrawn(true), 1500);
    return () => clearTimeout(timer);
  }, [animate, linePath, dims]);

  const uid = useRef(`sg-${Math.random().toString(36).slice(2)}`).current;

  return (
    <div className={cn("relative w-full select-none", className)}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${dims.w} ${dims.h}`}
        width="100%"
        height={dims.h}
        className="overflow-visible"
      >
        <defs>
          <linearGradient id={`${uid}-fill`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={gradientFrom} />
            <stop offset="100%" stopColor={gradientTo} />
          </linearGradient>
        </defs>

        {/* Horizontal grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = PAD_TOP + graphH * t;
          return (
            <line
              key={t}
              x1={PAD_X}
              y1={y}
              x2={dims.w - PAD_X}
              y2={y}
              stroke="currentColor"
              strokeOpacity={0.07}
              strokeWidth={1}
            />
          );
        })}

        {/* Fill */}
        <path
          ref={fillRef}
          d={fillPath}
          fill={`url(#${uid}-fill)`}
          opacity={drawn ? 1 : 0}
          style={{ transition: "opacity 0.4s ease 1.2s" }}
        />

        {/* Line */}
        <path
          ref={pathRef}
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Dots */}
        {showDots &&
          points.map((pt, i) => (
            <g key={i} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}>
              <circle cx={pt.x} cy={pt.y} r={14} fill="transparent" className="cursor-pointer" />
              <circle
                cx={pt.x}
                cy={pt.y}
                r={hovered === i ? 5 : 3.5}
                fill={color}
                stroke="white"
                strokeWidth={2}
                style={{ transition: "r 0.15s ease" }}
                opacity={drawn ? 1 : 0}
              />
              {/* Tooltip */}
              {hovered === i && (
                <g>
                  <rect
                    x={pt.x - 28}
                    y={pt.y - 36}
                    width={56}
                    height={24}
                    rx={6}
                    fill="#111827"
                    opacity={0.9}
                  />
                  <text
                    x={pt.x}
                    y={pt.y - 20}
                    textAnchor="middle"
                    fill="white"
                    fontSize={11}
                    fontWeight={700}
                    fontFamily="Geist, ui-sans-serif, sans-serif"
                  >
                    {data[i].value.toLocaleString()}
                  </text>
                </g>
              )}
            </g>
          ))}

        {/* X labels */}
        {showLabels &&
          points.map((pt, i) => (
            <text
              key={i}
              x={pt.x}
              y={dims.h - 8}
              textAnchor="middle"
              fill="currentColor"
              opacity={0.4}
              fontSize={10}
              fontFamily="Geist, ui-sans-serif, sans-serif"
            >
              {data[i].label}
            </text>
          ))}
      </svg>
    </div>
  );
}
