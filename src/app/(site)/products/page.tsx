import Catalogue from "@/components/Catalogue";
import { PageHero } from "@/components/ui";
import { meta } from "@/lib/seo";

export const metadata = meta("Products", "Solar, hybrid, off-grid and grid-tied inverters, battery storage, solar power systems and energy management solutions.", "/products");

export default function Products() {
  return (
    <>
      <PageHero eyebrow="Products" title="Inverters, storage and energy solutions." intro="Browse by category, compare key specifications and request a quote." />
      <Catalogue />
    </>
  );
}
