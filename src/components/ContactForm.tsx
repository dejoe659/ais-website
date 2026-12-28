"use client";
import { useSearchParams } from "next/navigation";
import { enquiryTypes } from "@/lib/forms";
import LeadForm from "./LeadForm";

export default function ContactForm() {
  const type = useSearchParams().get("type") ?? "";
  const valid = (enquiryTypes as readonly string[]).includes(type) ? type : "";
  return <LeadForm key={valid} kind="contact" defaults={{ enquiryType: valid }} />;
}
