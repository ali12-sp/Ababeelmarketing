"use client";
import { motion } from "framer-motion";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const stats = [
  { value: 2,    suffix: "",   label: "Active Projects" },
  { value: 1070, suffix: "+",  label: "Total Plots" },
  { value: 500,  suffix: "+",  label: "Happy Clients" },
  { value: 10,   suffix: "+",  label: "Years Experience" },
];

export default function StatsBar() {
  return (
    <section style={{ background: "#FFFFFF", borderTop: "1px solid #EDE8DF", borderBottom: "1px solid #EDE8DF" }}>
      <div className="container-custom py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center relative"
            >
              {i > 0 && (
                <div
                  className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-12"
                  style={{ background: "#EDE8DF" }}
                />
              )}
              <div
                className="text-[52px] sm:text-[60px] font-light leading-none mb-1"
                style={{ fontFamily: "Cormorant Garamond, serif", color: "#C9A84C" }}
              >
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm font-medium uppercase tracking-[0.15em]" style={{ color: "#5A6478" }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
