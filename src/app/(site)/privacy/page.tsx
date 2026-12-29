import Legal from "@/components/Legal";
import { meta } from "@/lib/seo";

export const generateMetadata = () => meta("Privacy Policy", "How we handle information submitted through this website.", "/privacy");

export default function Page() {
  return <Legal title="Privacy Policy" page="privacy" />;
}
