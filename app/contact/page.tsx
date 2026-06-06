import type { Metadata } from "next";
import PageWrapper from "@/components/layout/PageWrapper";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Ababeel Marketing & Developers. Enquire about Merry Land Lahore or Subhan Smart City Gujranwala. We respond within 2 hours.",
};

export default function ContactPage() {
  return (
    <PageWrapper>
      <ContactClient />
    </PageWrapper>
  );
}
