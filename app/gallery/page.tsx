import type { Metadata } from "next";
import PageWrapper from "@/components/layout/PageWrapper";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Explore Merry Land and Subhan Smart City through our photo gallery — site imagery, development progress, and events.",
};

export default function GalleryPage() {
  return (
    <PageWrapper>
      <GalleryClient />
    </PageWrapper>
  );
}
