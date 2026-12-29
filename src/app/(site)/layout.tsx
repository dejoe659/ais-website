import Header from "@/components/Header";
import ServiceWorker from "@/components/ServiceWorker";
import Footer from "@/components/Footer";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { international, siteUrl, whatsappLink } from "@/config/site";
import { getSettings } from "@/lib/content";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  const jsonLd = { "@context": "https://schema.org", "@type": "Organization", name: s.name, url: siteUrl, telephone: `+${international(s.phone)}`, email: s.email, description: s.description };
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:m-3 focus:rounded focus:bg-white focus:p-3">Skip to content</a>
      <Header name={s.name} logo={s.logo} />
      <main id="main">{children}</main>
      <Footer />
      <ServiceWorker />
      <a href={whatsappLink(s.whatsapp, s.whatsappMessage)} target="_blank" rel="noopener noreferrer" aria-label={`Chat with ${s.name} on WhatsApp`}
        className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg shadow-slate-900/30 transition-transform hover:scale-105 sm:right-6">
        <WhatsAppIcon className="size-7" />
      </a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
