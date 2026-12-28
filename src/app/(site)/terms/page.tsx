import Legal from "@/components/Legal";
import { site } from "@/config/site";
import { meta } from "@/lib/seo";

export const metadata = meta("Terms and Conditions", "Terms for using this website.", "/terms");

export default function Terms() {
  return <Legal title="Terms and Conditions" sections={[
    ["Use of this website", `This website is operated by ${site.name}. Use it lawfully and do not attempt to disrupt it.`],
    ["Product information", "Content is for general information. Specifications may change and are confirmed only in a written quotation or contract."],
    ["Quotes and orders", "Submitting a form does not create a contract."],
    ["Investor information", "Nothing on this website is an offer or solicitation to buy or sell securities, or financial advice."],
    ["Intellectual property", "Content on this website may not be reproduced without permission."],
    ["Liability and governing law", "[Add limitation of liability and governing law.]"],
  ]} />;
}
