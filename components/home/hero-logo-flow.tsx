/**
 * Octant's isometric logo with full-width radial format-convergence streams
 * anchored to its outer hexagonal perimeter vertices.
 *
 * Rendered at a fixed SVG scale (1 SVG unit = 0.6 CSS px) inside a full-width,
 * edge-masked container so logo size, stroke weights, and label font sizes stay
 * identical across mobile, tablet, and desktop viewports while lines always
 * extend cleanly past the container edges.
 *
 * Each lane runs a 2-phase cycle:
 *   1. A glowing dot and trail arrive mid-trajectory (t = 0.78) and pause briefly
 *      with its format label.
 *   2. The label fades out while the dot accelerates into Octant's perimeter,
 *      triggering a vertex ping and an inner-cube arrival glow.
 */

const GRID =
  "M22.43 67.05L22.43 128.0M22.43 67.05L75.21 36.57M22.43 67.05L75.21 97.52M22.43 128.0L22.43 188.95M22.43 128.0L75.21 97.52M22.43 128.0L75.21 158.48M22.43 188.95L75.21 158.48M22.43 188.95L75.21 219.43M75.21 36.57L75.21 97.52M75.21 36.57L128.0 6.1M75.21 36.57L128.0 67.05M75.21 97.52L75.21 158.48M75.21 97.52L128.0 67.05M75.21 97.52L128.0 128.0M75.21 158.48L75.21 219.43M75.21 158.48L128.0 128.0M75.21 158.48L128.0 188.95M75.21 219.43L128.0 188.95M75.21 219.43L128.0 249.9M128.0 6.1L128.0 67.05M128.0 6.1L180.79 36.57M128.0 67.05L128.0 128.0M128.0 67.05L180.79 36.57M128.0 67.05L180.79 97.52M128.0 128.0L128.0 188.95M128.0 128.0L180.79 97.52M128.0 128.0L180.79 158.48M128.0 188.95L128.0 249.9M128.0 188.95L180.79 158.48M128.0 188.95L180.79 219.43M128.0 249.9L180.79 219.43M180.79 36.57L180.79 97.52M180.79 36.57L233.57 67.05M180.79 97.52L180.79 158.48M180.79 97.52L233.57 67.05M180.79 97.52L233.57 128.0M180.79 158.48L180.79 219.43M180.79 158.48L233.57 128.0M180.79 158.48L233.57 188.95M180.79 219.43L233.57 188.95M233.57 67.05L233.57 128.0M233.57 128.0L233.57 188.95";

const SEGMENTS = GRID.split("M")
  .filter(Boolean)
  .map((seg) => `M${seg}`);

const FACES = [
  {
    points: "128,67.05 180.79,97.52 128,128 75.21,97.52",
    fill: "var(--logo-top)",
  },
  {
    points: "180.79,158.48 180.79,97.52 128,128 128,188.95",
    fill: "var(--logo-right)",
  },
  {
    points: "75.21,158.48 128,188.95 128,128 75.21,97.52",
    fill: "var(--logo-left)",
  },
];

/** Outer hexagonal silhouette of the inner shaded cube, used for arrival glow. */
const INNER_CUBE_OUTLINE =
  "128,67.05 180.79,97.52 180.79,158.48 128,188.95 75.21,158.48 75.21,97.52";

const SIDE_TRACK_STOPS = [
  { offset: "0%", opacity: "0.14" },
  { offset: "74%", opacity: "0.24" },
  { offset: "90%", opacity: "0.06" },
  { offset: "100%", opacity: "0" },
] as const;

interface StreamLane {
  id: string;
  label: string;
  /** Path extending from outside the container into an exact Octant perimeter vertex. */
  d: string;
  /** Exact perimeter vertex where the stream terminates. */
  vx: number;
  vy: number;
  /** Monospace label coordinates anchored directly at the t=0.78 hold point. */
  lx: number;
  ly: number;
  side: "left" | "right" | "top";
  /** CSS custom property for this lane's theme-adaptive accent hue. */
  color: string;
  /** Staggered delay (seconds) within the coordinated wave so no two arrive simultaneously. */
  delay: number;
}

const INPUT_LANES: StreamLane[] = [
  // Top lane: descends vertically into the top perimeter vertex
  {
    id: "multiscales",
    label: "multiscales",
    d: "M 128 -285 L 128 6.1",
    vx: 128,
    vy: 6.1,
    lx: 128,
    ly: -76,
    side: "top",
    color: "var(--flow-fuchsia)",
    delay: 4.7,
  },

  // Left side: extend from x = -772 into Octant's left perimeter vertices
  {
    id: "zarr",
    label: ".zarr",
    d: "M -772 -32 C -360 -28, -90 -4, 75.21 36.57",
    vx: 75.21,
    vy: 36.57,
    lx: -49.4,
    ly: -6,
    side: "left",
    color: "var(--flow-cyan)",
    delay: 1.2,
  },
  {
    id: "icechunk",
    label: "icechunk",
    d: "M -772 42 C -380 42, -120 54, 22.43 67.05",
    vx: 22.43,
    vy: 67.05,
    lx: -88.8,
    ly: 84,
    side: "left",
    color: "var(--flow-indigo)",
    delay: 2.6,
  },
  {
    id: "hdf5",
    label: ".h5",
    d: "M -772 134 C -380 134, -120 129, 22.43 128.0",
    vx: 22.43,
    vy: 128.0,
    lx: -88.8,
    ly: 154,
    side: "left",
    color: "var(--flow-amber)",
    delay: 1.9,
  },
  {
    id: "geotiff",
    label: ".tif",
    d: "M -772 236 C -380 232, -115 206, 22.43 188.95",
    vx: 22.43,
    vy: 188.95,
    lx: -86.8,
    ly: 227,
    side: "left",
    color: "var(--flow-teal)",
    delay: 3.3,
  },
  {
    id: "copc",
    label: ".copc.laz",
    d: "M -772 288 C -360 284, -90 260, 75.21 219.43",
    vx: 75.21,
    vy: 219.43,
    lx: -49.4,
    ly: 270,
    side: "left",
    color: "var(--flow-orange)",
    delay: 4.0,
  },

  // Right side: exact mirror around x = 128, extending from x = 1028
  {
    id: "ome-zarr",
    label: "OME-Zarr",
    d: "M 1028 -32 C 616 -28, 346 -4, 180.79 36.57",
    vx: 180.79,
    vy: 36.57,
    lx: 305.4,
    ly: -6,
    side: "right",
    color: "var(--flow-emerald)",
    delay: 2.25,
  },
  {
    id: "netcdf",
    label: ".nc",
    d: "M 1028 42 C 636 42, 376 54, 233.57 67.05",
    vx: 233.57,
    vy: 67.05,
    lx: 344.8,
    ly: 84,
    side: "right",
    color: "var(--flow-violet)",
    delay: 1.55,
  },
  {
    id: "grib2",
    label: ".grib2",
    d: "M 1028 134 C 636 134, 376 129, 233.57 128.0",
    vx: 233.57,
    vy: 128.0,
    lx: 344.8,
    ly: 154,
    side: "right",
    color: "var(--flow-rose)",
    delay: 2.95,
  },
  {
    id: "cf",
    label: "CF",
    d: "M 1028 236 C 636 232, 371 206, 233.57 188.95",
    vx: 233.57,
    vy: 188.95,
    lx: 342.8,
    ly: 227,
    side: "right",
    color: "var(--flow-sky)",
    delay: 3.65,
  },
  {
    id: "healpix",
    label: "HEALPix",
    d: "M 1028 288 C 616 284, 346 260, 180.79 219.43",
    vx: 180.79,
    vy: 219.43,
    lx: 305.4,
    ly: 270,
    side: "right",
    color: "var(--flow-lime)",
    delay: 4.35,
  },
];

const SIDE_LANES = INPUT_LANES.filter((lane) => lane.side !== "top");
const TOP_LANES = INPUT_LANES.filter((lane) => lane.side === "top");

function GlowFilter({
  id,
  x,
  y,
  width,
  height,
  stdDeviation = 3.4,
}: {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  stdDeviation?: number;
}) {
  return (
    <filter
      id={id}
      filterUnits="userSpaceOnUse"
      x={x}
      y={y}
      width={width}
      height={height}
    >
      <feGaussianBlur stdDeviation={stdDeviation} result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  );
}

function PulseLayer({
  lanes,
  maskId,
  filterId,
}: {
  lanes: StreamLane[];
  maskId: string;
  filterId: string;
}) {
  return (
    <g
      fill="none"
      strokeLinecap="round"
      filter={`url(#${filterId})`}
      mask={`url(#${maskId})`}
    >
      {lanes.map((lane) => (
        <path
          key={`tail-${lane.id}`}
          d={lane.d}
          pathLength={1}
          stroke={lane.color}
          strokeWidth="3.5"
          className="octant-flow-tail"
          style={{ animationDelay: `${lane.delay}s` }}
        />
      ))}
      {lanes.map((lane) => (
        <path
          key={`dot-${lane.id}`}
          d={lane.d}
          pathLength={1}
          stroke={lane.color}
          strokeWidth="10"
          className="octant-flow-dot"
          style={{ animationDelay: `${lane.delay}s` }}
        />
      ))}
    </g>
  );
}

export function HeroLogoFlow() {
  return (
    <div className="octant-flow-stage relative w-full h-[249px] overflow-hidden">
      <svg
        className="octant-logo octant-hero-flow absolute left-1/2 top-0 -translate-x-1/2 max-w-none"
        width={1080}
        height={249}
        viewBox="-772 -114 1800 415"
        role="img"
        aria-label="Octant logo receiving multiscales, Zarr, Icechunk, OME-Zarr, NetCDF, HDF5, GRIB2, GeoTIFF, COPC LiDAR, HEALPix, and CF datasets"
      >
        <defs>
          <radialGradient id="octant-hub-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--flow-glow)" stopOpacity="0.16" />
            <stop
              offset="55%"
              stopColor="var(--flow-glow)"
              stopOpacity="0.04"
            />
            <stop offset="100%" stopColor="var(--flow-glow)" stopOpacity="0" />
          </radialGradient>

          {/* Track gradients fade completely to 0 at the Octant logo perimeter */}
          <linearGradient
            id="octant-track-left"
            x1="-772"
            y1="0"
            x2="75"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            {SIDE_TRACK_STOPS.map((s) => (
              <stop
                key={s.offset}
                offset={s.offset}
                stopColor="var(--flow-track)"
                stopOpacity={s.opacity}
              />
            ))}
          </linearGradient>

          <linearGradient
            id="octant-track-right"
            x1="1028"
            y1="0"
            x2="181"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            {SIDE_TRACK_STOPS.map((s) => (
              <stop
                key={s.offset}
                offset={s.offset}
                stopColor="var(--flow-track)"
                stopOpacity={s.opacity}
              />
            ))}
          </linearGradient>

          <linearGradient
            id="octant-track-top"
            x1="0"
            y1="-114"
            x2="0"
            y2="6"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="var(--flow-track)" stopOpacity="0" />
            <stop
              offset="28%"
              stopColor="var(--flow-track)"
              stopOpacity="0.22"
            />
            <stop
              offset="74%"
              stopColor="var(--flow-track)"
              stopOpacity="0.24"
            />
            <stop
              offset="90%"
              stopColor="var(--flow-track)"
              stopOpacity="0.06"
            />
            <stop offset="100%" stopColor="var(--flow-track)" stopOpacity="0" />
          </linearGradient>

          {/* Masks dissolve pulses cleanly as they reach the logo boundary */}
          <linearGradient
            id="octant-pulse-mask-grad"
            x1="-772"
            y1="0"
            x2="1028"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="white" />
            <stop offset="40%" stopColor="white" />
            <stop offset="46.5%" stopColor="black" />
            <stop offset="53.5%" stopColor="black" />
            <stop offset="60%" stopColor="white" />
            <stop offset="100%" stopColor="white" />
          </linearGradient>

          <mask
            id="octant-pulse-mask"
            maskUnits="userSpaceOnUse"
            x="-772"
            y="-114"
            width="1800"
            height="415"
          >
            <rect
              x="-772"
              y="-114"
              width="1800"
              height="415"
              fill="url(#octant-pulse-mask-grad)"
            />
          </mask>

          <linearGradient
            id="octant-pulse-mask-top-grad"
            x1="0"
            y1="-114"
            x2="0"
            y2="6"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="black" />
            <stop offset="18%" stopColor="white" />
            <stop offset="80%" stopColor="white" />
            <stop offset="100%" stopColor="black" />
          </linearGradient>

          <mask
            id="octant-pulse-mask-top"
            maskUnits="userSpaceOnUse"
            x="96"
            y="-114"
            width="64"
            height="130"
          >
            <rect
              x="96"
              y="-114"
              width="64"
              height="130"
              fill="url(#octant-pulse-mask-top-grad)"
            />
          </mask>

          {/* Tightly bounded per-layer Gaussian blur regions to minimize repaint area */}
          <GlowFilter
            id="octant-pulse-glow-sides"
            x={-380}
            y={-50}
            width={1016}
            height={350}
          />
          <GlowFilter
            id="octant-pulse-glow-top"
            x={96}
            y={-114}
            width={64}
            height={130}
          />
          <GlowFilter
            id="octant-cube-rim-glow"
            x={56}
            y={48}
            width={144}
            height={160}
          />

          <filter
            id="octant-cube-glow"
            filterUnits="userSpaceOnUse"
            x="30"
            y="20"
            width="196"
            height="216"
          >
            <feGaussianBlur stdDeviation="13" />
          </filter>
        </defs>

        {/* Soft ambient aura behind the hexagonal grid */}
        <circle
          cx="128"
          cy="128"
          r="150"
          fill="url(#octant-hub-glow)"
          className="octant-flow-fade"
        />

        {/* Hairline tracks: fade in when their lane starts and fade out upon arrival */}
        <g fill="none" strokeWidth="2" strokeLinecap="round">
          {INPUT_LANES.map((lane) => (
            <path
              key={lane.id}
              d={lane.d}
              stroke={
                lane.side === "top"
                  ? "url(#octant-track-top)"
                  : lane.side === "left"
                    ? "url(#octant-track-left)"
                    : "url(#octant-track-right)"
              }
              className="octant-flow-track"
              style={{ animationDelay: `${lane.delay}s` }}
            />
          ))}
        </g>

        <PulseLayer
          lanes={SIDE_LANES}
          maskId="octant-pulse-mask"
          filterId="octant-pulse-glow-sides"
        />
        <PulseLayer
          lanes={TOP_LANES}
          maskId="octant-pulse-mask-top"
          filterId="octant-pulse-glow-top"
        />

        {/* Fixed-size monospace labels (12px physical in all view modes) */}
        <g
          fontFamily="var(--font-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
          fontSize="20"
          fontWeight="500"
        >
          {INPUT_LANES.map((lane) => (
            <text
              key={`label-${lane.id}`}
              x={lane.lx}
              y={lane.ly}
              textAnchor="middle"
              className="octant-flow-label"
              style={{
                animationDelay: `${lane.delay}s`,
                color: lane.color,
              }}
            >
              {lane.label}
            </text>
          ))}
        </g>

        {/* Octant isometric wireframe logo */}
        <g
          fill="none"
          stroke="var(--logo-grid)"
          strokeOpacity="0.48"
          strokeWidth="2.6"
          strokeLinecap="round"
        >
          {SEGMENTS.map((d, i) => (
            <path
              key={d}
              className="octant-logo-grid"
              style={{ animationDelay: `${0.1 + i * 0.016}s` }}
              d={d}
              pathLength={1}
            />
          ))}
        </g>

        {/* Inner cube ambient glow triggered when a pulse reaches the outer edge */}
        <g filter="url(#octant-cube-glow)">
          {INPUT_LANES.map((lane) => (
            <polygon
              key={`cube-aura-${lane.id}`}
              points={INNER_CUBE_OUTLINE}
              fill={lane.color}
              className="octant-cube-aura"
              style={{ animationDelay: `${lane.delay}s` }}
            />
          ))}
        </g>

        {FACES.map((f, i) => (
          <polygon
            key={f.fill}
            className="octant-logo-face"
            style={{ animationDelay: `${0.9 + i * 0.15}s` }}
            points={f.points}
            fill={f.fill}
            stroke="var(--logo-edge)"
            strokeWidth="2.05"
            strokeLinejoin="round"
          />
        ))}

        {/* Crisp luminous rim on the inner cube upon pulse arrival */}
        <g
          fill="none"
          strokeLinejoin="round"
          filter="url(#octant-cube-rim-glow)"
        >
          {INPUT_LANES.map((lane) => (
            <polygon
              key={`cube-rim-${lane.id}`}
              points={INNER_CUBE_OUTLINE}
              stroke={lane.color}
              strokeWidth="2.4"
              className="octant-cube-rim"
              style={{ animationDelay: `${lane.delay}s` }}
            />
          ))}
        </g>

        {/* Perimeter vertex arrival pings */}
        <g>
          {INPUT_LANES.map((lane) => (
            <circle
              key={`ping-${lane.id}`}
              cx={lane.vx}
              cy={lane.vy}
              r="4.2"
              fill={lane.color}
              className="octant-flow-ping"
              style={{ animationDelay: `${lane.delay}s` }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
