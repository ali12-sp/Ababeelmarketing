"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Home, MapPin, type LucideIcon } from "lucide-react";
import AbabelLogo from "@/components/ui/AbabelLogo";
import Badge from "@/components/ui/Badge";

type ProjectShowcaseItem = {
  name: string;
  location: string;
  type: string;
  description: string;
  status: string;
  opportunity: string;
  image: string | null;
  imageAlt: string | null;
  cta: string;
  href: string;
  icon: LucideIcon;
  featured: boolean;
};

const projectsData: ProjectShowcaseItem[] = [
  {
    name: "Merry Land",
    location: "Mardan",
    type: "Housing Society",
    description:
      "A gated Mardan housing society focused on residential plots, planned access, family living, and long-term land value.",
    status: "Active Project",
    opportunity: "Residential & Commercial Plots",
    image:
      "https://starmarketing-public-bucket.s3.ap-south-1.amazonaws.com/strapi-media/Whats_App_Image_2024_01_17_at_5_36_19_PM_9d5117079c.jpeg",
    imageAlt: "Merry Land Housing Society entrance render in Mardan",
    cta: "View Details",
    href: "/projects/merry-land",
    icon: Home,
    featured: true,
  },
  {
    name: "Subhan Smart City",
    location: "Mardan",
    type: "Housing Society",
    description:
      "A modern Mardan housing society offering plot-based investment in a planned, community-focused environment.",
    status: "Active Project",
    opportunity: "Flexible Plot Investment",
    image: null,
    imageAlt: null,
    cta: "View Details",
    href: "/projects/subhan-smart-city",
    icon: Building2,
    featured: true,
  },
];

const filters = ["All Projects", "Housing", "Mardan"];

export default function ProjectCards() {
  const [activeFilter, setActiveFilter] = useState("All Projects");

  const visibleProjects = projectsData.filter((project) => {
    if (activeFilter === "All Projects") return true;
    if (activeFilter === "Housing") return project.type === "Housing Society";
    return project.location === activeFilter;
  });

  return (
    <section className="sl-light pb-20 sm:pb-24">
      <div className="container-custom">
        <div className="flex w-full flex-col items-center py-20 text-center sm:py-24">
          <div className="mb-7 inline-flex h-11 min-w-[220px] cursor-default items-center justify-center rounded-md border border-[#8A6A16]/35 bg-[linear-gradient(135deg,#F2D98A_0%,#C9A84C_100%)] px-8 text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#0B1628] shadow-[0_14px_28px_rgba(201,168,76,0.22)]">
            Our Projects
          </div>
          <h2
            className="text-[38px] font-light leading-tight text-[#101A2F] sm:text-[50px]"
            style={{ fontFamily: "Cormorant Garamond, serif" }}
          >
            Verified Projects for{" "}
            <span className="italic text-[#C9A84C]">Confident Investment</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[760px] text-center text-base leading-8 text-[#5A6478] sm:text-lg">
            Explore two active projects in Mardan, designed for housing, plot investment, and long-term value
            creation.
          </p>
        </div>

        <div className="mb-12 flex flex-wrap items-center justify-center gap-2 sm:mb-14">
          {filters.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`h-9 rounded-full border px-3.5 text-[11px] font-bold transition duration-200 hover:-translate-y-0.5 sm:px-4 ${
                  active
                    ? "border-[#8A6A16]/35 bg-[linear-gradient(135deg,#F2D98A,#C9A84C)] text-[#0B1628] shadow-[0_10px_22px_rgba(201,168,76,0.2)]"
                    : "border-[#C9A84C]/28 bg-[#FFFDF8]/76 text-[#263247] hover:border-[#C9A84C]/58 hover:text-[#0B1628]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {visibleProjects.map((project, i) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.name}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className={`group/card flex min-h-full flex-col overflow-hidden rounded-lg border border-[#C9A84C]/25 bg-[#FFFDF8]/92 shadow-[0_22px_48px_rgba(11,22,40,0.09)] backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:border-[#C9A84C]/55 hover:shadow-[0_30px_60px_rgba(11,22,40,0.14)] ${
                  project.featured ? "lg:col-span-3" : "lg:col-span-2"
                }`}
              >
                <div className="relative h-[232px] min-h-[232px] overflow-hidden bg-[#0B1628]">
                  {project.image ? (
                    <>
                      <Image
                        src={project.image}
                        alt={project.imageAlt || project.name}
                        fill
                        className="object-cover transition duration-700 group-hover/card:scale-105"
                        sizes={project.featured ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 100vw, 33vw"}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,22,40,0.06)_0%,rgba(11,22,40,0.72)_100%)]" />
                    </>
                  ) : (
                    <div className="relative flex h-full min-h-[232px] items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_76%_22%,rgba(201,168,76,0.18),transparent_42%),linear-gradient(135deg,#071426_0%,#132040_58%,#0B1628_100%)] px-8 text-center">
                      <div className="absolute inset-0 opacity-[0.16] [background-image:repeating-linear-gradient(135deg,transparent_0,transparent_24px,rgba(201,168,76,0.32)_25px,transparent_26px)]" />
                      <AbabelLogo
                        size={project.featured ? 180 : 150}
                        color="#C9A84C"
                        className="absolute right-4 top-1/2 -translate-y-1/2 opacity-[0.08]"
                      />
                      <div className="absolute left-5 top-5 h-12 w-12 border-l border-t border-[#C9A84C]/45" />
                      <div className="absolute bottom-5 right-5 h-12 w-12 border-b border-r border-[#C9A84C]/45" />
                      <div className="relative z-10">
                        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-md border border-[#C9A84C]/30 bg-[#C9A84C]/15 text-[#F2D98A]">
                          <Icon size={24} />
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="absolute left-4 top-4">
                    <Badge variant="gold" className="bg-[#0B1628]/75 text-[#F2D98A] backdrop-blur-md">
                      {project.status}
                    </Badge>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                    <div>
                      <h3
                        className="text-[30px] font-light leading-none text-white"
                        style={{ fontFamily: "Cormorant Garamond, serif" }}
                      >
                        {project.name}
                      </h3>
                      <div className="mt-2 flex items-center gap-1.5 text-sm font-medium text-white/78">
                        <MapPin size={14} className="text-[#D7B95F]" />
                        {project.location}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-5 grid gap-2.5 text-xs">
                    <MetaRow label="Location" value={project.location} />
                    <MetaRow label="Category" value={project.type} />
                    <MetaRow label="Opportunity" value={project.opportunity} />
                  </div>

                  <p className="line-clamp-2 flex-1 text-sm leading-7 text-[#4F5B70]">{project.description}</p>

                  <div className="mt-6 border-t border-[#C9A84C]/18 pt-5">
                    <Link
                      href={project.href}
                      className="group/cta inline-flex h-12 w-full items-center justify-center gap-2 rounded-md border border-[#8A6A16]/30 bg-[linear-gradient(135deg,#F2D98A_0%,#C9A84C_100%)] px-5 text-sm font-extrabold text-[#0B1628] shadow-[0_14px_28px_rgba(201,168,76,0.18)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_34px_rgba(201,168,76,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/55"
                    >
                      {project.cta}
                      <ArrowRight size={15} className="transition group-hover/cta:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-md border border-[#C9A84C]/18 bg-[#F8F2E7]/54 px-3 py-2">
      <span className="font-bold uppercase tracking-[0.16em] text-[#8A6A16]">{label}</span>
      <span className="text-right font-bold text-[#0B1628]">{value}</span>
    </div>
  );
}
