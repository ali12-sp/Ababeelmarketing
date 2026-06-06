"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Download, MessageCircle, CheckCircle, ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Project } from "@/lib/data/projects";
import Badge from "@/components/ui/Badge";
import GoldDivider from "@/components/ui/GoldDivider";
import EnquiryForm from "@/components/forms/EnquiryForm";

interface Props { project: Project; }

export default function ProjectDetail({ project }: Props) {
  const [installmentPlan, setInstallmentPlan] = useState<"3yr" | "4yr" | "5yr">("3yr");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const installmentKey = {
    "3yr": "monthlyInstallment3yr",
    "4yr": "monthlyInstallment4yr",
    "5yr": "monthlyInstallment5yr",
  } as const;

  return (
    <>
      {/* Hero — full cinematic with architectural gold details */}
      <section className="relative h-[72vh] min-h-[500px] flex items-end overflow-hidden"
        style={{ background: "linear-gradient(160deg, #0D1E38 0%, #0B1628 100%)" }}>
        <Image src={project.heroImage} alt={project.name} fill className="object-cover" priority sizes="100vw" style={{ opacity: 0.42 }} />
        {/* Radial vignette — natural edge darkening, centre stays visible */}
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, rgba(11,22,40,0.15) 0%, rgba(11,22,40,0.55) 65%, rgba(11,22,40,0.88) 100%)" }} />
        {/* Bottom readability fade */}
        <div className="absolute bottom-0 left-0 right-0 h-2/3" style={{ background: "linear-gradient(180deg, transparent 0%, rgba(11,22,40,0.85) 100%)" }} />
        {/* Gold top border */}
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #C9A84C 30%, #C9A84C 70%, transparent)" }} />
        {/* Gold architectural brackets */}
        <div className="absolute top-10 left-10 w-20 h-20 pointer-events-none" style={{ borderTop: "1px solid rgba(201,168,76,0.4)", borderLeft: "1px solid rgba(201,168,76,0.4)" }} />
        <div className="absolute top-10 right-10 w-20 h-20 pointer-events-none" style={{ borderTop: "1px solid rgba(201,168,76,0.4)", borderRight: "1px solid rgba(201,168,76,0.4)" }} />
        {/* Gold radial glow */}
        <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none" style={{ background: "radial-gradient(ellipse at top right, rgba(201,168,76,0.12) 0%, transparent 65%)" }} />

        <div className="container-custom relative z-10 pb-16">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#C9A84C] opacity-70" />
              <Badge variant={project.statusColor}>{project.status}</Badge>
            </div>
            <h1 className="text-[52px] sm:text-[80px] text-white font-light mb-3" style={{ fontFamily: "Cormorant Garamond, serif", letterSpacing: "-0.03em" }}>
              {project.name}
            </h1>
            <div className="flex items-center gap-2" style={{ color: "#8B9BB4" }}>
              <MapPin size={15} className="text-[#C9A84C]" />
              {project.location}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick stats bar — light */}
      <section style={{ background: "#FFFFFF", borderBottom: "1px solid #EDE8DF", boxShadow: "0 2px 12px rgba(26,26,46,0.05)" }}>
        <div className="container-custom py-4">
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
            {[
              { label: "Location", value: project.location },
              { label: "Total Plots", value: project.totalPlots.toString() },
              { label: "Available", value: project.availablePlots.toString() },
              { label: "Sizes", value: project.plotSizes.map(p => p.size).join(", ") },
              { label: "Status", value: project.status },
              { label: "Completion", value: project.expectedCompletion },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span style={{ color: "#8B96A8" }}>{item.label}:</span>
                <span className="font-medium" style={{ color: "#C9A84C" }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery strip */}
      <section className="py-8 overflow-x-auto" style={{ background: "#F9F7F3" }}>
        <div className="flex gap-4 px-6 min-w-max">
          {project.galleryImages.map((img, i) => (
            <motion.button key={i} onClick={() => setLightboxIndex(i)} whileHover={{ scale: 1.03 }}
              className="relative w-64 h-44 rounded-sm overflow-hidden shrink-0 focus:outline-none"
              style={{ border: "1px solid #EDE8DF", boxShadow: "0 2px 10px rgba(26,26,46,0.07)" }}
            >
              <Image src={img} alt={`${project.name} ${i + 1}`} fill className="object-cover" sizes="256px" />
              <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors flex items-center justify-center">
                <span className="text-white text-xs opacity-0 hover:opacity-100 transition-opacity bg-black/40 px-3 py-1 rounded">View</span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4" onClick={() => setLightboxIndex(null)}>
          <button className="absolute top-4 right-4 text-white" onClick={() => setLightboxIndex(null)}><X size={24} /></button>
          <button className="absolute left-4 text-white p-2" onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex - 1 + project.galleryImages.length) % project.galleryImages.length); }}><ChevronLeft size={32} /></button>
          <div className="relative w-full max-w-4xl aspect-video" onClick={(e) => e.stopPropagation()}>
            <Image src={project.galleryImages[lightboxIndex]} alt="" fill className="object-contain" sizes="100vw" />
          </div>
          <button className="absolute right-4 text-white p-2" onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex + 1) % project.galleryImages.length); }}><ChevronRight size={32} /></button>
        </div>
      )}

      {/* Main content — light */}
      <section className="section-pad" style={{ background: "#FFFFFF" }}>
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* About + progress */}
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.25em] mb-3" style={{ color: "#C9A84C" }}>About the Project</p>
              <h2 className="text-[36px] font-light mb-6" style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E" }}>
                Project Overview
              </h2>
              {project.description.map((para, i) => (
                <p key={i} className="leading-relaxed mb-4 text-[15px]" style={{ color: "#5A6478" }}>{para}</p>
              ))}

              {/* Progress */}
              <div className="mt-8 p-6 rounded-sm" style={{ background: "#F9F7F3", border: "1px solid #EDE8DF" }}>
                <div className="flex justify-between mb-3">
                  <span className="text-sm font-medium" style={{ color: "#1A1A2E" }}>Development Progress</span>
                  <span className="font-semibold" style={{ color: "#C9A84C" }}>{project.developmentProgress}%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: "#EDE8DF" }}>
                  <motion.div initial={{ width: 0 }} whileInView={{ width: `${project.developmentProgress}%` }} viewport={{ once: true }} transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full rounded-full" style={{ background: "linear-gradient(90deg, #C9A84C, #E8C97A)" }} />
                </div>
                <div className="flex justify-between mt-2 text-xs" style={{ color: "#8B96A8" }}>
                  <span>Started</span>
                  <span>Expected: {project.expectedCompletion}</span>
                </div>
              </div>
            </div>

            {/* Price table */}
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.25em] mb-3" style={{ color: "#C9A84C" }}>Investment Plans</p>
              <h2 className="text-[36px] font-light mb-6" style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E" }}>
                Prices & Installments
              </h2>

              {/* Plan selector */}
              <div className="flex gap-2 mb-5">
                {(["3yr", "4yr", "5yr"] as const).map((plan) => (
                  <button key={plan} onClick={() => setInstallmentPlan(plan)}
                    className="px-5 py-2 rounded-sm text-sm font-medium transition-all"
                    style={installmentPlan === plan
                      ? { background: "#C9A84C", color: "#0B1628" }
                      : { border: "1px solid #E5E0D8", color: "#5A6478", background: "#F9F7F3" }}>
                    {plan} Plan
                  </button>
                ))}
              </div>

              {/* Table */}
              <div className="rounded-sm overflow-hidden" style={{ border: "1px solid #EDE8DF" }}>
                <div className="grid grid-cols-3 px-4 py-3 text-xs font-semibold uppercase tracking-wider" style={{ background: "#F9F7F3", color: "#1A1A2E", borderBottom: "1px solid #EDE8DF" }}>
                  <span>Plot Size</span><span>Total Price</span><span style={{ color: "#C9A84C" }}>Monthly</span>
                </div>
                {project.plotSizes.map((ps, i) => (
                  <div key={ps.size} className="grid grid-cols-3 px-4 py-4 text-sm"
                    style={{ borderTop: i > 0 ? "1px solid #EDE8DF" : "none", background: i % 2 === 0 ? "#FFFFFF" : "#FDFAF4" }}>
                    <span className="font-semibold" style={{ color: "#1A1A2E" }}>{ps.size}</span>
                    <span style={{ color: "#5A6478" }}>{ps.priceLabel}</span>
                    <span className="font-medium" style={{ color: "#C9A84C" }}>PKR {ps[installmentKey[installmentPlan]].toLocaleString()}/mo</span>
                  </div>
                ))}
              </div>
              <p className="text-xs mt-2" style={{ color: "#8B96A8" }}>* 20% down payment. Prices exclusive of taxes.</p>

              <div className="flex flex-wrap gap-3 mt-6">
                <button className="inline-flex items-center gap-2 px-6 py-3 rounded-sm text-sm font-medium transition-all hover:-translate-y-0.5"
                  style={{ background: "#C9A84C", color: "#0B1628" }}>
                  <Download size={15} /> Download Brochure
                </button>
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-sm text-sm font-medium transition-all hover:-translate-y-0.5"
                  style={{ border: "1.5px solid #C9A84C", color: "#C9A84C" }}>
                  Enquire Now <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities — alt bg */}
      <section className="section-pad" style={{ background: "#F9F7F3" }}>
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.25em] mb-3" style={{ color: "#C9A84C" }}>Facilities</p>
            <h2 className="text-[40px] font-light" style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E" }}>
              World-Class <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Amenities</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {project.amenities.map((amenity, i) => (
              <motion.div key={amenity} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                className="flex items-center gap-2.5 p-3.5 rounded-sm bg-white"
                style={{ border: "1px solid #EDE8DF", boxShadow: "0 1px 6px rgba(26,26,46,0.04)" }}>
                <CheckCircle size={14} className="shrink-0" style={{ color: "#C9A84C" }} />
                <span className="text-sm" style={{ color: "#5A6478" }}>{amenity}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Map */}
      <section className="section-pad" style={{ background: "#FFFFFF" }}>
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.25em] mb-3" style={{ color: "#C9A84C" }}>Location</p>
            <h2 className="text-[40px] font-light" style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E" }}>
              Perfectly <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Located</span>
            </h2>
          </div>
          <div className="rounded-sm overflow-hidden" style={{ border: "1px solid #EDE8DF", boxShadow: "0 4px 20px rgba(26,26,46,0.07)" }}>
            <iframe src={project.mapSrc} width="100%" height="400" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title={`${project.name} Map`} />
          </div>
        </div>
      </section>

      {/* Overseas — Split Luxury dark */}
      <section className="section-pad relative overflow-hidden"
        style={{ background: "linear-gradient(180deg, #0D1E38 0%, #0B1628 100%)" }}>
        {/* Gold top border */}
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, #C9A84C 30%, #C9A84C 70%, transparent)" }} />
        {/* Gold radial glow */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.09) 0%, transparent 60%)" }} />
        {/* Corner brackets */}
        <div className="absolute top-8 right-8 w-12 h-12 pointer-events-none"
          style={{ borderTop: "1px solid rgba(201,168,76,0.3)", borderRight: "1px solid rgba(201,168,76,0.3)" }} />
        <div className="absolute bottom-8 left-8 w-12 h-12 pointer-events-none"
          style={{ borderBottom: "1px solid rgba(201,168,76,0.3)", borderLeft: "1px solid rgba(201,168,76,0.3)" }} />
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.25em] mb-4" style={{ color: "#C9A84C" }}>Overseas Buyers</p>
              <h2 className="text-[40px] font-light mb-6" style={{ fontFamily: "Cormorant Garamond, serif", color: "#FFFFFF" }}>
                Invest from <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Anywhere</span>
              </h2>
              <p className="leading-relaxed mb-6" style={{ color: "#8B9BB4" }}>
                We've helped hundreds of overseas Pakistanis in UAE, UK, USA, Saudi Arabia, and Canada invest securely. All documentation handled remotely.
              </p>
              <div className="space-y-3 mb-8">
                {["Complete documentation handled remotely", "Prices in USD, AED, GBP on request", "NRB investment guide provided", "Video call with sales team available", "Power of Attorney service available"].map((pt) => (
                  <div key={pt} className="flex items-center gap-2.5 text-sm" style={{ color: "#8B9BB4" }}>
                    <CheckCircle size={14} style={{ color: "#C9A84C" }} className="shrink-0" />{pt}
                  </div>
                ))}
              </div>
              <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923001234567"}?text=Hi, I'm an overseas buyer interested in ${project.name}`} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-sm text-sm font-medium transition-all hover:-translate-y-1"
                style={{ background: "#25D366", color: "white" }}>
                <MessageCircle size={16} /> Book a Video Call
              </a>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "USD", value: `$${Math.round(project.plotSizes[0].pricePKR / 280).toLocaleString()}` },
                { label: "AED", value: `AED ${Math.round(project.plotSizes[0].pricePKR / 77).toLocaleString()}` },
                { label: "GBP", value: `£${Math.round(project.plotSizes[0].pricePKR / 350).toLocaleString()}` },
              ].map((item) => (
                <div key={item.label} className="p-5 rounded-sm text-center" style={{ background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)" }}>
                  <div className="text-xs mb-2" style={{ color: "#8B9BB4" }}>{item.label}</div>
                  <div className="text-xl font-light" style={{ fontFamily: "Cormorant Garamond, serif", color: "#C9A84C" }}>{item.value}</div>
                  <div className="text-xs mt-1" style={{ color: "#8B9BB4" }}>{project.plotSizes[0].size}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Form — light */}
      <section className="section-pad" style={{ background: "#F9F7F3" }}>
        <div className="container-custom max-w-2xl">
          <div className="text-center mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.25em] mb-3" style={{ color: "#C9A84C" }}>Contact</p>
            <h2 className="text-[40px] font-light" style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E" }}>
              Send an <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Enquiry</span>
            </h2>
          </div>
          <div className="bg-white p-8 rounded-sm" style={{ border: "1px solid #EDE8DF", boxShadow: "0 4px 24px rgba(26,26,46,0.06)" }}>
            <EnquiryForm defaultProject={project.name as "Merry Land" | "Subhan Smart City"} />
          </div>
        </div>
      </section>
    </>
  );
}
