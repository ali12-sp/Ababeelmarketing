"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { ReactNode } from "react";

interface PageHeroProps {
  label: string;
  title: ReactNode;
  subtitle?: string;
  image?: string;
  size?: "default" | "tall";
}

export default function PageHero({ label, title, subtitle, image, size = "default" }: PageHeroProps) {
  const minH = size === "tall" ? "min-h-[55vh]" : "min-h-[46vh]";

  return (
    <section
      className={`relative flex items-center justify-center overflow-hidden ${minH}`}
      style={{ background: "linear-gradient(180deg, #0D1E38 0%, #0B1628 100%)" }}
    >
      {/* Background image (optional) */}
      {image && (
        <Image src={image} alt="" fill className="object-cover" sizes="100vw" priority style={{ opacity: 0.28 }} />
      )}

      {/* Vignette — edges darken naturally, center stays visible */}
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse at center, rgba(11,22,40,0.15) 0%, rgba(11,22,40,0.6) 70%, rgba(11,22,40,0.92) 100%)"
      }} />
      {/* Bottom text-readability fade */}
      <div className="absolute bottom-0 left-0 right-0 h-1/2" style={{
        background: "linear-gradient(180deg, transparent 0%, rgba(11,22,40,0.6) 100%)"
      }} />

      {/* Gold radial glow — top center */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[500px] h-[340px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(201,168,76,0.10) 0%, transparent 70%)" }}
      />

      {/* Animated gold diagonal lines — architectural */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        {/* Top-left bracket — small elegant lines */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="absolute top-10 left-10 w-14 h-14"
          style={{ borderTop: "1px solid rgba(201,168,76,0.5)", borderLeft: "1px solid rgba(201,168,76,0.5)" }}
        />
        {/* Bottom-right bracket */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.55 }}
          className="absolute bottom-10 right-10 w-14 h-14"
          style={{ borderBottom: "1px solid rgba(201,168,76,0.5)", borderRight: "1px solid rgba(201,168,76,0.5)" }}
        />
        {/* Thin horizontal line — left */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.4, delay: 0.5, ease: "easeOut" }}
          className="absolute left-0 top-1/2 w-24 h-px origin-left"
          style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.5))" }}
        />
        {/* Thin horizontal line — right */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.4, delay: 0.5, ease: "easeOut" }}
          className="absolute right-0 top-1/2 w-24 h-px origin-right"
          style={{ background: "linear-gradient(270deg, transparent, rgba(201,168,76,0.5))" }}
        />
        {/* Large faint diamond center */}
        <motion.div
          initial={{ opacity: 0, rotate: 40 }}
          animate={{ opacity: 1, rotate: 45 }}
          transition={{ duration: 1.8, delay: 0.1 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px]"
          style={{ border: "1px solid rgba(201,168,76,0.06)" }}
        />
        <motion.div
          initial={{ opacity: 0, rotate: 40 }}
          animate={{ opacity: 1, rotate: 45 }}
          transition={{ duration: 1.8, delay: 0.25 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px]"
          style={{ border: "1px solid rgba(201,168,76,0.04)" }}
        />
      </div>

      {/* Gold top border */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #C9A84C 40%, #C9A84C 60%, transparent)" }} />

      {/* Content */}
      <div className="container-custom relative z-10 text-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* Gold label */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-10 bg-[#C9A84C] opacity-60" />
            <span
              className="text-[10px] font-medium uppercase tracking-[0.35em]"
              style={{ color: "#C9A84C" }}
            >
              {label}
            </span>
            <span className="h-px w-10 bg-[#C9A84C] opacity-60" />
          </div>

          {/* Headline */}
          <h1
            className="text-[48px] sm:text-[68px] lg:text-[80px] font-light leading-[1.05] mb-6"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              color: "#FFFFFF",
              letterSpacing: "-0.03em",
            }}
          >
            {title}
          </h1>

          {/* Subtitle */}
          {subtitle && (
            <p
              className="text-base sm:text-lg max-w-xl mx-auto leading-relaxed"
              style={{ color: "#8B9BB4" }}
            >
              {subtitle}
            </p>
          )}

          {/* Bottom decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mx-auto mt-10 h-px w-16 origin-center"
            style={{ background: "linear-gradient(90deg, transparent, #C9A84C, transparent)" }}
          />
        </motion.div>
      </div>

      {/* Fade to page bg at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(249,247,243,0))" }}
      />
    </section>
  );
}
