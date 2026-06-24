"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PageHeroProps {
  label: string;
  title: ReactNode;
  subtitle?: string;
  size?: "default" | "tall";
}

export default function PageHero({ label, title, subtitle, size = "default" }: PageHeroProps) {
  const minH = size === "tall" ? "min-h-[55vh]" : "min-h-[46vh]";

  return (
    <section
      className={`relative flex items-center justify-center overflow-hidden bg-[#1F365F] ${minH}`}
    >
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
      <div className="absolute top-0 left-0 right-0 h-px bg-[linear-gradient(90deg,transparent,#C9A84C_40%,#C9A84C_60%,transparent)]" />

      <div className="absolute left-10 top-10 hidden h-14 w-14 border-l border-t border-[#F2D98A]/45 lg:block" />
      <div className="absolute bottom-10 right-10 hidden h-14 w-14 border-b border-r border-[#F2D98A]/45 lg:block" />

      <div className="container-custom relative z-10 py-20 text-center">
        <div className="flex items-center justify-center gap-4 mb-6">
          <span className="h-px w-10 bg-[#F2D98A] opacity-70" />
          <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#F2D98A]">
            {label}
          </span>
          <span className="h-px w-10 bg-[#F2D98A] opacity-70" />
        </div>

        <h1
          className="mb-6 text-[48px] font-light leading-[1.05] text-white sm:text-[68px] lg:text-[80px]"
          style={{ fontFamily: "Cormorant Garamond, serif" }}
        >
          {title}
        </h1>

        {subtitle && (
          <p className="mx-auto max-w-xl text-base leading-relaxed text-[#EEF4FF] sm:text-lg">
            {subtitle}
          </p>
        )}

        <div className="mx-auto mt-10 h-px w-16 bg-[linear-gradient(90deg,transparent,#F2D98A,transparent)]" />
      </div>
    </section>
  );
}
