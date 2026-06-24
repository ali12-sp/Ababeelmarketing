import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject } from "@/lib/data/projects";
import ProjectDetail from "@/components/project/ProjectDetail";
import PageWrapper from "@/components/layout/PageWrapper";

export const metadata: Metadata = {
  title: "Merry Land | Premium Plots in Mardan",
  description:
    "Invest in Merry Land residential plots in Mardan. Easy installments and guided support from Ababeel Marketing & Developers.",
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
