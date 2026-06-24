"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import AbabelLogo from "@/components/ui/AbabelLogo";

const FacebookIcon = () => (
  <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const YoutubeIcon = () => (
  <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.41 19.1C5.12 19.56 12 19.56 12 19.56s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.34z" />
    <polygon fill="white" points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/projects", label: "Our Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const projects = [
  { name: "Merry Land", location: "Mardan" },
  { name: "Subhan Smart City", location: "Mardan" },
];

const socialLinks = [
  { Icon: FacebookIcon, href: "#", label: "Facebook" },
  { Icon: InstagramIcon, href: "#", label: "Instagram" },
  { Icon: YoutubeIcon, href: "#", label: "YouTube" },
];

export default function Footer() {
  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || "(0937)265553";
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923179615478";

  return (
    <footer className="relative overflow-hidden bg-[#1F365F] text-white">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,#1B2F56_0%,#2A4575_54%,#3D5A97_100%)]" />
      <motion.div
        className="absolute -right-24 top-8 h-[420px] w-[520px] rounded-full bg-[radial-gradient(ellipse,rgba(242,217,138,0.18)_0%,rgba(242,217,138,0.06)_42%,transparent_70%)] blur-2xl"
        animate={{ x: [-18, 18, -18], y: [0, 22, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -left-28 bottom-0 h-[360px] w-[440px] rounded-full bg-[radial-gradient(ellipse,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0.04)_45%,transparent_72%)] blur-2xl"
        animate={{ x: [14, -14, 14], y: [10, -14, 10], scale: [1.04, 0.96, 1.04] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_76%_18%,rgba(242,217,138,0.12),transparent_42%),radial-gradient(ellipse_at_18%_82%,rgba(255,255,255,0.07),transparent_46%),linear-gradient(180deg,rgba(5,16,38,0.06)_0%,rgba(17,31,59,0.38)_100%)]" />
      <div className="absolute inset-0 opacity-[0.10] [background-image:repeating-linear-gradient(135deg,transparent_0,transparent_34px,rgba(255,255,255,0.55)_35px,transparent_36px)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#F2D98A,transparent)] opacity-80" />

      <div className="container-custom relative z-10 py-14 sm:py-16">
        <div className="grid items-start gap-10 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1.05fr_1fr]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <AbabelLogo size={46} color="#F2D98A" />
              <div>
                <div
                  className="text-[20px] font-bold leading-none tracking-[0.18em] text-[#F2D98A]"
                  style={{ fontFamily: "Cormorant Garamond, serif" }}
                >
                  ABABEEL
                </div>
                <div className="mt-1 text-[9px] font-light uppercase tracking-[0.22em] text-[#DDE8F7]">
                  Marketing & Developers
                </div>
              </div>
            </div>
            <div className="mb-5 h-px w-3/4 bg-[linear-gradient(90deg,#F2D98A,transparent)] opacity-60" />
            <p className="max-w-sm text-sm leading-7 text-[#EAF1FF]">
              Building trusted real estate and housing investment opportunities in Mardan.
            </p>
            <div className="mt-6 inline-flex rounded-md border border-[#F2D98A]/30 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#F2D98A]">
              Govt Approved Projects
            </div>
          </div>

          <div>
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="space-y-2.5">
              {quickLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-[#EAF1FF] transition hover:text-[#F2D98A]">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <FooterHeading>All Projects</FooterHeading>
            <ul className="space-y-2.5">
              {projects.map((project) => (
                <li key={project.name}>
                  <Link href="/projects" className="group block text-sm text-[#DDE8F7] transition hover:text-[#F2D98A]">
                    <span className="font-semibold text-white transition group-hover:text-[#F2D98A]">
                      {project.name}
                    </span>
                    <span className="text-[#DDE8F7]/70"> - {project.location}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <FooterHeading>Contact</FooterHeading>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3 text-sm text-[#EAF1FF]">
                <MapPin size={15} className="mt-0.5 shrink-0 text-[#F2D98A]" />
                <span>PRC Chowk, Opposite DC Office, Trade Center, Mardan</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={15} className="mt-0.5 shrink-0 text-[#F2D98A]" />
                <a href="tel:0937265553" className="text-sm text-[#EAF1FF] transition hover:text-[#F2D98A]">
                  {phoneNumber}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={15} className="mt-0.5 shrink-0 text-[#F2D98A]" />
                <a
                  href="mailto:ababeelventure0786@gmail.com"
                  className="text-sm text-[#EAF1FF] transition hover:text-[#F2D98A]"
                >
                  ababeelventure0786@gmail.com
                </a>
              </li>
            </ul>

            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[#25D366]/35 bg-[#25D366] px-4 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_12px_24px_rgba(37,211,102,0.18)] transition hover:-translate-y-0.5 hover:bg-[#21BE5C]"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>

            <div className="mt-5 flex gap-3">
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-white/20 bg-white/10 text-white transition hover:-translate-y-0.5 hover:border-[#F2D98A]/55 hover:text-[#F2D98A] hover:shadow-sm"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/16 pt-6">
          <div className="flex min-h-10 flex-col gap-3 text-xs text-[#DDE8F7] sm:flex-row sm:items-center sm:justify-between">
            <p>Copyright 2026 Ababeel Marketing & Developers. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <Link href="/privacy-policy" className="transition hover:text-[#F2D98A]">
                Privacy Policy
              </Link>
              <Link href="/terms" className="transition hover:text-[#F2D98A]">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-2">
      <span className="h-px w-5 bg-[#F2D98A]" />
      <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#F2D98A]">{children}</h3>
    </div>
  );
}
