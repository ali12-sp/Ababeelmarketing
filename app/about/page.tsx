import type { Metadata } from "next";
import PageWrapper from "@/components/layout/PageWrapper";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Ababeel Marketing & Developers — 10+ years of building premium real estate in Pakistan.",
};

export default function AboutPage() {
  return (
    <PageWrapper>
      <AboutClient />
    </PageWrapper>
  );
}
