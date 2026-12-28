import { site, socialLinks, whatsappUrl } from "@/config/site";
import WhatsAppIcon from "./WhatsAppIcon";

export function Email() {
  return <a className="break-all hover:underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>;
}
export function Phone() {
  return <a className="hover:underline" href={`tel:${site.contact.phoneIntl}`}>{site.contact.phone}</a>;
}
export function WhatsApp({ label = "Chat with us" }: { label?: string }) {
  return (
    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold hover:underline">
      <WhatsAppIcon className="size-4" />{label}
    </a>
  );
}
/** Only links that have a URL in the config are shown. */
export function Social() {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Social media">
      {socialLinks.map((s) => <li key={s.label}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>)}
    </ul>
  );
}
