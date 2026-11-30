# Octant documentation and gallery

This repository contains the user documentation and dataset gallery for
[Octant](https://github.com/ndvis/octant), built with [Fumadocs](https://fumadocs.dev) and
published at <https://ndvis.github.io/octant-docs/>.

```bash
npm install
npm run dev     # start local dev server at http://localhost:3000
npm run build   # generate static site in out/
```

## Repository layout

| Path                        | Purpose                                                              |
| --------------------------- | -------------------------------------------------------------------- |
| `app/(home)/page.tsx`       | Landing page                                                         |
| `content/docs/`             | Documentation pages (MDX); sidebar order and sections in `meta.json` |
| `content/gallery/`          | Gallery dataset entries (one MDX file per dataset)                   |
| `lib/gallery.ts`            | Gallery entry schema and "Open in Octant" link builder               |
| `app/(home)/gallery/`       | Gallery grid and individual dataset pages                            |
| `app/gallery.json/route.ts` | Static JSON index of gallery entries (`/gallery.json`)               |
| `tools/thumbnails/`         | Rust utility for generating gallery thumbnails with Octant           |

## Adding a dataset to the gallery

Create a new file at `content/gallery/<key>.mdx`. The front matter is validated against
`galleryEntrySchema` in `lib/gallery.ts`, and the build will fail if any required field is
missing:

```mdx
---
title: NASA MUR Sea Surface Temperature
description: One-sentence summary displayed on the gallery card.
store: https://mur-sst.s3.us-west-2.amazonaws.com/zarr-v1/
format: zarr            # zarr | icechunk | ome-zarr | geotiff | netcdf | hdf5 | grib
domain: ocean           # climate | weather | ocean | earth-observation | microscopy | medical | scivis | other
tags: [sst, satellite]
credit: NASA JPL PO.DAAC          # attribution requested by the data provider
license: NASA open data           # SPDX identifier when available
license_url: https://...
source_page: https://...          # provider's landing page for the dataset
citation: Optional citation or DOI
open:                              # optional share-link parameters appended after src
  var: analysed_sst
desktop_only: false                # set to true if the server does not send CORS headers
thumbnail: /gallery/mur-sst.webp   # optional path under public/
---

A paragraph or two describing the dataset, displayed on its detail page.
```

Please verify that the store opens cleanly in Octant before submitting a pull request, and
only contribute datasets whose license permits public linking.

### Generating a thumbnail

Gallery thumbnails are `800x450` WebP images stored under `public/gallery/` and referenced
by the entry's `thumbnail` field. You can create one manually (for example, from a
screenshot) or generate it automatically with the bundled Rust helper tool. With
[Rust](https://rust-lang.org/tools/install/) and Octant installed (`cargo install octant`):

```bash
cargo run --release --manifest-path tools/thumbnails/Cargo.toml -- <key>
```

The tool opens the entry in Octant using the same share link as its **Open in Octant**
button, waits for the plot to finish loading, and saves an `800x450` WebP image (with axes
and colorbars) to the path specified by `thumbnail` (defaulting to `/gallery/<key>.webp` if
not yet set—remember to add that field to the front matter). A graphical window opens
briefly during capture.

Omit `<key>` to regenerate all gallery thumbnails. Pass `--octant <path>` to use a specific
Octant binary, or `--no-colorbar` and `--no-axes` to hide those elements. For more details,
see [Thumbnails and scripting](content/docs/snapshots.mdx).
