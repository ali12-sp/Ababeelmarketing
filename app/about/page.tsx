import type { Metadata } from "next";
import PageWrapper from "@/components/layout/PageWrapper";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Ababeel Marketing & Developers and its verified real estate and housing opportunities in Mardan.",
};

export default function AboutPage() {
  return (
    <PageWrapper>
      <AboutClient />
    </PageWrapper>
  );
}
