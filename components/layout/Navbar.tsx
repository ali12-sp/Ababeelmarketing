"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import AbabelLogo from "@/components/ui/AbabelLogo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const atHeroTop = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className="sticky top-0 z-50 transition-all duration-300"
        style={{
          background: "rgba(255,253,248,0.96)",
          backdropFilter: atHeroTop ? "blur(18px)" : "blur(24px)",
          borderBottom: atHeroTop ? "1px solid rgba(201,168,76,0.28)" : "1px solid rgba(201,168,76,0.28)",
          boxShadow: atHeroTop ? "0 8px 24px rgba(26,26,46,0.06)" : "0 12px 34px rgba(26,26,46,0.08)",
        }}
      >
        <div className={`container-custom flex items-center justify-between transition-all duration-300 lg:grid lg:grid-cols-[1fr_auto_1fr] ${scrolled ? "h-16" : "h-[74px]"}`}>
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2.5 lg:justify-self-start">
            <AbabelLogo size={scrolled ? 36 : 39} color="#C9A84C" />
            <div>
              <div
                className="text-[18px] font-extrabold leading-none tracking-[0.2em] text-[#C9A84C]"
                style={{ fontFamily: "Cormorant Garamond, serif" }}
              >
                ABABEEL
              </div>
              <div
                className="mt-0.5 text-[9px] font-bold uppercase leading-none tracking-[0.22em] transition-colors duration-300"
                style={{ color: "#263247" }}
              >
                Marketing & Developers
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 lg:flex lg:justify-self-center">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group relative inline-flex h-10 items-center px-1 text-[13px] font-bold transition-all duration-200 hover:!text-[#C9A84C]"
                  style={{
                    color: isActive ? "#C9A84C" : "#394052",
                    fontFamily: "DM Sans, sans-serif",
                  }}
                >
                  {link.label}
                  <span
                    className="absolute bottom-1 left-1/2 h-0.5 -translate-x-1/2 rounded-full transition-all duration-300 group-hover:w-7"
                    style={{
                      background: "linear-gradient(90deg, transparent, #F2D98A, transparent)",
                      width: isActive ? "30px" : "0px",
                    }}
                  />
                </Link>
              );
            })}
          </div>

          {/* Right CTAs */}
          <div className="hidden items-center gap-2 lg:flex lg:justify-self-end">
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center rounded-md px-5 text-[13px] font-extrabold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_rgba(201,168,76,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/45"
              style={{
                background: "linear-gradient(135deg, #F2D98A 0%, #C9A84C 100%)",
                border: "1px solid rgba(138,106,22,0.32)",
                color: "#0B1628",
                fontFamily: "DM Sans, sans-serif",
                boxShadow: "0 12px 24px rgba(201,168,76,0.24), inset 0 1px 0 rgba(255,255,255,0.45)",
              }}
            >
              Enquire Now
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-full border border-[#C9A84C]/28 bg-[#FFFDF8]/72 p-2 text-[#0B1628] transition hover:bg-[#FFFDF8] hover:text-[#C9A84C] lg:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden flex flex-col"
            style={{ background: "linear-gradient(180deg, #FFFDF8 0%, #F8F2E7 100%)" }}
          >
            <div className="flex h-[74px] items-center justify-between border-b border-[rgba(201,168,76,0.25)] px-6">
              <div className="flex items-center gap-2">
                <AbabelLogo size={38} color="#C9A84C" />
                <span
                  className="text-[#C9A84C] font-bold text-xl tracking-[0.18em]"
                  style={{ fontFamily: "Cormorant Garamond, serif" }}
                >
                  ABABEEL
                </span>
              </div>
              <button onClick={() => setMenuOpen(false)} className="text-[#0B1628]">
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col gap-2 p-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-4 text-2xl border-b border-[rgba(255,255,255,0.05)] transition-colors"
                    style={{
                      fontFamily: "Cormorant Garamond, serif",
                      color: pathname === link.href ? "#C9A84C" : "#1A1A2E",
                    }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="mt-auto p-8 flex flex-col gap-3">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-md py-4 font-bold"
                style={{
                  background: "linear-gradient(135deg, #F2D98A 0%, #C9A84C 100%)",
                  color: "#0B1628",
                  boxShadow: "0 14px 28px rgba(201,168,76,0.24)",
                }}
                >
                Enquire Now
              </Link>
              <a
                href="tel:0937265553"
                className="flex items-center justify-center gap-2 rounded-md py-4 font-bold"
                style={{
                  background: "rgba(255,255,255,0.74)",
                  border: "1px solid rgba(201,168,76,0.45)",
                  color: "#8A6A16",
                }}
              >
                <Phone size={18} /> Call Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
