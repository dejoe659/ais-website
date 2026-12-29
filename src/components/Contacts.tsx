import { international, whatsappLink } from "@/config/site";
import { getSettings } from "@/lib/content";
import { T } from "./ui";
import WhatsAppIcon from "./WhatsAppIcon";

export async function Email() {
  const { email } = await getSettings();
  return email.includes("@") ? <a className="break-all hover:underline" href={`mailto:${email}`}>{email}</a> : <T>{email}</T>;
}
export async function Phone() {
  const { phone } = await getSettings();
  return <a className="hover:underline" href={`tel:+${international(phone)}`}>{phone}</a>;
}
export async function WhatsApp({ label = "Chat with us" }: { label?: string }) {
  const s = await getSettings();
  return (
    <a href={whatsappLink(s.whatsapp, s.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold hover:underline">
      <WhatsAppIcon className="size-4" />{label}
    </a>
  );
}
/** Only links that have a URL are shown. */
export async function Social() {
  const { social } = await getSettings();
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Social media">
      {social.filter((s) => s.url).map((s) => <li key={s.label}><a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a></li>)}
    </ul>
  );
}
