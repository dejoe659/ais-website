import Catalogue from "@/components/Catalogue";
import { PageHero } from "@/components/ui";
import { getContent } from "@/lib/content";
import { meta } from "@/lib/seo";

export const generateMetadata = () => meta("Products", "Solar, hybrid, off-grid and grid-tied inverters, battery storage, solar power systems and energy management solutions.", "/products");

export default async function Products() {
  const c = await getContent("products");
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} />
      <Catalogue />
    </>
  );
}
