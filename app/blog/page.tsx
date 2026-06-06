import type { Metadata } from "next";
import PageWrapper from "@/components/layout/PageWrapper";
import BlogClient from "./BlogClient";

export const metadata: Metadata = {
  title: "Blog | Real Estate Insights",
  description: "Expert insights on Pakistan real estate, overseas buyer guides, and project updates from Ababeel Marketing & Developers.",
};

export default function BlogPage() {
  return (
    <PageWrapper>
      <BlogClient />
    </PageWrapper>
  );
}
