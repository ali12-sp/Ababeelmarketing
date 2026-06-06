"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight, CheckCircle } from "lucide-react";
import Badge from "@/components/ui/Badge";
import GoldDivider from "@/components/ui/GoldDivider";
import PageHero from "@/components/layout/PageHero";
import { projects } from "@/lib/data/projects";

export default function ProjectsClient() {
  return (
    <>
      <PageHero
        label="Portfolio"
        title={<>Our <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Projects</span></>}
        subtitle="Two landmark developments. Two cities. One promise — premium land with full legal protection."
        image="https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=1920&q=80"
      />

      <GoldDivider />

      <section style={{ background: "#FFFFFF" }}>
        {projects.map((project, i) => (
          <div key={project.id} style={{ background: i % 2 === 0 ? "#FFFFFF" : "#F9F7F3" }}>
            <div className="section-pad">
              <div className="container-custom">
                <div className={`grid lg:grid-cols-2 gap-14 items-center`}>
                  <motion.div initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
                    className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="relative aspect-[4/3] rounded-sm overflow-hidden group"
                      style={{ boxShadow: "0 16px 48px rgba(26,26,46,0.13)" }}>
                      <Image src={project.heroImage} alt={project.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 50vw" />
                      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 50%, rgba(11,22,40,0.55) 100%)" }} />
                      {/* Gold corner accents */}
                      <div className="absolute top-4 left-4 w-10 h-10" style={{ borderTop: "1.5px solid rgba(201,168,76,0.7)", borderLeft: "1.5px solid rgba(201,168,76,0.7)" }} />
                      <div className="absolute bottom-4 right-4 w-10 h-10" style={{ borderBottom: "1.5px solid rgba(201,168,76,0.7)", borderRight: "1.5px solid rgba(201,168,76,0.7)" }} />
                      <div className="absolute bottom-4 left-4 flex gap-2">
                        <div className="px-3 py-1.5 rounded-sm text-xs font-medium" style={{ background: "rgba(201,168,76,0.92)", color: "#0B1628" }}>
                          {project.availablePlots} Available
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div initial={{ opacity: 0, x: i % 2 === 0 ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
                    className={i % 2 === 1 ? "lg:order-1" : ""}>
                    <Badge variant={project.statusColor} className="mb-5">{project.status}</Badge>
                    <h2 className="text-[46px] font-light mb-2" style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E", letterSpacing: "-0.02em" }}>
                      {project.name}
                    </h2>
                    <div className="flex items-center gap-2 mb-7 text-sm" style={{ color: "#8B96A8" }}>
                      <MapPin size={13} style={{ color: "#C9A84C" }} />{project.location}
                    </div>
                    <p className="leading-relaxed mb-8 text-[15px]" style={{ color: "#5A6478" }}>{project.description[0]}</p>

                    <div className="grid grid-cols-3 gap-3 mb-7">
                      {project.plotSizes.map((ps) => (
                        <div key={ps.size} className="p-3.5 rounded-sm text-center bg-white"
                          style={{ border: "1px solid #EDE8DF", boxShadow: "0 1px 4px rgba(26,26,46,0.04)" }}>
                          <div className="font-semibold text-sm" style={{ color: "#1A1A2E" }}>{ps.size}</div>
                          <div className="text-xs mt-0.5" style={{ color: "#C9A84C" }}>{ps.priceLabel}</div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-x-5 gap-y-2 mb-8">
                      {project.amenities.slice(0, 5).map((a) => (
                        <div key={a} className="flex items-center gap-1.5 text-xs" style={{ color: "#5A6478" }}>
                          <CheckCircle size={11} style={{ color: "#C9A84C" }} />{a}
                        </div>
                      ))}
                    </div>

                    <Link href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 px-8 py-3.5 rounded-sm text-sm font-semibold transition-all duration-200 hover:-translate-y-1 group/btn"
                      style={{ background: "#C9A84C", color: "#0B1628", boxShadow: "0 4px 18px rgba(201,168,76,0.35)" }}>
                      View Full Details <ArrowRight size={15} className="transition-transform group-hover/btn:translate-x-1" />
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
            {i < projects.length - 1 && <GoldDivider />}
          </div>
        ))}
      </section>
    </>
  );
}
