"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import GoldDivider from "@/components/ui/GoldDivider";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import PageHero from "@/components/layout/PageHero";
import { Target, Eye } from "lucide-react";

const timeline = [
  { year: "2015", event: "Ababeel Marketing & Developers Founded", desc: "Established with a vision to transform Pakistan's real estate landscape." },
  { year: "2018", event: "First Residential Project", desc: "Successfully delivered our first housing scheme, building trust with 100+ families." },
  { year: "2022", event: "Merry Land Launch", desc: "Launched our flagship project in Lahore — 450 premium LDA-approved plots." },
  { year: "2024", event: "Subhan Smart City", desc: "Expanded to Gujranwala with our most ambitious smart city development." },
];

const team = [
  { name: "Ch. Abdul Hameed", title: "Chairman", initials: "CA" },
  { name: "Muhammad Asif", title: "Chief Executive Officer", initials: "MA" },
  { name: "Bilal Ahmed", title: "Sales Director", initials: "BA" },
  { name: "Sara Khan", title: "Marketing Manager", initials: "SK" },
];

const stats = [
  { value: 2,    suffix: "",  label: "Active Projects" },
  { value: 1070, suffix: "+", label: "Total Plots" },
  { value: 500,  suffix: "+", label: "Happy Clients" },
  { value: 10,   suffix: "+", label: "Years Experience" },
];

export default function AboutClient() {
  return (
    <>
      <PageHero
        label="Our Story"
        title={<>Building Pakistan's Future,<br /><span style={{ color: "#C9A84C", fontStyle: "italic" }}>One Plot at a Time</span></>}
        subtitle="A decade of trust, excellence, and commitment to Pakistan's real estate industry."
        image="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=80"
        size="tall"
      />

      <GoldDivider />

      {/* Story */}
      <section className="section-pad" style={{ background: "#FFFFFF" }}>
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] mb-4" style={{ color: "#C9A84C" }}>Est. 2015</p>
              <h2 className="text-[40px] font-light mb-6" style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E", letterSpacing: "-0.02em" }}>
                A Legacy of Trust & Excellence
              </h2>
              <p className="leading-relaxed mb-4 text-[15px]" style={{ color: "#5A6478" }}>
                Founded in 2015, Ababeel began with a simple conviction: every Pakistani family deserves access to premium, legally secure real estate at prices that make ownership possible.
              </p>
              <p className="leading-relaxed mb-10 text-[15px]" style={{ color: "#5A6478" }}>
                Over the past decade, we've grown from a small marketing firm into one of Punjab's most respected developers, with two flagship projects and 500+ satisfied clients across Pakistan and the diaspora.
              </p>

              {/* Timeline */}
              <div className="relative">
                <div className="absolute left-5 top-0 bottom-0 w-px" style={{ background: "linear-gradient(180deg, #C9A84C, rgba(201,168,76,0.1))" }} />
                <div className="space-y-8">
                  {timeline.map((item, i) => (
                    <motion.div key={item.year} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                      className="flex gap-6 items-start">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0 relative z-10"
                        style={{ background: "#C9A84C", color: "#0B1628" }}>
                        {item.year.slice(2)}
                      </div>
                      <div className="pt-2">
                        <div className="font-medium text-sm mb-0.5" style={{ color: "#1A1A2E" }}>{item.event}</div>
                        <div className="text-sm" style={{ color: "#5A6478" }}>{item.desc}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <div className="sticky top-32">
                <div className="relative rounded-sm overflow-hidden aspect-[4/5]" style={{ boxShadow: "0 20px 60px rgba(26,26,46,0.14)" }}>
                  <Image src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80" alt="Ababeel" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                  {/* Gold corner accent */}
                  <div className="absolute top-5 left-5 w-14 h-14" style={{ borderTop: "2px solid #C9A84C", borderLeft: "2px solid #C9A84C", opacity: 0.8 }} />
                  <div className="absolute bottom-5 right-5 w-14 h-14" style={{ borderBottom: "2px solid #C9A84C", borderRight: "2px solid #C9A84C", opacity: 0.8 }} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission/Vision */}
      <section className="section-pad" style={{ background: "#F9F7F3" }}>
        <div className="container-custom">
          <div className="text-center mb-14">
            <p className="text-[10px] font-medium uppercase tracking-[0.3em] mb-4" style={{ color: "#C9A84C" }}>Purpose</p>
            <h2 className="text-[44px] font-light" style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E", letterSpacing: "-0.02em" }}>
              Mission & <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Vision</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Target, label: "Our Mission", text: "To provide premium, LDA-approved real estate to every Pakistani family — from Lahore to London — with transparency, legal protection, and genuine care for each client's financial future." },
              { icon: Eye, label: "Our Vision", text: "To be Pakistan's most trusted real estate developer by 2030 — creating iconic communities that stand as testaments to quality, integrity, and the ambition of a rising Pakistan." },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.label} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                  className="p-8 bg-white rounded-sm relative overflow-hidden"
                  style={{ border: "1px solid #EDE8DF", boxShadow: "0 4px 20px rgba(26,26,46,0.05)" }}>
                  <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: "linear-gradient(90deg, #C9A84C, rgba(201,168,76,0.2))" }} />
                  <div className="w-12 h-12 rounded-sm flex items-center justify-center mb-5" style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)" }}>
                    <Icon size={20} style={{ color: "#C9A84C" }} />
                  </div>
                  <div className="text-[10px] font-medium uppercase tracking-[0.25em] mb-3" style={{ color: "#C9A84C" }}>{item.label}</div>
                  <p className="leading-relaxed text-[15px]" style={{ color: "#5A6478" }}>{item.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-pad" style={{ background: "#FFFFFF" }}>
        <div className="container-custom">
          <div className="text-center mb-14">
            <p className="text-[10px] font-medium uppercase tracking-[0.3em] mb-4" style={{ color: "#C9A84C" }}>People</p>
            <h2 className="text-[44px] font-light" style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E", letterSpacing: "-0.02em" }}>
              Our <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Team</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div key={member.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="text-center p-7 rounded-sm bg-white relative overflow-hidden group"
                style={{ border: "1px solid #EDE8DF", boxShadow: "0 2px 12px rgba(26,26,46,0.04)" }}>
                <div className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300" style={{ background: "#C9A84C" }} />
                <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-light"
                  style={{ background: "linear-gradient(135deg, rgba(201,168,76,0.15), rgba(201,168,76,0.04))", border: "2px solid rgba(201,168,76,0.3)", color: "#C9A84C", fontFamily: "Cormorant Garamond, serif" }}>
                  {member.initials}
                </div>
                <div className="font-medium text-sm mb-0.5" style={{ color: "#1A1A2E" }}>{member.name}</div>
                <div className="text-xs" style={{ color: "#8B96A8" }}>{member.title}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats — Split Luxury dark */}
      <section className="section-pad relative overflow-hidden"
        style={{ background: "linear-gradient(180deg, #0D1E38 0%, #0B1628 100%)" }}>
        {/* Gold top border */}
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, #C9A84C 30%, #C9A84C 70%, transparent)" }} />
        {/* Gold radial glow */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.10) 0%, transparent 65%)" }} />
        {/* Corner brackets */}
        <div className="absolute top-8 left-8 w-12 h-12 pointer-events-none"
          style={{ borderTop: "1px solid rgba(201,168,76,0.3)", borderLeft: "1px solid rgba(201,168,76,0.3)" }} />
        <div className="absolute bottom-8 right-8 w-12 h-12 pointer-events-none"
          style={{ borderBottom: "1px solid rgba(201,168,76,0.3)", borderRight: "1px solid rgba(201,168,76,0.3)" }} />
        <div className="container-custom relative z-10">
          <div className="text-center mb-14">
            <p className="text-[10px] font-medium uppercase tracking-[0.3em] mb-4" style={{ color: "#C9A84C" }}>Numbers</p>
            <h2 className="text-[44px] font-light" style={{ fontFamily: "Cormorant Garamond, serif", color: "#FFFFFF", letterSpacing: "-0.02em" }}>
              Numbers That <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Speak</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="text-center relative">
                {i > 0 && <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-14" style={{ background: "rgba(201,168,76,0.2)" }} />}
                <div className="text-[56px] font-light leading-none mb-2" style={{ fontFamily: "Cormorant Garamond, serif", color: "#C9A84C" }}>
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs uppercase tracking-[0.18em]" style={{ color: "#8B9BB4" }}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
