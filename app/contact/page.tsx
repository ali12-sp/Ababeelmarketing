import type { Metadata } from "next";
import PageWrapper from "@/components/layout/PageWrapper";
import ContactClient from "./ContactClient";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Ababeel Marketing & Developers. Enquire about Merry Land or Subhan Smart City in Mardan. We respond within 2 hours.",
};

export default function ContactPage() {
  return (
    <PageWrapper>
      <Suspense fallback={<div className="h-96 flex items-center justify-center"><div className="w-8 h-8 border-4 border-[#C9A84C] border-t-transparent rounded-full animate-spin" /></div>}>
        <ContactClient />
      </Suspense>
    </PageWrapper>
  );
}
