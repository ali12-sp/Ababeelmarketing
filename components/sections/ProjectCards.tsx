"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import Badge from "@/components/ui/Badge";

const projectsData = [
  {
    name: "Merry Land",
    slug: "merry-land",
    location: "Lahore, Punjab",
    totalPlots: 450,
    available: 186,
    sizes: "3, 5, 10 Marla",
    status: "Development Phase",
    statusVariant: "warning" as const,
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80",
    startingPrice: "PKR 18,00,000",
    tag: "LDA Approved",
  },
  {
    name: "Subhan Smart City",
    slug: "subhan-smart-city",
    location: "Gujranwala, Punjab",
    totalPlots: 620,
    available: 310,
    sizes: "5, 10 Marla, 1 Kanal",
    status: "Booking Open",
    statusVariant: "success" as const,
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1200&q=80",
    startingPrice: "PKR 28,00,000",
    tag: "Booking Open",
  },
];

export default function ProjectCards() {
  return (
    <section className="section-pad" style={{ background: "#F9F7F3" }}>
      <div className="container-custom">
        <div className="text-center mb-16">
          <SectionLabel className="justify-center" light />
          <p className="text-xs font-medium uppercase tracking-[0.25em] mb-4" style={{ color: "#C9A84C" }}>
            — Our Projects —
          </p>
          <h2
            className="text-[40px] sm:text-[54px] font-light leading-tight"
            style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E", letterSpacing: "-0.02em" }}
          >
            Invest in Pakistan's{" "}
            <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Future</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-base" style={{ color: "#5A6478" }}>
            Two flagship projects. Two thriving cities. One trusted developer.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projectsData.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-sm overflow-hidden"
              style={{ boxShadow: "0 4px 24px rgba(26,26,46,0.07)", border: "1px solid #EDE8DF" }}
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(180deg, rgba(11,22,40,0.15) 0%, rgba(11,22,40,0.65) 100%)" }}
                />
                {/* Gold border reveal on hover */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#C9A84C] transition-colors duration-500 pointer-events-none" />

                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge variant={project.statusVariant}>{project.status}</Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <div
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{ background: "rgba(201,168,76,0.92)", color: "#0B1628" }}
                  >
                    {project.available} Available
                  </div>
                </div>

                {/* Project name overlay */}
                <div className="absolute bottom-5 left-5">
                  <h3
                    className="text-[30px] text-white font-light leading-none"
                    style={{ fontFamily: "Cormorant Garamond, serif" }}
                  >
                    {project.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-white/70 text-sm mt-1">
                    <MapPin size={12} className="text-[#C9A84C]" />
                    {project.location}
                  </div>
                </div>
              </div>

              {/* Card body */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-4 text-sm" style={{ color: "#5A6478" }}>
                    <span>{project.totalPlots} Total Plots</span>
                    <span className="w-1 h-1 rounded-full bg-[#C9A84C]" />
                    <span>{project.sizes}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-xs" style={{ color: "#8B96A8" }}>Starting from</div>
                    <div className="font-semibold text-sm" style={{ color: "#C9A84C" }}>{project.startingPrice}</div>
                  </div>
                </div>

                {/* Bottom divider + CTA */}
                <div
                  className="pt-5 flex items-center justify-between"
                  style={{ borderTop: "1px solid #EDE8DF" }}
                >
                  <div className="flex items-center gap-2 text-xs" style={{ color: "#8B96A8" }}>
                    <span
                      className="inline-block w-2 h-2 rounded-full"
                      style={{ background: project.statusVariant === "success" ? "#2ECC71" : "#F59E0B" }}
                    />
                    {project.tag}
                  </div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium transition-all duration-200 group/link"
                    style={{ color: "#C9A84C" }}
                  >
                    Explore Project
                    <ArrowRight size={14} className="transition-transform duration-200 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View all link */}
        <div className="text-center mt-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-sm text-sm font-medium transition-all duration-200 hover:-translate-y-1"
            style={{ border: "1.5px solid #C9A84C", color: "#C9A84C" }}
          >
            View All Projects <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
