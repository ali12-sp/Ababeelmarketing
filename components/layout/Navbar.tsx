"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import AbabelLogo from "@/components/ui/AbabelLogo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? "rgba(255,255,255,0.97)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid #EDE8DF" : "none",
          boxShadow: scrolled ? "0 2px 24px rgba(26,26,46,0.07)" : "none",
        }}
      >
        <div className="container-custom flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <AbabelLogo size={44} color="#C9A84C" />
            <div>
              <div
                className="text-[#C9A84C] font-bold leading-none tracking-[0.18em] text-[18px]"
                style={{ fontFamily: "Cormorant Garamond, serif" }}
              >
                ABABEEL
              </div>
              <div
                className="text-[9px] tracking-[0.22em] uppercase leading-none mt-0.5 font-light transition-colors duration-500"
                style={{ color: scrolled ? "#5A6478" : "#CBD5E1" }}
              >
                Marketing & Developers
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative text-sm font-medium transition-colors duration-200 group hover:!text-[#C9A84C]"
                  style={{
                    color: isActive ? "#C9A84C" : scrolled ? "#5A6478" : "#CBD5E1",
                    fontFamily: "DM Sans, sans-serif",
                  }}
                >
                  {link.label}
                  <span
                    className="absolute -bottom-1 left-0 h-px transition-all duration-300 group-hover:w-full"
                    style={{
                      background: "#C9A84C",
                      width: isActive ? "100%" : "0%",
                    }}
                  />
                </Link>
              );
            })}
          </div>

          {/* Right CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923001234567"}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-sm text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: "#25D366",
                color: "white",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              <MessageCircle size={15} />
              WhatsApp
            </a>
            <Link
              href="/contact"
              className="flex items-center gap-2 px-4 py-2 rounded-sm text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:bg-[rgba(201,168,76,0.1)]"
              style={{
                border: "1px solid #C9A84C",
                color: "#C9A84C",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              Enquire Now
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-[#C9A84C]"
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
            style={{ background: "linear-gradient(180deg, #0D1E38 0%, #0B1628 100%)" }}
          >
            <div className="flex items-center justify-between h-20 px-6 border-b border-[rgba(201,168,76,0.15)]">
              <div className="flex items-center gap-2">
                <AbabelLogo size={38} color="#C9A84C" />
                <span
                  className="text-[#C9A84C] font-bold text-xl tracking-[0.18em]"
                  style={{ fontFamily: "Cormorant Garamond, serif" }}
                >
                  ABABEEL
                </span>
              </div>
              <button onClick={() => setMenuOpen(false)} className="text-[#C9A84C]">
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
                    className="block py-4 text-2xl border-b border-[rgba(255,255,255,0.05)] transition-colors"
                    style={{
                      fontFamily: "Cormorant Garamond, serif",
                      color: pathname === link.href ? "#C9A84C" : "#F5F0E8",
                    }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="mt-auto p-8 flex flex-col gap-3">
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923001234567"}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-4 rounded-sm font-medium"
                style={{ background: "#25D366", color: "white" }}
              >
                <MessageCircle size={18} /> WhatsApp Us
              </a>
              <a
                href={`tel:${process.env.NEXT_PUBLIC_PHONE_NUMBER || "+923001234567"}`}
                className="flex items-center justify-center gap-2 py-4 rounded-sm font-medium"
                style={{ border: "1px solid #C9A84C", color: "#C9A84C" }}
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
