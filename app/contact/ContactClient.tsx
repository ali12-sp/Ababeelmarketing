"use client";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import { useSearchParams } from "next/navigation";
import GoldDivider from "@/components/ui/GoldDivider";
import PageHero from "@/components/layout/PageHero";
import EnquiryForm from "@/components/forms/EnquiryForm";

export default function ContactClient() {
  const searchParams = useSearchParams();
  const projectParam = searchParams.get("project");

  let defaultProject: "Merry Land" | "Subhan Smart City" | "Both" = "Merry Land";
  if (projectParam) {
    const lower = projectParam.toLowerCase();
    if (lower.includes("subhan")) {
      defaultProject = "Subhan Smart City";
    } else if (lower.includes("both")) {
      defaultProject = "Both";
    } else if (lower.includes("merry") || lower.includes("land")) {
      defaultProject = "Merry Land";
    }
  }

  return (
    <>
      <PageHero
        label="Get in Touch"
        title={<>Contact <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Us</span></>}
        subtitle="Our team responds within 2 hours on business days. We're always here to help."
      />

      <GoldDivider />

      <section className="section-pad" style={{ background: "#FFFFFF" }}>
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-[#C9A84C]" />
                <span className="text-[10px] font-medium uppercase tracking-[0.3em]" style={{ color: "#C9A84C" }}>Send Enquiry</span>
              </div>
              <h2 className="text-[38px] font-light mb-8" style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E", letterSpacing: "-0.02em" }}>
                We'd Love to Hear From You
              </h2>
              <div className="p-8 rounded-sm" style={{ background: "#F9F7F3", border: "1px solid #EDE8DF", boxShadow: "0 4px 20px rgba(26,26,46,0.05)" }}>
                <EnquiryForm defaultProject={defaultProject} />
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.15 }}>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-[#C9A84C]" />
                <span className="text-[10px] font-medium uppercase tracking-[0.3em]" style={{ color: "#C9A84C" }}>Contact Details</span>
              </div>
              <h2 className="text-[38px] font-light mb-8" style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E", letterSpacing: "-0.02em" }}>
                Reach Us Directly
              </h2>

              <div className="space-y-4 mb-8">
                {[
                  { icon: MapPin, label: "Office Address", value: "PRC Chowk, Opposite DC Office, Trade Center, Mardan" },
                  { icon: Phone, label: "Phone", value: process.env.NEXT_PUBLIC_PHONE_NUMBER || "(0937)265553", href: "tel:0937265553" },
                  { icon: Mail, label: "Email", value: "ababeelventure0786@gmail.com", href: "mailto:ababeelventure0786@gmail.com" },
                  { icon: Clock, label: "Office Hours", value: "Mon-Sat: 9am-7pm | Sun: 10am-4pm" },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex gap-4 p-5 rounded-sm bg-white relative overflow-hidden"
                    style={{ border: "1px solid #EDE8DF", boxShadow: "0 2px 10px rgba(26,26,46,0.04)" }}>
                    <div className="absolute left-0 top-0 bottom-0 w-0.5" style={{ background: "linear-gradient(180deg, transparent, #C9A84C, transparent)" }} />
                    <div className="w-10 h-10 rounded-sm flex items-center justify-center shrink-0" style={{ background: "rgba(201,168,76,0.1)" }}>
                      <Icon size={17} style={{ color: "#C9A84C" }} />
                    </div>
                    <div>
                      <div className="text-[10px] font-medium uppercase tracking-[0.2em] mb-1" style={{ color: "#C9A84C" }}>{label}</div>
                      {href ? (
                        <a href={href} className="text-sm transition-colors hover:text-[#C9A84C]" style={{ color: "#5A6478" }}>{value}</a>
                      ) : (
                        <div className="text-sm" style={{ color: "#5A6478" }}>{value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923179615478"}`} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 rounded-sm text-sm font-semibold transition-all hover:-translate-y-1 mb-6"
                style={{ background: "#25D366", color: "white", boxShadow: "0 6px 20px rgba(37,211,102,0.32)", letterSpacing: "0.04em" }}>
                <MessageCircle size={18} /> Chat on WhatsApp - Instant Response
              </a>

              <div className="rounded-sm overflow-hidden" style={{ border: "1px solid #EDE8DF", boxShadow: "0 4px 16px rgba(26,26,46,0.06)" }}>
                <iframe
                  src="https://www.google.com/maps?q=PRC%20Chowk%20Opposite%20DC%20Office%20Trade%20Center%20Mardan&output=embed"
                  width="100%" height="240" style={{ border: 0 }} allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade" title="Office Location" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
