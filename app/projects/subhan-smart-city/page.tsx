import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject } from "@/lib/data/projects";
import ProjectDetail from "@/components/project/ProjectDetail";
import PageWrapper from "@/components/layout/PageWrapper";

export const metadata: Metadata = {
  title: "Subhan Smart City | Premium Plots in Gujranwala",
  description: "Invest in Subhan Smart City — smart city development in Gujranwala with 5 Marla, 10 Marla & 1 Kanal plots. Booking open now.",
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
