"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Home } from "lucide-react";

const projects = [
  {
    icon: Home,
    title: "Merry Land",
    desc: "A Mardan housing society with residential and commercial plot opportunities for buyers and investors.",
    image:
      "https://starmarketing-public-bucket.s3.ap-south-1.amazonaws.com/strapi-media/Whats_App_Image_2024_01_17_at_5_36_19_PM_9d5117079c.jpeg",
    imageAlt: "Merry Land housing society entrance",
    label: "Mardan Housing Society",
    bullets: ["Residential plots", "Commercial opportunities", "Guided investment support"],
  },
  {
    icon: Building2,
    title: "Subhan Smart City",
    desc: "A modern Mardan housing society with flexible plot options in a planned development environment.",
    image: "/images/hero/subhan-smart-city-wide-lawn.png",
    imageAlt: "Subhan Smart City landscaped entrance",
    label: "Mardan Housing Society",
    bullets: ["Flexible plot options", "Planned community living", "Booking support available"],
  },
];

export default function InvestmentCategoriesSection() {
  return (
    <section className="sl-light">
      <div className="flex min-h-[260px] w-full items-center justify-center px-6 py-14 sm:px-8">
        <div className="w-full max-w-3xl text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#C9A84C]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#A77D12]">
              Featured Mardan Projects
            </span>
            <span className="h-px w-10 bg-[#C9A84C]" />
          </div>
          <h2
            className="text-[40px] font-light leading-tight text-[#101A2F] sm:text-[54px]"
            style={{ fontFamily: "Cormorant Garamond, serif" }}
          >
            Choose the Project That{" "}
            <span className="italic text-[#C9A84C]">Fits Your Goal</span>
          </h2>
        </div>
      </div>

      <div className="container-custom pb-16 sm:pb-24">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative flex min-h-full flex-col overflow-hidden rounded-md border border-[#C9A84C]/24 bg-[#FFFDF8]/92 shadow-[0_18px_42px_rgba(11,22,40,0.08)] backdrop-blur-md transition duration-300 hover:-translate-y-1.5 hover:border-[#C9A84C]/58 hover:shadow-[0_26px_58px_rgba(11,22,40,0.13)]"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#C9A84C,transparent)] opacity-70" />

                <div className="relative h-[230px] overflow-hidden bg-[#0B1628]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,22,40,0.04)_20%,rgba(11,22,40,0.82)_100%)]" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F2D98A]">
                      {project.label}
                    </span>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#C9A84C]/35 bg-[#0B1628]/82 text-[#F2D98A] shadow-[0_0_0_rgba(201,168,76,0)] backdrop-blur-md transition group-hover:border-[#F2D98A]/65 group-hover:shadow-[0_0_22px_rgba(201,168,76,0.28)]">
                      <Icon size={20} />
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3
                    className="mb-3 text-[28px] font-light leading-tight text-[#101A2F]"
                    style={{ fontFamily: "Cormorant Garamond, serif" }}
                  >
                    {project.title}
                  </h3>
                  <p className="flex-1 text-sm leading-7 text-[#5A6478]">{project.desc}</p>
                  <ul className="mt-5 space-y-2.5">
                    {project.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2 text-xs font-semibold text-[#394052]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C9A84C]" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/projects"
                    className="group/cta mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[#C9A84C]/45 bg-[#C9A84C]/10 px-5 text-sm font-bold text-[#8A6A16] transition duration-200 hover:-translate-y-0.5 hover:bg-[#C9A84C] hover:text-[#0B1628]"
                  >
                    View Project Details
                    <ArrowRight size={15} className="transition group-hover/cta:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
