"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Download,
  Home,
  MapPin,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import AbabelLogo from "@/components/ui/AbabelLogo";
import GoldDivider from "@/components/ui/GoldDivider";
import PageHero from "@/components/layout/PageHero";
import { projects, Project } from "@/lib/data/projects";

const iconMap: Record<string, LucideIcon> = {
  "merry-land": Home,
  "subhan-smart-city": Building2,
};

export default function ProjectsClient() {
  const [activeProject, setActiveProject] = useState(projects[0].id);

  useEffect(() => {
    const sections = projects
      .map((project) => document.getElementById(project.id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry) setActiveProject(visibleEntry.target.id);
      },
      { rootMargin: "-180px 0px -50% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <PageHero
        label="Ababeel Portfolio"
        title={<>Our <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Projects</span></>}
        subtitle="Explore active housing society projects in Mardan with clear plot sizes, pricing, installment plans, and guided investment support."
      />

      <GoldDivider />

      <nav
        aria-label="Project navigation"
        className="sticky top-[72px] z-40 border-y border-[#C9A84C]/28 bg-[#FFFDF8]/95 shadow-[0_12px_34px_rgba(11,22,40,0.08)] backdrop-blur-xl"
      >
        <div className="mx-auto w-full max-w-[1220px] overflow-x-auto px-6 py-3">
          <div className="flex min-w-max gap-2 lg:grid lg:min-w-0 lg:grid-cols-2">
            {projects.map((project) => {
              const Icon = iconMap[project.id] || Home;
              const isActive = activeProject === project.id;

              return (
                <a
                  key={project.id}
                  href={`#${project.id}`}
                  onClick={() => setActiveProject(project.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`group flex min-h-12 min-w-[205px] items-center gap-3 rounded-full border px-4 py-2.5 transition duration-200 hover:-translate-y-0.5 lg:min-w-0 ${
                    isActive
                      ? "border-[#C9A84C] bg-[#C9A84C] text-[#0B1628] shadow-[0_10px_24px_rgba(201,168,76,0.24)]"
                      : "border-[#C9A84C]/34 bg-[#FFFDF8] text-[#101A2F] hover:border-[#C9A84C]/70"
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      isActive ? "bg-[#0B1628] text-[#F2D98A]" : "bg-[#F8F2E7] text-[#A77D12]"
                    }`}
                  >
                    <Icon size={17} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold leading-5">{project.name}</span>
                    <span
                      className={`block text-[10px] font-semibold uppercase tracking-[0.14em] ${
                        isActive ? "text-[#0B1628]/68" : "text-[#8A6A16]"
                      }`}
                    >
                      {project.location}
                    </span>
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </nav>

      <section
        className="flex min-h-[300px] items-center justify-center border-b border-[#C9A84C]/20 bg-[#FFFDF8]"
        style={{ paddingBlock: "clamp(68px, 8vw, 96px)" }}
      >
        <div className="mx-auto flex w-full max-w-[920px] flex-col items-center justify-center px-6 text-center">
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#C9A84C]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#A77D12]">
                Detailed Portfolio
              </span>
              <span className="h-px w-10 bg-[#C9A84C]" />
            </div>
            <h2
              className="text-[42px] font-light leading-tight text-[#101A2F] sm:text-[58px]"
              style={{ fontFamily: "Cormorant Garamond, serif" }}
            >
              Explore Every{" "}
              <span className="italic text-[#C9A84C]">Opportunity</span>
            </h2>
            <p className="mx-auto mt-5 max-w-[760px] text-center text-base leading-8 text-[#5A6478]">
              Discover Ababeel&apos;s active housing society projects in Mardan with updated plot sizes, pricing, and
              installment details.
            </p>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,#F8F2E7_0%,#FFFDF8_42%,#F8F2E7_100%)] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1340px] px-4 sm:px-6">
          <div className="flex flex-col gap-12 md:gap-16 lg:gap-24">
            {projects.map((project, index) => {
              const Icon = iconMap[project.id] || Home;
              const imageFirst = index % 2 === 0;

              return (
                <motion.article
                  id={project.id}
                  key={project.id}
                  initial={{ opacity: 0, y: 34 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.65 }}
                  className="scroll-mt-36 overflow-hidden rounded-lg border border-[#C9A84C]/24 bg-[#FFFDF8] shadow-[0_24px_70px_rgba(7,20,38,0.08)]"
                >
                  <div className="grid items-stretch gap-3 lg:grid-cols-[1.02fr_0.98fr]">
                    <div className={imageFirst ? "" : "lg:order-2"}>
                      <div className="group relative h-full min-h-[360px] overflow-hidden bg-[#0B1628] lg:min-h-[500px]">
                        <ProjectMedia project={project} detail />
                      </div>
                    </div>

                    <div
                      className={`flex min-h-[360px] flex-col items-center justify-center bg-[#FFFDF8] px-9 py-10 sm:px-12 sm:py-12 lg:min-h-[500px] lg:px-20 lg:py-14 xl:px-24 ${
                        imageFirst ? "" : "lg:order-1"
                      }`}
                    >
                      <ProjectContent project={project} Icon={Icon} />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="bg-[#FAF8F5] px-4 sm:px-6"
        style={{ paddingTop: "80px", paddingBottom: "80px" }}
      >
        <div className="mx-auto w-full max-w-[1340px] overflow-hidden rounded-lg border border-[#C9A84C]/25 bg-white shadow-[0_16px_48px_rgba(26,26,46,0.05)]">
          <div className="flex flex-col items-center px-7 py-10 text-center sm:px-10 sm:py-12 lg:px-14">
            <div className="mx-auto max-w-[760px]">
              <h2
                className="text-[34px] font-light leading-tight text-[#1A1A2E] sm:text-[42px]"
                style={{ fontFamily: "Cormorant Garamond, serif" }}
              >
                Need Help Choosing the{" "}
                <span className="italic text-[#C9A84C]">Right Project?</span>
              </h2>
              <p className="mt-2 text-sm text-[#5A6478]">
                Speak with Ababeel about Merry Land and Subhan Smart City plot opportunities.
              </p>
            </div>
            <div className="mt-14 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex h-14 w-full min-w-[210px] items-center justify-center gap-3 rounded-md bg-[linear-gradient(135deg,#F2D98A,#C9A84C)] px-8 text-sm font-bold text-[#0B1628] shadow-[0_12px_24px_rgba(201,168,76,0.2)] transition hover:-translate-y-0.5 sm:w-auto"
              >
                Contact Our Team
                <ArrowRight size={15} />
              </Link>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923179615478"}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 w-full min-w-[210px] items-center justify-center gap-3 rounded-md bg-[#25D366] px-8 text-sm font-bold text-white shadow-[0_12px_24px_rgba(37,211,102,0.2)] transition hover:-translate-y-0.5 sm:w-auto"
              >
                <MessageCircle size={16} />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ProjectContent({
  project,
  Icon,
}: {
  project: Project;
  Icon: LucideIcon;
}) {
  const brochure = project.brochure;

  return (
    <div className="mx-auto w-full max-w-[540px]">
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-md bg-[#FAF8F5] border border-[#C9A84C]/30 text-[#C9A84C]">
          <Icon size={20} />
        </span>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A77D12]">
            {project.type}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#5A6478]">
            <MapPin size={13} className="text-[#C9A84C]" />
            {project.location}
          </p>
        </div>
      </div>

      <h2
        className="text-[44px] font-light leading-none text-[#101A2F] sm:text-[56px]"
        style={{ fontFamily: "Cormorant Garamond, serif" }}
      >
        {project.name}
      </h2>
      <p className="mt-6 text-base leading-8 text-[#5A6478]">{project.detail}</p>

      <div className="mt-6 inline-flex rounded-md border border-[#C9A84C]/28 bg-[#C9A84C]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#8A6A16]">
        {project.model}
      </div>

      {brochure && (
        <div className="mt-6 rounded-lg border border-[#C9A84C]/24 bg-[linear-gradient(135deg,#FFFDF8_0%,#F8F2E7_100%)] p-4 shadow-[0_12px_32px_rgba(7,20,38,0.05)]">
          <div className="rounded-md border border-[#C9A84C]/18 bg-white/72 px-3 py-3">
            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#A77D12]">
              Available Plot Sizes
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {brochure.plotSizes.map((size) => (
                <span
                  key={size}
                  className="rounded-full border border-[#C9A84C]/24 bg-[#F8F2E7] px-3 py-1 text-xs font-extrabold text-[#101A2F]"
                >
                  {size}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <BrochureDetail label="Rate" value={brochure.ratePerMarla} />
            <BrochureDetail label="Installment" value={brochure.installmentPlan} />
            <BrochureDetail label="Down Payment" value={brochure.downPayment} />
          </div>
          <div className="mt-3 rounded-md border border-[#C9A84C]/20 bg-white/70 px-3 py-2 text-xs font-bold text-[#263247]">
            {brochure.chargesNote}
          </div>
        </div>
      )}

      <div className="mt-7 grid gap-3 sm:grid-cols-3">
        {project.highlights.map((highlight) => (
          <div
            key={highlight}
            className="flex min-h-14 items-center gap-2.5 rounded-md border border-[#C9A84C]/20 bg-[#F8F2E7]/68 px-3.5 py-2.5 text-xs font-bold leading-5 text-[#263247]"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C9A84C]/14 text-[#A77D12]">
              <CheckCircle2 size={14} />
            </span>
            {highlight}
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col sm:flex-row gap-3 w-full">
        {brochure && (
          <a
            href={brochure.image}
            download
            className="inline-flex h-14 flex-1 items-center justify-center gap-3 rounded-lg border border-[#8A6A16]/35 bg-[linear-gradient(135deg,#F2D98A_0%,#C9A84C_100%)] px-8 text-sm font-extrabold text-[#0B1628] shadow-[0_12px_24px_rgba(201,168,76,0.22)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(201,168,76,0.28)]"
          >
            Download Brochure
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0B1628]/10">
              <Download size={15} />
            </span>
          </a>
        )}
        <Link
          href={`/projects/${project.id}`}
          className={`inline-flex h-14 items-center justify-center gap-3 rounded-lg px-8 text-sm font-extrabold transition hover:-translate-y-0.5 ${
            brochure
              ? "flex-1 border border-[#C9A84C]/45 bg-white text-[#1A1A2E] shadow-[0_12px_24px_rgba(26,26,46,0.05)] hover:bg-[#FAF8F5]"
              : "w-full border border-[#8A6A16]/35 bg-[linear-gradient(135deg,#F2D98A_0%,#C9A84C_100%)] text-[#0B1628] shadow-[0_12px_24px_rgba(201,168,76,0.22)] hover:shadow-[0_18px_38px_rgba(201,168,76,0.28)]"
          }`}
        >
          View Details
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0B1628]/10">
            <ArrowRight size={15} />
          </span>
        </Link>
      </div>
    </div>
  );
}

function BrochureDetail({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-[#C9A84C]/20 bg-white/72 px-3 py-2.5">
      <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#A77D12]">{label}</p>
      <p className="mt-1 text-xs font-extrabold leading-5 text-[#101A2F]">{value}</p>
    </div>
  );
}

function ProjectMedia({
  project,
  detail = false,
}: {
  project: Project;
  detail?: boolean;
}) {
  const Icon = iconMap[project.id] || Home;

  if (project.heroImage) {
    return (
      <>
        <div
          role="img"
          aria-label={project.imageAlt}
          className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url("${project.heroImage}")` }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,22,40,0.02)_20%,rgba(11,22,40,0.34)_100%)]" />
      </>
    );
  }

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_78%_20%,rgba(201,168,76,0.12),transparent_38%),linear-gradient(135deg,#FFFDF8_0%,#F8F2E7_58%,#FAF8F5_100%)] px-7 text-center">
      <div className="absolute inset-0 opacity-[0.14] [background-image:repeating-linear-gradient(135deg,transparent_0,transparent_26px,rgba(201,168,76,0.22)_27px,transparent_28px)]" />
      <div className="absolute left-5 top-5 h-12 w-12 border-l border-t border-[#C9A84C]/35" />
      <div className="absolute bottom-5 right-5 h-12 w-12 border-b border-r border-[#C9A84C]/35" />
      <AbabelLogo
        size={detail ? 210 : 170}
        color="#C9A84C"
        className="absolute right-4 top-1/2 -translate-y-1/2 opacity-[0.08]"
      />
      <div className="relative z-10">
        <span
          className={`mx-auto flex items-center justify-center rounded-md border border-[#C9A84C]/30 bg-[#C9A84C]/8 text-[#C9A84C] ${
            detail ? "h-16 w-16" : "h-14 w-14"
          }`}
        >
          <Icon size={detail ? 28 : 24} />
        </span>
        <p
          className={`mt-5 font-light leading-tight text-[#1A1A2E] ${detail ? "text-4xl" : "text-3xl"}`}
          style={{ fontFamily: "Cormorant Garamond, serif" }}
        >
          {project.name}
        </p>
        <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#8A6A16]">
          Official Project Media
        </p>
      </div>
    </div>
  );
}
