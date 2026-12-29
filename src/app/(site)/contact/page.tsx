import Link from "next/link";
import { Suspense } from "react";
import { Briefcase, Clock, Handshake, LineChart, Mail, MapPin, Package, Phone as PhoneIcon } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { Email, Phone, Social, WhatsApp } from "@/components/Contacts";
import LeadForm from "@/components/LeadForm";
import { PageHero, T } from "@/components/ui";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { getContent, getSettings } from "@/lib/content";
import { meta } from "@/lib/seo";

export const generateMetadata = () => meta("Contact Us", "Contact our team about business, product, partnership or investor enquiries.", "/contact");

const enquiryCards = [[Briefcase, "Business enquiry"], [Package, "Product enquiry"], [Handshake, "Partnership"], [LineChart, "Investor enquiry"]] as const;

export default async function Contact() {
  const [c, s] = await Promise.all([getContent("contact"), getSettings()]);
  const rows = [
    [MapPin, "Office address", <T key="a">{s.address}</T>],
    [Mail, "Business email", <Email key="e" />],
    [PhoneIcon, "Telephone", <Phone key="p" />],
    [WhatsAppIcon, "WhatsApp", <WhatsApp key="w" label={`Chat on ${s.whatsapp}`} />],
    [Clock, "Opening hours", <T key="h">{s.hours}</T>],
  ] as const;
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} />
      <section className="wrap -mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {enquiryCards.map(([Icon, type], i) => (
          <Link key={type} href={`/contact?type=${encodeURIComponent(type)}#form`} className="card shadow-lg shadow-slate-900/5">
            <Icon className="size-7 text-electric" aria-hidden /><h2 className="mt-4 text-lg font-bold">{c.enquiries[i].title}</h2><p className="mt-1 text-sm">{c.enquiries[i].text}</p>
          </Link>
        ))}
      </section>
      <section id="form" className="section">
        <div className="wrap grid gap-14 lg:grid-cols-[3fr_2fr]">
          <div>
            <h2 className="mb-8 text-3xl font-extrabold">Send us a message</h2>
            <Suspense fallback={<LeadForm kind="contact" />}><ContactForm /></Suspense>
          </div>
          <div>
            <dl className="space-y-6">
              {rows.map(([Icon, label, value]) => (
                <div key={label} className="flex gap-4"><Icon className="mt-1 size-5 shrink-0 text-electric" aria-hidden /><div><dt className="font-bold text-navy">{label}</dt><dd className="mt-1 break-words">{value}</dd></div></div>
              ))}
            </dl>
            {s.social.some((x) => x.url) && (
              <>
                <h3 className="mt-8 mb-3 font-bold">Follow us</h3>
                <Social />
              </>
            )}
            {s.mapEmbedUrl ? (
              <iframe title="Map showing our office" src={s.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-8 h-80 w-full rounded-2xl border-0" />
            ) : (
              <div className="mt-8 grid h-72 place-items-center rounded-2xl border-2 border-dashed border-slate-300 bg-mist p-6 text-center">
                <p><MapPin className="mx-auto mb-3 size-8 text-slate-400" aria-hidden /><T>[Google Maps location]</T></p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
