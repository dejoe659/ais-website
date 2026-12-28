import Legal from "@/components/Legal";
import { site } from "@/config/site";
import { meta } from "@/lib/seo";

export const metadata = meta("Privacy Policy", "How we handle information submitted through this website.", "/privacy");

export default function Privacy() {
  return <Legal title="Privacy Policy" sections={[
    ["Who we are", `${site.name}, ${site.contact.address}.`],
    ["What we collect", "Details you submit through our forms, such as your name, email address, phone number, organisation and message. Our hosting provider may also record technical data such as IP addresses."],
    ["Why we use it", "To respond to your enquiry, prepare quotes, handle investor requests and protect the website against abuse. [State the legal basis that applies.]"],
    ["Sharing", "With service providers that host the site or deliver messages for us. [List providers and any international transfers.]"],
    ["Retention", "[State how long submissions are kept.]"],
    ["Your rights", `You may ask to access, correct or delete your information by writing to ${site.contact.email}. [Name the applicable data protection law and regulator.]`],
    ["Cookies", "This website as built sets no analytics or advertising cookies. Update this section if you add any, including through an embedded map."],
  ]} />;
}
