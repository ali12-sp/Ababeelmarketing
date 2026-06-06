"use client";
import { ReactNode } from "react";

interface DarkSectionProps {
  children: ReactNode;
  className?: string;
  glow?: "top" | "center" | "none";
}

/**
 * Split Luxury dark section — replaces plain #0B1628 backgrounds.
 * Adds: gradient depth + gold radial glow + gold top border.
 */
export default function DarkSection({ children, className = "", glow = "top" }: DarkSectionProps) {
  const glowStyle = {
    top:    "radial-gradient(ellipse at 50% 0%,   rgba(201,168,76,0.10) 0%, transparent 65%)",
    center: "radial-gradient(ellipse at 50% 50%,  rgba(201,168,76,0.08) 0%, transparent 65%)",
    none:   "none",
  };

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: "linear-gradient(180deg, #0D1E38 0%, #0B1628 100%)" }}
    >
      {/* Gold top border */}
      <div
        className="absolute top-0 left-0 right-0 h-px z-10"
        style={{ background: "linear-gradient(90deg, transparent, #C9A84C 30%, #C9A84C 70%, transparent)" }}
      />
      {/* Gold radial glow */}
      {glow !== "none" && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: glowStyle[glow] }}
        />
      )}
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
