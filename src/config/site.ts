/**
 * COMPANY DETAILS: edit this one file.
 * Anything in [square brackets] is a placeholder and is highlighted on the site.
 * For links (social, map, documents), leave "" until you have a real URL.
 */
export const site = {
  name: "AIS",
  tagline: "Inverter & renewable energy solutions",
  url: process.env.NEXT_PUBLIC_SITE_URL
    || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  logo: "", // put the official AIS logo in public/images and set e.g. "/images/ais-logo.png"
  description:
    "Inverter, energy storage and solar power solutions designed to make reliable, efficient and sustainable power accessible to businesses and communities.",
  contact: {
    address: "[Office street address, city, country]",
    email: "vichechiemerie001@gmail.com",
    phone: "08138053303",
    phoneIntl: "+2348138053303", // used for the call link
    whatsapp: "08138053303",
    whatsappIntl: "2348138053303", // digits only, with country code
    whatsappMessage: "Hello AIS, I would like to make an enquiry about your company and services.",
    hours: "[Office opening hours]",
    mapEmbedUrl: "", // Google Maps > Share > Embed a map > copy the src="..." URL
  },
  social: [
    { label: "LinkedIn", url: "" },
    { label: "X", url: "" },
    { label: "Facebook", url: "" },
    { label: "Instagram", url: "" },
    { label: "YouTube", url: "" },
  ],
  stats: [
    { value: "[00]", unit: "years", label: "Of experience" },
    { value: "[000]", unit: "MW", label: "Installed capacity" },
    { value: "[0,000]", unit: "", label: "Customers served" },
    { value: "[00]", unit: "", label: "Countries reached" },
  ],
};

export const investorResources = [
  { title: "Investor presentations", description: "Company overview and strategy presentations.", documents: [] },
  { title: "Annual reports", description: "Yearly reviews of the business.", documents: [] },
  { title: "Financial statements", description: "Published financial statements.", documents: [] },
  { title: "Company announcements", description: "News and notices for stakeholders.", documents: [] },
  { title: "Corporate governance", description: "Policies, charters and board information.", documents: [] },
] as { title: string; description: string; documents: { name: string; url: string }[] }[];

export const whatsappUrl = `https://wa.me/${site.contact.whatsappIntl}?text=${encodeURIComponent(site.contact.whatsappMessage)}`;
export const socialLinks = site.social.filter((s) => s.url);
