"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, ChevronDown, ShieldCheck, Users } from "lucide-react";
import { useEffect, useState } from "react";

interface Particle { width: number; height: number; left: number; top: number; opacity: number; duration: number; delay: number; }

function Particles() {
  const [particles, setParticles] = useState<Particle[]>([]);
  useEffect(() => {
    setParticles(Array.from({ length: 22 }, () => ({
      width: Math.random() * 2.5 + 0.8,
      height: Math.random() * 2.5 + 0.8,
      left: Math.random() * 100,
      top: Math.random() * 100,
      opacity: Math.random() * 0.4 + 0.08,
      duration: Math.random() * 7 + 5,
      delay: Math.random() * 5,
    })));
  }, []);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {particles.map((p, i) => (
        <motion.div key={i} className="absolute rounded-full"
          style={{ width: p.width, height: p.height, background: "#C9A84C", left: p.left + "%", top: p.top + "%", opacity: p.opacity }}
          animate={{ y: [-16, 16, -16], opacity: [p.opacity * 0.3, p.opacity, p.opacity * 0.3] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay }} />
      ))}
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "linear-gradient(160deg, #0D1E38 0%, #0B1628 60%, #091422 100%)" }}>
      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&q=80"
          alt="Premium real estate"
          fill className="object-cover" priority sizes="100vw"
          style={{ opacity: 0.35 }}
        />
        {/* Single centered vignette — darkens edges naturally, not solid sides */}
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse at center, rgba(11,22,40,0.1) 0%, rgba(11,22,40,0.55) 60%, rgba(11,22,40,0.85) 100%)"
        }} />
        {/* Bottom fade for text readability */}
        <div className="absolute bottom-0 left-0 right-0 h-2/3" style={{
          background: "linear-gradient(180deg, transparent 0%, rgba(11,22,40,0.75) 70%, rgba(11,22,40,0.95) 100%)"
        }} />
      </div>

      {/* Subtle gold glow — top right */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse at top right, rgba(201,168,76,0.1) 0%, transparent 65%)" }} />

      <Particles />

      {/* Architectural gold details */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        {/* Top-left corner bracket */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5, delay: 0.8 }}>
          <div className="absolute top-12 left-12 w-16 h-16"
            style={{ borderTop: "1px solid rgba(201,168,76,0.5)", borderLeft: "1px solid rgba(201,168,76,0.5)" }} />
        </motion.div>
        {/* Bottom-right corner bracket */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5, delay: 1.0 }}>
          <div className="absolute bottom-24 right-12 w-16 h-16"
            style={{ borderBottom: "1px solid rgba(201,168,76,0.5)", borderRight: "1px solid rgba(201,168,76,0.5)" }} />
        </motion.div>
        {/* Thin vertical line — right side */}
        <motion.div initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
          transition={{ duration: 2, delay: 0.6, ease: "easeOut" }}
          className="absolute right-20 top-1/3 h-1/3 w-px origin-top"
          style={{ background: "linear-gradient(180deg, transparent, rgba(201,168,76,0.4), transparent)" }} />
        {/* Faint large diamond watermark — centered right */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 3, delay: 0.4 }}
          className="absolute top-1/2 right-[15%] -translate-y-1/2 w-[260px] h-[260px]"
          style={{ border: "1px solid rgba(201,168,76,0.07)", transform: "translateY(-50%) rotate(45deg)" }} />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 3, delay: 0.6 }}
          className="absolute top-1/2 right-[15%] -translate-y-1/2 w-[380px] h-[380px]"
          style={{ border: "1px solid rgba(201,168,76,0.04)", transform: "translateY(-50%) rotate(45deg)" }} />
      </div>

      {/* Gold top border */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #C9A84C 30%, #C9A84C 70%, transparent)" }} />

      {/* Content */}
      <div className="container-custom relative z-10 py-32">
        <div className="max-w-3xl">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}
            className="flex items-center gap-3 mb-8">
            <span className="h-px w-10 bg-[#C9A84C]" />
            <span className="text-[10px] font-medium uppercase tracking-[0.35em]" style={{ color: "#C9A84C" }}>
              Pakistan's Premium Real Estate
            </span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.12 }}
            className="font-light leading-[1.04] text-white mb-7"
            style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(52px, 7vw, 92px)", letterSpacing: "-0.03em" }}>
            Where Vision
            <br />
            <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Becomes</span> Land
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg mb-10 max-w-lg leading-relaxed" style={{ color: "#A8B4C8" }}>
            Premium plots in{" "}
            <span style={{ color: "#C9A84C" }}>Merry Land, Lahore</span>{" & "}
            <span style={{ color: "#C9A84C" }}>Subhan Smart City, Gujranwala</span>.
            LDA-approved. Easy installments.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.42 }}
            className="flex flex-wrap gap-4 mb-14">
            <Link href="/projects"
              className="inline-flex items-center gap-2 px-8 py-4 text-sm font-semibold rounded-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
              style={{ background: "#C9A84C", color: "#0B1628", letterSpacing: "0.04em", boxShadow: "0 6px 24px rgba(201,168,76,0.4)" }}>
              Explore Projects <ArrowRight size={16} />
            </Link>
            <button
              className="inline-flex items-center gap-2 px-8 py-4 text-sm font-medium rounded-sm transition-all duration-200 hover:-translate-y-1 hover:bg-[rgba(201,168,76,0.1)]"
              style={{ border: "1px solid rgba(201,168,76,0.45)", color: "#C9A84C" }}>
              <Play size={14} fill="currentColor" /> Watch Video
            </button>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.58 }}
            className="flex flex-wrap gap-4">
            {[
              { icon: ShieldCheck, title: "LDA Approved", sub: "Government Verified" },
              { icon: Users, title: "500+ Clients", sub: "Happy Investors" },
            ].map(({ icon: Icon, title, sub }) => (
              <div key={title} className="flex items-center gap-3 px-5 py-3 rounded-sm"
                style={{ background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)", backdropFilter: "blur(8px)" }}>
                <Icon size={18} style={{ color: "#C9A84C" }} />
                <div>
                  <div className="text-sm font-medium text-white">{title}</div>
                  <div className="text-xs" style={{ color: "#8B9BB4" }}>{sub}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.3em]" style={{ color: "#8B9BB4" }}>Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ChevronDown size={18} style={{ color: "#C9A84C" }} />
        </motion.div>
      </div>
    </section>
  );
}
