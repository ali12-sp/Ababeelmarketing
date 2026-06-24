import type { Metadata } from "next";
import PageWrapper from "@/components/layout/PageWrapper";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Explore Ababeel's two active Mardan projects: Merry Land and Subhan Smart City housing society opportunities.",
};

export default function ProjectsPage() {
  return (
    <PageWrapper>
      <ProjectsClient />
    </PageWrapper>
  );
}
