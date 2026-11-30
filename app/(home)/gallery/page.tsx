import type { Metadata } from "next";
import { type CardData, GalleryGrid } from "@/components/gallery/grid";
import { gallery, octantLink } from "@/lib/gallery";
import { asset, gitConfig } from "@/lib/shared";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Curated public datasets you can open directly in Octant, each credited to its original provider.",
};

export default function GalleryPage() {
  const cards: CardData[] = gallery
    .getPages()
    .map(({ url, data: d }) => ({
      url,
      title: d.title,
      description: d.description,
      format: d.format,
      domain: d.domain,
      tags: d.tags,
      credit: d.credit,
      store: d.store,
      href: octantLink(d),
      desktopOnly: d.desktop_only,
      thumbnail: d.thumbnail && asset(d.thumbnail),
    }))
    .sort((a, b) => a.title.localeCompare(b.title));

  return (
    <main className="container mx-auto max-w-6xl py-12 px-4">
      <h1 className="text-3xl font-bold mb-2">Gallery</h1>
      <p className="text-fd-muted-foreground mb-8 max-w-2xl">
        Explore public datasets streamed directly from cloud object storage.
        Open any entry in Octant&apos;s web app, or copy its link to paste into
        the desktop application. All datasets remain the property of their
        respective providers; please follow the attribution and license terms on
        each entry&apos;s page.{" "}
        <a
          className="underline"
          href={`https://github.com/${gitConfig.user}/${gitConfig.repo}/tree/${gitConfig.branch}/content/gallery`}
        >
          Contribute a dataset
        </a>
        .
      </p>
      <GalleryGrid cards={cards} />
    </main>
  );
}
