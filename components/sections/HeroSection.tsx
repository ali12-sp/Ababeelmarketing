"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Home,
  MapPin,
  ShieldCheck,
  Tag,
} from "lucide-react";

const trustBadges = [
  { icon: ShieldCheck, title: "Govt Approved Projects", subtitle: "100% Reliable & Secure" },
  { icon: Building2, title: "2 Active Projects", subtitle: "Focused in Mardan" },
  { icon: Home, title: "Mardan Housing Societies", subtitle: "Plot-Based Opportunities" },
];

const projectCards = [
  {
    icon: Home,
    name: "Merry Land",
    meta: "Mardan | Housing Society",
    description: "Residential and commercial plots available.",
    cta: "View Details",
    href: "/projects",
  },
  {
    icon: Building2,
    name: "Subhan Smart City",
    meta: "Mardan | Housing Society",
    description: "Modern housing project with flexible plot investment options.",
    cta: "View Details",
    href: "/projects",
  },
];

export default function HeroSection() {
  return (
    <section className="relative isolate min-h-[calc(100vh-80px)] overflow-hidden bg-[#1F365F]">
      <div className="absolute inset-0">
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
      </div>

      <div className="absolute left-0 right-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(201,168,76,0.9),transparent)]" />

      <div className="container-custom relative z-10 py-16 sm:py-20 lg:py-20">
        <div className="grid min-h-[calc(100vh-242px)] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_400px]">
          <div className="max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-3 rounded-md border border-[#F2D98A]/40 bg-white/10 px-4 py-2 shadow-[0_12px_30px_rgba(15,27,54,0.18)] backdrop-blur-md">
              <span className="h-px w-8 bg-[#F2D98A]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-[#F2D98A]">
                2 Active Projects in Mardan
              </span>
            </div>

            <h1
              className="mb-6 text-[48px] font-light leading-[1.04] text-white sm:text-[66px] lg:text-[82px]"
              style={{ fontFamily: "Cormorant Garamond, serif" }}
            >
              Where Vision
              <br />
              <span className="italic text-[#F2D98A]">Becomes</span> Land
            </h1>

            <p className="mb-8 max-w-3xl text-[17px] leading-[1.8] text-[#EEF4FF] sm:text-lg">
              Explore Govt-approved housing opportunities in Mardan, built for buyers, sellers, and investors seeking
              long-term value.
            </p>

            <div className="grid gap-3 sm:max-w-[760px] sm:grid-cols-3" style={{ marginBottom: 25 }}>
              <Link
                href="/projects"
                className="inline-flex h-[54px] items-center justify-between rounded-md border border-[#F2D98A]/55 bg-[linear-gradient(135deg,#F2D98A_0%,#C9A84C_100%)] px-5 text-sm font-bold text-[#061B33] shadow-[0_14px_28px_rgba(201,168,76,0.24)] transition duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2D98A]/60"
              >
                <Home size={17} className="text-white" />
                <span>Buy</span>
                <ArrowRight size={16} className="text-white" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-[54px] items-center justify-between rounded-md border border-[#6F86AD]/34 bg-[#061B33]/44 px-5 text-sm font-bold text-white shadow-[0_14px_28px_rgba(15,27,54,0.12)] backdrop-blur-md transition duration-200 hover:-translate-y-1 hover:border-[#F2D98A]/45 hover:bg-[#061B33]/58 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2D98A]/60"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white/[0.04] text-[#F2D98A]">
                  <Tag size={16} />
                </span>
                <span className="text-white">Sell</span>
                <ArrowRight size={16} className="text-white" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex h-[54px] items-center justify-between rounded-md border border-[#6F86AD]/34 bg-[#061B33]/44 px-5 text-sm font-bold text-white shadow-[0_14px_28px_rgba(15,27,54,0.12)] backdrop-blur-md transition duration-200 hover:-translate-y-1 hover:border-[#F2D98A]/45 hover:bg-[#061B33]/58 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2D98A]/60"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white/[0.04] text-[#F2D98A]">
                  <Building2 size={16} />
                </span>
                <span className="text-white">View Projects</span>
                <ArrowRight size={16} className="text-white" />
              </Link>
            </div>

            <div className="grid overflow-hidden rounded-lg border border-[#6F86AD]/30 bg-[#061B33]/34 shadow-[0_16px_36px_rgba(15,27,54,0.16)] backdrop-blur-md sm:max-w-[760px] sm:grid-cols-3">
              {trustBadges.map(({ icon: Icon, title, subtitle }, index) => (
                <div
                  key={title}
                  className={`flex min-h-[72px] items-center gap-3 px-4 py-3 ${
                    index > 0 ? "border-t border-[#6F86AD]/18 sm:border-l sm:border-t-0" : ""
                  }`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#6F86AD]/34 bg-[#102747]/70 text-[#F2D98A]">
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[12px] font-bold leading-4 text-white">{title}</span>
                    <span className="mt-1 block text-[10px] font-medium leading-4 text-[#DDE8F7]/72">{subtitle}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3 lg:mt-8 lg:mr-3 lg:pr-2">
            <div className="mb-4 flex items-end justify-between gap-4 rounded-lg border border-white/18 bg-white/14 px-4 py-4 shadow-[0_18px_40px_rgba(15,27,54,0.18)] backdrop-blur-md">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#F2D98A]">Project Preview</p>
                <h2
                  className="mt-2 text-3xl font-light leading-none text-white"
                  style={{ fontFamily: "Cormorant Garamond, serif" }}
                >
                  Active Portfolio
                </h2>
              </div>
              <div className="hidden items-center gap-1 text-xs font-semibold text-[#EEF4FF] sm:flex">
                <MapPin size={14} />
                Mardan
              </div>
            </div>

            {projectCards.map(({ icon: Icon, name, meta, description, cta, href }) => (
              <Link
                key={name}
                href={href}
                className="group block rounded-lg border border-white/18 bg-white/92 p-3.5 shadow-[0_16px_34px_rgba(15,27,54,0.12)] transition duration-200 hover:-translate-y-1 hover:border-[#F2D98A]/55 hover:bg-white hover:shadow-[0_20px_42px_rgba(15,27,54,0.18)]"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#C9A84C]/28 bg-[#C9A84C]/14 text-[#C9A84C]">
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-3">
                      <span className="text-base font-bold text-[#20345A]">{name}</span>
                      <span className="text-xs font-bold text-[#A77D12] opacity-0 transition group-hover:opacity-100">
                        {cta}
                      </span>
                    </span>
                    <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.12em] text-[#A77D12]">
                      {meta}
                    </span>
                    <span className="mt-2 block text-sm leading-6 text-[#53627D]">{description}</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
