import { Email, Phone, WhatsApp } from "@/components/Contacts";

export const metadata = { title: "You are offline", robots: { index: false } };

export default function Offline() {
  return (
    <section className="wrap py-24 text-center">
      <h1 className="text-4xl font-extrabold">You are offline</h1>
      <p className="mt-4">Check your internet connection and try again. You can still reach us here:</p>
      <div className="mt-6 space-y-3"><p><Phone /></p><p><WhatsApp /></p><p><Email /></p></div>
    </section>
  );
}
