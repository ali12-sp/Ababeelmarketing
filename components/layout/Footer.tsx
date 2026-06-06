"use client";
import Link from "next/link";
import { MessageCircle, Phone, Mail, MapPin } from "lucide-react";
import AbabelLogo from "@/components/ui/AbabelLogo";

const FacebookIcon = () => (
  <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const InstagramIcon = () => (
  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
);
const YoutubeIcon = () => (
  <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.41 19.1C5.12 19.56 12 19.56 12 19.56s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.34z"/><polygon fill="white" points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
);

export default function Footer() {
  return (
    <footer className="relative overflow-hidden w-full" style={{ background: "linear-gradient(180deg, #0D1E38 0%, #0B1628 100%)" }}>
      {/* Gold top border */}
      <div className="h-px w-full" style={{ background: "linear-gradient(90deg, transparent, #C9A84C 30%, #C9A84C 70%, transparent)" }} />

      {/* Gold radial glow — top center */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(201,168,76,0.07) 0%, transparent 70%)" }} />

      {/* Top-left corner bracket */}
      <div className="absolute top-8 left-8 w-12 h-12 pointer-events-none"
        style={{ borderTop: "1px solid rgba(201,168,76,0.3)", borderLeft: "1px solid rgba(201,168,76,0.3)" }} />
      {/* Bottom-right corner bracket */}
      <div className="absolute bottom-8 right-8 w-12 h-12 pointer-events-none"
        style={{ borderBottom: "1px solid rgba(201,168,76,0.3)", borderRight: "1px solid rgba(201,168,76,0.3)" }} />

      <div className="container-custom pt-14 pb-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <AbabelLogo size={48} color="#C9A84C" />
              <div>
                <div className="font-bold text-[18px] tracking-[0.18em] leading-none"
                  style={{ fontFamily: "Cormorant Garamond, serif", color: "#C9A84C" }}>
                  ABABEEL
                </div>
                <div className="text-[9px] tracking-[0.22em] uppercase leading-none mt-1 font-light"
                  style={{ color: "rgba(255,255,255,0.5)" }}>
                  Marketing & Developers
                </div>
              </div>
            </div>

            {/* Gold divider */}
            <div className="h-px mb-5 w-3/4" style={{ background: "linear-gradient(90deg, #C9A84C, transparent)" }} />

            <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.45)" }}>
              Building Pakistan's future, one premium plot at a time. LDA-approved projects in Lahore and Gujranwala.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {[
                { Icon: FacebookIcon, href: "#", label: "Facebook" },
                { Icon: InstagramIcon, href: "#", label: "Instagram" },
                { Icon: YoutubeIcon, href: "#", label: "YouTube" },
                { Icon: () => <MessageCircle size={15} />, href: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923001234567"}`, label: "WhatsApp" },
              ].map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-9 h-9 rounded-sm flex items-center justify-center transition-all duration-200 hover:-translate-y-1 hover:border-[#C9A84C] hover:text-[#C9A84C]"
                  style={{ border: "1px solid rgba(201,168,76,0.2)", color: "rgba(255,255,255,0.4)" }}>
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="h-px w-5 bg-[#C9A84C]" />
              <h3 className="text-[10px] font-medium uppercase tracking-[0.25em]" style={{ color: "#C9A84C" }}>Quick Links</h3>
            </div>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/projects", label: "Our Projects" },
                { href: "/gallery", label: "Gallery" },
                { href: "/blog", label: "Blog" },
                { href: "/contact", label: "Contact" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href}
                    className="text-sm flex items-center gap-2 group transition-all duration-200"
                    style={{ color: "rgba(255,255,255,0.45)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A84C")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}>
                    <span className="h-px w-0 group-hover:w-4 transition-all duration-200 bg-[#C9A84C]" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="h-px w-5 bg-[#C9A84C]" />
              <h3 className="text-[10px] font-medium uppercase tracking-[0.25em]" style={{ color: "#C9A84C" }}>Our Projects</h3>
            </div>
            <ul className="space-y-5">
              {[
                { href: "/projects/merry-land", name: "Merry Land", detail: "Lahore, Punjab · 450 Plots" },
                { href: "/projects/subhan-smart-city", name: "Subhan Smart City", detail: "Gujranwala · 620 Plots" },
              ].map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="group block">
                    <div className="text-sm font-medium mb-0.5 transition-colors duration-200 group-hover:text-[#C9A84C]"
                      style={{ color: "rgba(255,255,255,0.75)" }}>{p.name}</div>
                    <div className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>{p.detail}</div>
                  </Link>
                </li>
              ))}
            </ul>

            {/* LDA badge */}
            <div className="mt-7 p-4 rounded-sm" style={{ background: "rgba(201,168,76,0.07)", border: "1px solid rgba(201,168,76,0.18)" }}>
              <div className="text-[10px] font-medium uppercase tracking-[0.2em] mb-1" style={{ color: "#C9A84C" }}>LDA Approved</div>
              <div className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.4)" }}>
                All projects are fully government verified and legally documented.
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="h-px w-5 bg-[#C9A84C]" />
              <h3 className="text-[10px] font-medium uppercase tracking-[0.25em]" style={{ color: "#C9A84C" }}>Contact Info</h3>
            </div>
            <ul className="space-y-4">
              {[
                { icon: MapPin, value: "Main Office, Lahore, Punjab, Pakistan" },
                { icon: Phone, value: process.env.NEXT_PUBLIC_PHONE_NUMBER || "+92-300-1234567", href: `tel:${process.env.NEXT_PUBLIC_PHONE_NUMBER || "+923001234567"}` },
                { icon: Mail, value: "info@ababeel.com.pk", href: "mailto:info@ababeel.com.pk" },
              ].map(({ icon: Icon, value, href }) => (
                <li key={value} className="flex items-start gap-3">
                  <Icon size={14} className="mt-0.5 shrink-0" style={{ color: "#C9A84C" }} />
                  {href ? (
                    <a href={href} className="text-sm transition-colors hover:text-[#C9A84C]"
                      style={{ color: "rgba(255,255,255,0.45)" }}>{value}</a>
                  ) : (
                    <span className="text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>{value}</span>
                  )}
                </li>
              ))}
              <li>
                <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923001234567"}`}
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-medium transition-all hover:-translate-y-0.5 mt-1"
                  style={{ background: "#25D366", color: "white" }}>
                  <MessageCircle size={13} /> WhatsApp Us
                </a>
              </li>
            </ul>
            <div className="mt-5 pt-4 text-xs" style={{ borderTop: "1px solid rgba(201,168,76,0.12)", color: "rgba(255,255,255,0.35)" }}>
              <span className="block font-medium mb-0.5" style={{ color: "rgba(255,255,255,0.55)" }}>Office Hours</span>
              Mon–Sat: 9am–7pm · Sun: 10am–4pm
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10">
        <div className="h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.25) 30%, rgba(201,168,76,0.25) 70%, transparent)" }} />
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            © 2025 Ababeel Marketing & Developers. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="text-xs transition-colors hover:text-[#C9A84C]" style={{ color: "rgba(255,255,255,0.3)" }}>
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs transition-colors hover:text-[#C9A84C]" style={{ color: "rgba(255,255,255,0.3)" }}>
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
