import Legal from "@/components/Legal";
import { meta } from "@/lib/seo";

export const generateMetadata = () => meta("Terms and Conditions", "Terms for using this website.", "/terms");

export default function Page() {
  return <Legal title="Terms and Conditions" page="terms" />;
}
