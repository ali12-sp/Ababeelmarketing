"use client";
import { motion } from "framer-motion";
import { ShieldCheck, CreditCard, Plane, Headphones } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "LDA Approved",
    desc: "Fully legal and government verified. All projects carry official LDA approval — your investment is 100% protected.",
    number: "01",
  },
  {
    icon: CreditCard,
    title: "Easy Installments",
    desc: "Flexible 3 to 5-year payment plans designed for every budget. Own premium land without straining your finances.",
    number: "02",
  },
  {
    icon: Plane,
    title: "Overseas Friendly",
    desc: "Invest seamlessly from anywhere in the world. We handle all documentation remotely for Pakistani diaspora buyers.",
    number: "03",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Our dedicated team is always here — via WhatsApp, call, or in-person at our office in Lahore.",
    number: "04",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="section-pad" style={{ background: "#FFFFFF" }}>
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <p className="text-xs font-medium uppercase tracking-[0.25em] mb-4" style={{ color: "#C9A84C" }}>
              — Why Choose Ababeel —
            </p>
            <h2
              className="text-[40px] sm:text-[54px] font-light leading-tight"
              style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E", letterSpacing: "-0.02em" }}
            >
              Built on{" "}
              <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Trust</span>
              {" "}& Transparency
            </h2>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <p className="text-base leading-relaxed" style={{ color: "#5A6478" }}>
              In a market full of promises, Ababeel delivers results. Ten years of completed projects, 500+ satisfied clients, and two landmark developments — every step backed by legal clarity and genuine care for each investor.
            </p>
            <div className="mt-6 h-px" style={{ background: "linear-gradient(90deg, #C9A84C, transparent)" }} />
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group p-7 rounded-sm transition-all duration-300 relative overflow-hidden"
                style={{
                  background: "#F9F7F3",
                  border: "1px solid #EDE8DF",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.background = "#FFFFFF";
                  el.style.boxShadow = "0 8px 32px rgba(201,168,76,0.14)";
                  el.style.borderColor = "rgba(201,168,76,0.4)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.background = "#F9F7F3";
                  el.style.boxShadow = "none";
                  el.style.borderColor = "#EDE8DF";
                }}
              >
                {/* Number watermark */}
                <div
                  className="absolute top-3 right-4 text-[52px] font-light leading-none select-none pointer-events-none"
                  style={{ fontFamily: "Cormorant Garamond, serif", color: "rgba(201,168,76,0.1)" }}
                >
                  {feature.number}
                </div>

                {/* Gold bottom border on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" style={{ background: "#C9A84C" }} />

                <div
                  className="w-12 h-12 rounded-sm flex items-center justify-center mb-5 transition-colors duration-300"
                  style={{ background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)" }}
                >
                  <Icon size={22} style={{ color: "#C9A84C" }} />
                </div>
                <h3
                  className="text-xl font-light mb-3"
                  style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E", fontSize: 22 }}
                >
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#5A6478" }}>{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
