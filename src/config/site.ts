/** Text, contacts and images are edited at /admin (defaults: content/site.json). */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

/** 0813... becomes 234813... (Nigeria). Numbers typed with a country code are kept. */
export const international = (phone: string) => phone.replace(/\D/g, "").replace(/^0/, "234");
export const whatsappLink = (number: string, message: string) => `https://wa.me/${international(number)}?text=${encodeURIComponent(message)}`;
