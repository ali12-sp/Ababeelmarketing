"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { MessageCircle, Phone, ArrowRight } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="section-pad" style={{ background: "#F9F7F3" }}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-sm overflow-hidden"
        >
          {/* Premium dark background with depth */}
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #0D1E38 0%, #152A4A 50%, #0B1628 100%)" }} />

          {/* Gold top border */}
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background: "linear-gradient(90deg, transparent, #C9A84C 30%, #C9A84C 70%, transparent)" }} />

          {/* Gold radial glow — center */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.12) 0%, transparent 60%)" }} />

          {/* Corner brackets */}
          <div className="absolute top-6 left-6 w-14 h-14 pointer-events-none"
            style={{ borderTop: "1px solid rgba(201,168,76,0.45)", borderLeft: "1px solid rgba(201,168,76,0.45)" }} />
          <div className="absolute bottom-6 right-6 w-14 h-14 pointer-events-none"
            style={{ borderBottom: "1px solid rgba(201,168,76,0.45)", borderRight: "1px solid rgba(201,168,76,0.45)" }} />

          {/* Faint diamond watermark */}
          <div className="absolute top-1/2 right-16 -translate-y-1/2 w-48 h-48 pointer-events-none"
            style={{ border: "1px solid rgba(201,168,76,0.06)", transform: "translateY(-50%) rotate(45deg)" }} />

          {/* Content */}
          <div className="relative z-10 px-10 sm:px-16 py-16 sm:py-20 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="h-px w-10 bg-[#C9A84C] opacity-60" />
              <span className="text-[10px] font-medium uppercase tracking-[0.3em]" style={{ color: "#C9A84C" }}>
                Limited Plots Available
              </span>
              <span className="h-px w-10 bg-[#C9A84C] opacity-60" />
            </div>

            <h2
              className="text-[36px] sm:text-[54px] font-light mb-5 max-w-2xl mx-auto"
              style={{ fontFamily: "Cormorant Garamond, serif", color: "#FFFFFF", letterSpacing: "-0.02em", lineHeight: 1.1 }}
            >
              Ready to invest in your{" "}
              <span style={{ color: "#C9A84C", fontStyle: "italic" }}>future?</span>
            </h2>
            <p className="mb-10 max-w-lg mx-auto text-base" style={{ color: "rgba(255,255,255,0.5)" }}>
              Talk to our team today — via WhatsApp, phone, or the contact form. We respond within 2 hours.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923001234567"}`}
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-sm text-sm font-semibold transition-all duration-200 hover:-translate-y-1"
                style={{ background: "#25D366", color: "white", boxShadow: "0 4px 20px rgba(37,211,102,0.35)" }}>
                <MessageCircle size={16} /> WhatsApp Us
              </a>
              <a
                href={`tel:${process.env.NEXT_PUBLIC_PHONE_NUMBER || "+923001234567"}`}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-sm text-sm font-medium transition-all duration-200 hover:-translate-y-1"
                style={{ background: "rgba(201,168,76,0.12)", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.4)" }}>
                <Phone size={16} /> Call Now
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-sm text-sm font-semibold transition-all duration-200 hover:-translate-y-1"
                style={{ background: "#C9A84C", color: "#0B1628" }}>
                Send Enquiry <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
