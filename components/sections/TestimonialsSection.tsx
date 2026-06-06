"use client";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/data/testimonials";

export default function TestimonialsSection() {
  return (
    <section className="section-pad" style={{ background: "#F9F7F3" }}>
      <div className="container-custom">
        <div className="text-center mb-16">
          <p className="text-xs font-medium uppercase tracking-[0.25em] mb-4" style={{ color: "#C9A84C" }}>
            — Client Stories —
          </p>
          <h2
            className="text-[40px] sm:text-[54px] font-light"
            style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E", letterSpacing: "-0.02em" }}
          >
            What Our Clients{" "}
            <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Say</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -5 }}
              className="bg-white p-7 rounded-sm relative"
              style={{ border: "1px solid #EDE8DF", boxShadow: "0 4px 20px rgba(26,26,46,0.05)" }}
            >
              {/* Large quote mark */}
              <div className="absolute top-5 right-6">
                <Quote size={32} style={{ color: "rgba(201,168,76,0.15)" }} fill="rgba(201,168,76,0.15)" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} size={14} fill="#C9A84C" className="text-[#C9A84C]" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-[15px] leading-relaxed mb-6 italic" style={{ color: "#5A6478" }}>
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Gold divider */}
              <div className="h-px mb-5" style={{ background: "#EDE8DF" }} />

              {/* Client */}
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center font-semibold text-sm shrink-0"
                  style={{
                    background: "linear-gradient(135deg, rgba(201,168,76,0.18), rgba(201,168,76,0.06))",
                    border: "1.5px solid rgba(201,168,76,0.3)",
                    color: "#C9A84C",
                    fontFamily: "Cormorant Garamond, serif",
                    fontSize: 16,
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="font-medium text-sm" style={{ color: "#1A1A2E" }}>{t.name}</div>
                  <div className="text-xs" style={{ color: "#8B96A8" }}>
                    {t.city} · {t.project}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
