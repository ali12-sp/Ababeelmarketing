"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import GoldDivider from "@/components/ui/GoldDivider";
import PageHero from "@/components/layout/PageHero";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { Eye, Target } from "lucide-react";

const focusPoints = [
  {
    title: "Verified Project Access",
    desc: "Connecting clients with Govt-approved real estate and housing opportunities in Mardan.",
  },
  {
    title: "Focused Markets",
    desc: "A focused portfolio in Mardan, shaped around practical buyer and investor demand.",
  },
  {
    title: "Plot-Based Projects",
    desc: "Residential and commercial plot opportunities with guided project access.",
  },
  {
    title: "Guided Decisions",
    desc: "Transparent communication and documentation support from first enquiry to final decision.",
  },
];

const team = [
  {
    name: "Mr Haroon Afridi",
    title: "Chairman",
    image: "/images/about/haroon-afridi-chairman.png",
  },
  {
    name: "Dr Abdul Ahad",
    title: "Chief Executive Officer",
    image: "/images/about/dr-abdul-ahad-ceo.png",
  },
];

const stats = [
  { value: 2,    suffix: "",  label: "Active Projects" },
  { value: 496,  suffix: "+", label: "Plots Available" },
  { value: 500,  suffix: "+", label: "Happy Clients" },
  { value: 10,   suffix: "+", label: "Years of Trust" },
];

export default function AboutClient() {
  return (
    <>
      <PageHero
        label="About Ababeel"
        title={<>Building Trust Through <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Verified Opportunities</span></>}
        subtitle="Ababeel Marketing & Developers connects buyers, sellers, and investors with Govt-approved real estate and housing projects in Mardan."
      />

      <GoldDivider />

      {/* Story */}
      <section className="section-pad" style={{ background: "#FFFFFF" }}>
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-stretch">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] mb-4" style={{ color: "#C9A84C" }}>Company Profile</p>
              <h2 className="text-[40px] font-light mb-6" style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E", letterSpacing: "-0.02em" }}>
                Trusted Access to Verified Opportunities
              </h2>
              <p className="leading-relaxed mb-4 text-[15px]" style={{ color: "#5A6478" }}>
                Ababeel Marketing & Developers is built around one clear promise: helping buyers, sellers, and investors explore verified opportunities with confidence, clarity, and proper guidance.
              </p>
              <p className="leading-relaxed mb-10 text-[15px]" style={{ color: "#5A6478" }}>
                Our active portfolio is focused in Mardan, bringing together Merry Land and Subhan Smart City through
                clear plot-based investment models.
              </p>

              {/* Focus Points */}
              <div className="relative">
                <div className="absolute left-5 top-0 bottom-0 w-px" style={{ background: "linear-gradient(180deg, #C9A84C, rgba(201,168,76,0.1))" }} />
                <div className="space-y-8">
                  {focusPoints.map((item, i) => (
                    <motion.div key={item.title} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                      className="flex gap-6 items-start">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0 relative z-10"
                        style={{ background: "#C9A84C", color: "#0B1628" }}>
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <div className="pt-2">
                        <div className="font-medium text-sm mb-0.5" style={{ color: "#1A1A2E" }}>{item.title}</div>
                        <div className="text-sm" style={{ color: "#5A6478" }}>{item.desc}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="flex flex-col">
              <div className="relative h-full min-h-[400px] rounded-sm overflow-hidden" style={{ boxShadow: "0 20px 60px rgba(26,26,46,0.14)" }}>
                <Image
                  src="/images/about/ababeel-office-logo.jpeg"
                  alt="Ababeel office logo wall"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Gold corner accent */}
                <div className="absolute top-5 left-5 w-14 h-14" style={{ borderTop: "2px solid #C9A84C", borderLeft: "2px solid #C9A84C", opacity: 0.8 }} />
                <div className="absolute bottom-5 right-5 w-14 h-14" style={{ borderBottom: "2px solid #C9A84C", borderRight: "2px solid #C9A84C", opacity: 0.8 }} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* Leadership & Purpose — alternating rows */}
      <section className="relative overflow-hidden py-24 sm:py-28" style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #FAFAF8 100%)" }}>
        {/* gold top line */}
        <div className="absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.55) 30%, rgba(201,168,76,0.55) 70%, transparent)" }} />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.06) 0%, transparent 60%)" }} />

        <div className="container-custom relative z-10">
          {/* Section heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="mb-16 text-center"
          >
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#C9A84C]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: "#C9A84C" }}>People & Purpose</p>
              <span className="h-px w-10 bg-[#C9A84C]" />
            </div>
            <h2 className="text-[42px] font-light leading-tight sm:text-[54px]" style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E" }}>
              Leadership &{" "}
              <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Direction</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-8" style={{ color: "#5A6478" }}>
              Guided by trust, transparency, and long-term value — meet the people shaping Ababeel&apos;s future.
            </p>
          </motion.div>

          {/* Row 1 — Chairman (left) + Mission card (right) */}
          <div className="mb-6 grid gap-6 lg:grid-cols-2">
            {/* Chairman photo card */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              className="group relative flex min-h-[480px] flex-col overflow-hidden rounded-xl border border-[#C9A84C]/25 shadow-[0_22px_56px_rgba(11,22,40,0.12)] transition duration-300 hover:-translate-y-1.5 hover:border-[#C9A84C]/50 hover:shadow-[0_30px_72px_rgba(11,22,40,0.18)]"
              style={{ background: "#0B1628" }}
            >
              {/* Portrait */}
              <div className="relative flex-1 overflow-hidden bg-[#0B1628]">
                <Image
                  src="/images/about/haroon-afridi-chairman.png"
                  alt="Mr Haroon Afridi — Chairman"
                  fill
                  className="object-contain object-center transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(11,22,40,0.02) 60%, rgba(11,22,40,0.85) 100%)" }} />
              </div>
              {/* Name tag */}
              <div className="relative z-10 flex items-end justify-between gap-4 px-7 py-6">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.22em] mb-1" style={{ color: "#C9A84C" }}>Chairman</div>
                  <h3 className="text-[28px] font-light leading-none text-white" style={{ fontFamily: "Cormorant Garamond, serif" }}>
                    Mr Haroon Afridi
                  </h3>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C9A84C]/40 bg-[#C9A84C]/15 text-[13px] font-bold text-[#F2D98A]" style={{ fontFamily: "Cormorant Garamond, serif" }}>
                  01
                </div>
              </div>
              {/* Gold bottom hover bar */}
              <div className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-[#C9A84C] transition duration-300 group-hover:scale-x-100" />
              {/* corner accents */}
              <div className="absolute left-5 top-5 h-10 w-10 border-l border-t border-[#C9A84C]/40" />
              <div className="absolute right-5 top-5 h-10 w-10 border-r border-t border-[#C9A84C]/20" />
            </motion.div>

            {/* Mission card */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="group relative flex min-h-[480px] flex-col overflow-hidden rounded-xl border border-[#F2D98A]/22 shadow-[0_22px_56px_rgba(7,20,38,0.28)] transition duration-300 hover:-translate-y-1.5 hover:border-[#F2D98A]/48 hover:shadow-[0_30px_72px_rgba(201,168,76,0.15)]"
              style={{ background: "linear-gradient(145deg, #0B1628 0%, #132040 55%, #1E3A5F 100%)" }}
            >
              {/* Glow orb */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full blur-3xl" style={{ background: "radial-gradient(ellipse, rgba(242,217,138,0.20) 0%, transparent 70%)" }} />
              <div className="pointer-events-none absolute -bottom-12 -left-12 h-48 w-48 rounded-full blur-3xl" style={{ background: "radial-gradient(ellipse, rgba(201,168,76,0.14) 0%, transparent 70%)" }} />
              {/* Diagonal grid */}
              <div className="absolute inset-0 opacity-[0.07] [background-image:repeating-linear-gradient(135deg,transparent_0,transparent_34px,rgba(255,255,255,0.55)_35px,transparent_36px)]" />
              {/* Top gold bar */}
              <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#F2D98A,rgba(242,217,138,0.15))]" />
              {/* Bottom hover bar */}
              <div className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-[#C9A84C] transition duration-300 group-hover:scale-x-100" />

              {/* Ghost number + blueprint pattern */}
              <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 opacity-[0.07] [background-image:linear-gradient(rgba(242,217,138,0.55)_1px,transparent_1px),linear-gradient(90deg,rgba(242,217,138,0.55)_1px,transparent_1px)] [background-size:22px_22px]" />
              <div className="absolute right-7 top-7 select-none text-[110px] font-light leading-none text-[#F2D98A]/[0.07]" style={{ fontFamily: "Cormorant Garamond, serif" }}>01</div>

              {/* Decorative dot grid — bottom-left corner */}
              <div className="pointer-events-none absolute bottom-0 left-0 h-40 w-40 opacity-[0.12]" style={{ backgroundImage: "radial-gradient(circle, #C9A84C 1px, transparent 1px)", backgroundSize: "14px 14px" }} />
              {/* Concentric ring watermark */}
              <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full border border-[#C9A84C]/12" />
              <div className="pointer-events-none absolute -bottom-8 -right-8 h-44 w-44 rounded-full border border-[#C9A84C]/10" />

              <div className="relative z-10 flex flex-1 flex-col p-10 sm:p-12">
                {/* Icon + label row */}
                <div className="mb-8 flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#F2D98A]/30 bg-[#F2D98A]/12 text-[#F2D98A] transition duration-300 group-hover:bg-[#F2D98A] group-hover:text-[#0B1628]">
                    <Target size={24} />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#C9A84C]">Our Mission</div>
                    <div className="mt-0.5 text-[11px] text-[#DDE8F7]/50 tracking-wide">Purpose · Direction · Trust</div>
                  </div>
                </div>

                <h3 className="mb-5 text-[42px] font-light leading-none text-white sm:text-[50px]" style={{ fontFamily: "Cormorant Garamond, serif" }}>
                  Mission
                </h3>
                <div className="mb-6 h-px w-16 bg-[#C9A84C]/60" />

                {/* Decorative quote mark */}
                <div className="relative mb-2">
                  <span className="pointer-events-none absolute -top-3 -left-2 select-none text-[72px] leading-none text-[#F2D98A]/15" style={{ fontFamily: "Georgia, serif" }}>&ldquo;</span>
                  <p className="relative z-10 pl-6 text-[15px] leading-8 text-[#DDE8F7]/85">
                    Every plot we sell is government-verified before it ever reaches you. We connect Mardan&apos;s buyers,
                    sellers, and investors directly to approved real estate - no middlemen, no guesswork, no fake files.
                  </p>
                </div>

                {/* Value pills */}
                <div className="mt-auto pt-8 flex flex-wrap gap-2">
                  {["Transparency", "Verified Access", "Guided Process"].map((tag) => (
                    <span key={tag} className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F2D98A]">
                      <span className="h-1 w-1 rounded-full bg-[#C9A84C]" />
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-7 border-t border-[#C9A84C]/35 pt-5">
                  <p className="text-[23px] italic leading-snug text-white" style={{ fontFamily: "Cormorant Garamond, serif" }}>
                    Verified land is the only foundation worth building on.
                  </p>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2D98A]/75">
                    &mdash; Mr. Haroon Afridi, Chairman
                  </p>
                  <a
                    href="/projects"
                    className="mt-5 inline-flex h-10 items-center justify-center rounded-md border border-[#F2D98A]/30 bg-white/8 px-4 text-xs font-bold uppercase tracking-[0.14em] text-[#F2D98A] transition hover:-translate-y-0.5 hover:border-[#F2D98A]/60 hover:bg-[#F2D98A]/12"
                  >
                    View Active Projects &rarr;
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Row 2 — Vision card (left) + CEO photo card (right) */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Vision card */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              className="group relative flex min-h-[480px] flex-col overflow-hidden rounded-xl border border-[#F2D98A]/22 shadow-[0_22px_56px_rgba(7,20,38,0.28)] transition duration-300 hover:-translate-y-1.5 hover:border-[#F2D98A]/48 hover:shadow-[0_30px_72px_rgba(201,168,76,0.15)]"
              style={{ background: "linear-gradient(145deg, #132040 0%, #1E3A5F 55%, #0B1628 100%)" }}
            >
              {/* Glow orbs */}
              <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full blur-3xl" style={{ background: "radial-gradient(ellipse, rgba(242,217,138,0.20) 0%, transparent 70%)" }} />
              <div className="pointer-events-none absolute -bottom-12 -right-12 h-48 w-48 rounded-full blur-3xl" style={{ background: "radial-gradient(ellipse, rgba(201,168,76,0.14) 0%, transparent 70%)" }} />
              <div className="absolute inset-0 opacity-[0.07] [background-image:repeating-linear-gradient(135deg,transparent_0,transparent_34px,rgba(255,255,255,0.55)_35px,transparent_36px)]" />
              <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,rgba(242,217,138,0.15),#F2D98A)]" />
              <div className="absolute inset-x-0 bottom-0 h-0.5 origin-right scale-x-0 bg-[#C9A84C] transition duration-300 group-hover:scale-x-100" />

              {/* Ghost number + blueprint pattern */}
              <div className="pointer-events-none absolute left-0 top-0 h-56 w-56 opacity-[0.07] [background-image:linear-gradient(rgba(242,217,138,0.55)_1px,transparent_1px),linear-gradient(90deg,rgba(242,217,138,0.55)_1px,transparent_1px)] [background-size:22px_22px]" />
              <div className="absolute left-7 top-7 select-none text-[110px] font-light leading-none text-[#F2D98A]/[0.07]" style={{ fontFamily: "Cormorant Garamond, serif" }}>02</div>

              {/* Decorative dot grid — top-right corner */}
              <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 opacity-[0.12]" style={{ backgroundImage: "radial-gradient(circle, #C9A84C 1px, transparent 1px)", backgroundSize: "14px 14px" }} />
              {/* Concentric ring watermark */}
              <div className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full border border-[#C9A84C]/12" />
              <div className="pointer-events-none absolute -top-8 -left-8 h-44 w-44 rounded-full border border-[#C9A84C]/10" />

              <div className="relative z-10 flex flex-1 flex-col p-10 sm:p-12">
                {/* Icon + label row */}
                <div className="mb-8 flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#F2D98A]/30 bg-[#F2D98A]/12 text-[#F2D98A] transition duration-300 group-hover:bg-[#F2D98A] group-hover:text-[#0B1628]">
                    <Eye size={24} />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#C9A84C]">Our Vision</div>
                    <div className="mt-0.5 text-[11px] text-[#DDE8F7]/50 tracking-wide">Growth · Value · Legacy</div>
                  </div>
                </div>

                <h3 className="mb-5 text-[42px] font-light leading-none text-white sm:text-[50px]" style={{ fontFamily: "Cormorant Garamond, serif" }}>
                  Vision
                </h3>
                <div className="mb-6 h-px w-16 bg-[#C9A84C]/60" />

                {/* Decorative quote mark */}
                <div className="relative mb-2">
                  <span className="pointer-events-none absolute -top-3 -left-2 select-none text-[72px] leading-none text-[#F2D98A]/15" style={{ fontFamily: "Georgia, serif" }}>&ldquo;</span>
                  <p className="relative z-10 pl-6 text-[15px] leading-8 text-[#DDE8F7]/85">
                    We&apos;re building the real estate brand Pakistan trusts by default - not the biggest, the most
                    verified. Every project we add should make the next buyer&apos;s decision easier than the last.
                  </p>
                </div>

                {/* Value pills */}
                <div className="mt-auto pt-8 flex flex-wrap gap-2">
                  {["Long-Term Value", "Client Growth", "National Trust"].map((tag) => (
                    <span key={tag} className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A84C]/30 bg-[#C9A84C]/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F2D98A]">
                      <span className="h-1 w-1 rounded-full bg-[#C9A84C]" />
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-7 border-t border-[#C9A84C]/35 pt-5">
                  <p className="text-[23px] italic leading-snug text-white" style={{ fontFamily: "Cormorant Garamond, serif" }}>
                    Trust grows when every next decision becomes clearer.
                  </p>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2D98A]/75">
                    &mdash; Dr. Abdul Ahad, CEO
                  </p>
                  <a
                    href="/projects"
                    className="mt-5 inline-flex h-10 items-center justify-center rounded-md border border-[#F2D98A]/30 bg-white/8 px-4 text-xs font-bold uppercase tracking-[0.14em] text-[#F2D98A] transition hover:-translate-y-0.5 hover:border-[#F2D98A]/60 hover:bg-[#F2D98A]/12"
                  >
                    View Active Projects &rarr;
                  </a>
                </div>
              </div>
            </motion.div>

            {/* CEO photo card */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="group relative flex min-h-[480px] flex-col overflow-hidden rounded-xl border border-[#C9A84C]/25 shadow-[0_22px_56px_rgba(11,22,40,0.12)] transition duration-300 hover:-translate-y-1.5 hover:border-[#C9A84C]/50 hover:shadow-[0_30px_72px_rgba(11,22,40,0.18)]"
              style={{ background: "#0B1628" }}
            >
              <div className="relative flex-1 overflow-hidden bg-[#0B1628]">
                <Image
                  src="/images/about/dr-abdul-ahad-ceo.png"
                  alt="Dr Abdul Ahad — Chief Executive Officer"
                  fill
                  className="object-contain object-center transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(11,22,40,0.02) 60%, rgba(11,22,40,0.85) 100%)" }} />
              </div>
              <div className="relative z-10 flex items-end justify-between gap-4 px-7 py-6">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.22em] mb-1" style={{ color: "#C9A84C" }}>Chief Executive Officer</div>
                  <h3 className="text-[28px] font-light leading-none text-white" style={{ fontFamily: "Cormorant Garamond, serif" }}>
                    Dr Abdul Ahad
                  </h3>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C9A84C]/40 bg-[#C9A84C]/15 text-[13px] font-bold text-[#F2D98A]" style={{ fontFamily: "Cormorant Garamond, serif" }}>
                  02
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-0 h-0.5 origin-right scale-x-0 bg-[#C9A84C] transition duration-300 group-hover:scale-x-100" />
              <div className="absolute left-5 bottom-24 h-10 w-10 border-l border-b border-[#C9A84C]/40" />
              <div className="absolute right-5 top-5 h-10 w-10 border-r border-t border-[#C9A84C]/30" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats — Split Luxury light */}
      <section className="section-pad relative overflow-hidden"
        style={{ background: "linear-gradient(180deg, #FFFDF8 0%, #FAF8F5 100%)" }}>
        {/* Gold top border */}
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.4) 30%, rgba(201,168,76,0.4) 70%, transparent)" }} />
        {/* Gold radial glow */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.08) 0%, transparent 65%)" }} />
        {/* Corner brackets */}
        <div className="absolute top-8 left-8 w-12 h-12 pointer-events-none"
          style={{ borderTop: "1px solid rgba(201,168,76,0.2)", borderLeft: "1px solid rgba(201,168,76,0.2)" }} />
        <div className="absolute bottom-8 right-8 w-12 h-12 pointer-events-none"
          style={{ borderBottom: "1px solid rgba(201,168,76,0.2)", borderRight: "1px solid rgba(201,168,76,0.2)" }} />
        <div className="container-custom relative z-10">
          <div className="text-center mb-14">
            <p className="text-[10px] font-medium uppercase tracking-[0.3em] mb-4" style={{ color: "#C9A84C" }}>Numbers</p>
            <h2 className="text-[44px] font-light" style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E", letterSpacing: "-0.02em" }}>
              Numbers That <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Speak</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="text-center relative bg-transparent">
                {i > 0 && <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-14" style={{ background: "rgba(201,168,76,0.25)" }} />}
                <div className="text-[56px] font-light leading-none mb-2" style={{ fontFamily: "Cormorant Garamond, serif", color: "#C9A84C" }}>
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs uppercase tracking-[0.18em]" style={{ color: "#5A6478" }}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
