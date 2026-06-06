import type { Metadata } from "next";
import PageWrapper from "@/components/layout/PageWrapper";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Our Projects",
  description: "Explore Merry Land Lahore and Subhan Smart City Gujranwala — Pakistan's most premium LDA-approved residential plot developments.",
};

export default function ProjectsPage() {
  return (
    <PageWrapper>
      <ProjectsClient />
    </PageWrapper>
  );
}
