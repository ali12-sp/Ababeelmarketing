import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject } from "@/lib/data/projects";
import ProjectDetail from "@/components/project/ProjectDetail";
import PageWrapper from "@/components/layout/PageWrapper";

export const metadata: Metadata = {
  title: "Merry Land | Premium Plots in Lahore",
  description: "Invest in Merry Land — LDA-approved residential plots (3, 5, 10 Marla) in Lahore, Punjab. Easy installments. 186 plots available.",
};

export default function MerryLandPage() {
  const project = getProject("merry-land");
  if (!project) notFound();
  return (
    <PageWrapper>
      <ProjectDetail project={project} />
    </PageWrapper>
  );
}
