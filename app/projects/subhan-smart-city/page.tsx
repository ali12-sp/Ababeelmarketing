import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject } from "@/lib/data/projects";
import ProjectDetail from "@/components/project/ProjectDetail";
import PageWrapper from "@/components/layout/PageWrapper";

export const metadata: Metadata = {
  title: "Subhan Smart City | Premium Plots in Mardan",
  description:
    "Invest in Subhan Smart City in Mardan with flexible plot options and guided support. Booking open now.",
};

export default function SubhanSmartCityPage() {
  const project = getProject("subhan-smart-city");
  if (!project) notFound();
  return (
    <PageWrapper>
      <ProjectDetail project={project} />
    </PageWrapper>
  );
}
