"use client";
import { motion } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const stats = [
  { value: 2,    suffix: "",   label: "Active Projects" },
  { value: 500,  suffix: "+",  label: "Happy Clients" },
  { value: 10,   suffix: "+",  label: "Years of Trust" },
];

export default function StatsBar() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #FFFDF8 0%, #F8F2E7 52%, #FFFDF8 100%)",
        borderTop: "1px solid rgba(201,168,76,0.22)",
        borderBottom: "1px solid rgba(201,168,76,0.16)",
      }}
    >
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_0%,rgba(201,168,76,0.12),transparent_58%)]" />
      <div className="container-custom relative z-10 py-10 sm:py-11">
        <div className="grid gap-6 sm:grid-cols-3">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative text-center"
            >
              {i > 0 && (
                <motion.div
                  initial={{ scaleY: 0, opacity: 0 }}
                  whileInView={{ scaleY: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, delay: 0.18 + i * 0.08 }}
                  className="absolute left-0 top-1/2 hidden h-10 w-px -translate-y-1/2 origin-center sm:block"
                  style={{ background: "linear-gradient(180deg, transparent, rgba(201,168,76,0.42), transparent)" }}
                />
              )}
              <div
                className="mb-2 text-[48px] font-light leading-none sm:text-[56px]"
                style={{ fontFamily: "Cormorant Garamond, serif", color: "#C9A84C" }}
              >
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: "#4F5B70" }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
