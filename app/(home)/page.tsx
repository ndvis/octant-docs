import Link from "next/link";
import { CargoInstall } from "@/components/home/cargo-install";
import { DownloadButton } from "@/components/home/download-button";
import { HeroLogoFlow } from "@/components/home/hero-logo-flow";
import { HeroVideo } from "@/components/home/hero-video";
import { RotatingWord } from "@/components/home/rotating-word";
import { asset, octantWebApp } from "@/lib/shared";

const heroPrimary =
  "inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-neutral-950 shadow-lg shadow-black/25 transition-colors hover:bg-white/90";
const heroSecondary =
  "inline-flex items-center justify-center rounded-full border border-white/25 bg-black/35 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/15";
const secondary =
  "inline-flex items-center justify-center rounded-full border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-fd-accent";

const WORDS = [
  "climate",
  "oceans",
  "forecasts",
  "satellite imagery",
  "microscopy",
  "volumes",
  "point clouds",
];

const LINKS = [
  {
    label: "VS Code",
    href: "https://marketplace.visualstudio.com/items?itemName=ndvis.octant",
  },
  { label: "Open VSX", href: "https://open-vsx.org/extension/ndvis/octant" },
  { label: "octant-serve", href: "/docs/octant-serve" },
  { label: "Docs", href: "/docs" },
];

const ROWS = [
  {
    title: "Straight from the cloud",
    body: "Stream Zarr, Icechunk, OME-Zarr, NetCDF, HDF5, GRIB, GeoTIFF, and LiDAR point clouds from S3, Google Cloud, Azure, or HTTP. Octant reads only the chunks visible on screen.",
  },
  {
    title: "Every view, one click",
    body: "Switch between heatmaps, globes, 3D surfaces, volumes, and point clouds on the same dataset, and animate along any dimension.",
  },
  {
    title: "One link, any screen",
    body: "Share your exact view with a single URL. Links open the same plot in a web browser or in the desktop application.",
  },
];

export default function HomePage() {
  return (
    <main className="flex flex-col items-center">
      {/* Full-bleed video hero header; forced dark surface so logo flow and typography stay crisp in both themes. */}
      <section className="dark relative flex min-h-[600px] w-full flex-col justify-between overflow-hidden bg-black text-white lg:min-h-[min(84svh,760px)]">
        <HeroVideo />

        {/* Subtle radial vignette + vertical scrims keep the video vivid while ensuring legible foreground text. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0.58)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/15 to-black/85"
        />

        {/* Upper band: animated isometric logo and converging format streams. */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-10 sm:pt-14">
          <HeroLogoFlow />
        </div>

        {/* Lower band: title + rotating tagline on the left, primary CTAs on the right (centered on mobile). */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center gap-6 px-6 pt-6 pb-12 text-center lg:flex-row lg:items-end lg:justify-between lg:px-8 lg:pb-14 lg:text-left">
          <div>
            <h1
              className="octant-rise text-5xl font-semibold tracking-tight text-white drop-shadow-sm sm:text-6xl"
              style={{ animationDelay: "0.9s" }}
            >
              Octant
            </h1>
            <p
              className="octant-rise mt-3 text-lg text-white/80 sm:text-xl"
              style={{ animationDelay: "1.1s" }}
            >
              N-dimensional data, in motion. <br className="sm:hidden" />
              <RotatingWord prefix="Explore" words={WORDS} />
            </p>
          </div>

          <div
            className="octant-rise flex flex-wrap justify-center gap-3 lg:justify-end"
            style={{ animationDelay: "1.3s" }}
          >
            <a href={octantWebApp} className={heroPrimary}>
              Try in browser
            </a>
            <DownloadButton
              className={heroSecondary}
              fallback={asset("/docs/installation")}
            />
            <Link href="/gallery" className={heroSecondary}>
              Gallery
            </Link>
          </div>
        </div>
      </section>

      <section
        className="octant-rise flex w-full max-w-7xl flex-wrap items-center justify-center gap-3 px-4 pt-10"
        style={{ animationDelay: "1.5s" }}
      >
        <CargoInstall />
        {LINKS.map((l) => (
          <Link
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className={secondary}
          >
            {l.label}
          </Link>
        ))}
      </section>

      <section className="flex w-full max-w-3xl flex-col gap-16 px-4 py-24">
        {ROWS.map((r) => (
          <div key={r.title} className="octant-reveal text-center">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {r.title}
            </h2>
            <p className="mt-3 text-lg text-fd-muted-foreground">{r.body}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
