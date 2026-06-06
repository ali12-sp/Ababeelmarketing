"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import GoldDivider from "@/components/ui/GoldDivider";
import PageHero from "@/components/layout/PageHero";

const allImages = [
  { src: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80", category: "Merry Land" },
  { src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80", category: "Merry Land" },
  { src: "https://images.unsplash.com/photo-1582407947304-fd86f28f3861?w=800&q=80", category: "Subhan Smart City" },
  { src: "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=800&q=80", category: "Merry Land" },
  { src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80", category: "Subhan Smart City" },
  { src: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80", category: "Subhan Smart City" },
  { src: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80", category: "Merry Land" },
  { src: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800&q=80", category: "Events" },
  { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80", category: "Merry Land" },
  { src: "https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?w=800&q=80", category: "Subhan Smart City" },
  { src: "https://images.unsplash.com/photo-1469022563428-aa04fef9f5a2?w=800&q=80", category: "Events" },
  { src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80", category: "Subhan Smart City" },
];

const filters = ["All", "Merry Land", "Subhan Smart City", "Events"];

export default function GalleryClient() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const filtered = activeFilter === "All" ? allImages : allImages.filter(img => img.category === activeFilter);

  return (
    <>
      <PageHero
        label="Media"
        title={<>Project <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Gallery</span></>}
        subtitle="A visual journey through Merry Land and Subhan Smart City."
        image="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
      />

      <GoldDivider />

      <section className="section-pad" style={{ background: "#F9F7F3" }}>
        <div className="container-custom">
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {filters.map((f) => (
              <button key={f} onClick={() => setActiveFilter(f)}
                className="px-7 py-2.5 rounded-sm text-sm font-medium transition-all duration-200"
                style={activeFilter === f
                  ? { background: "#C9A84C", color: "#0B1628", boxShadow: "0 4px 14px rgba(201,168,76,0.3)" }
                  : { border: "1px solid #E5E0D8", color: "#5A6478", background: "#FFFFFF" }}>
                {f}
              </button>
            ))}
          </div>

          <div className="masonry-grid">
            <AnimatePresence>
              {filtered.map((img, i) => (
                <motion.button key={img.src} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  onClick={() => setLightboxIndex(i)}
                  className="w-full rounded-sm overflow-hidden group focus:outline-none bg-white"
                  style={{ border: "1px solid #EDE8DF", boxShadow: "0 3px 12px rgba(26,26,46,0.07)" }}>
                  <div className="relative">
                    <Image src={img.src} alt={img.category} width={600} height={400}
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                      <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity px-4 py-2 rounded-sm"
                        style={{ background: "rgba(201,168,76,0.9)", color: "#0B1628" }}>
                        {img.category}
                      </span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/96 flex items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}>
            <button className="absolute top-5 right-5 text-white hover:text-[#C9A84C] transition-colors" onClick={() => setLightboxIndex(null)}><X size={28} /></button>
            <button className="absolute left-5 text-white hover:text-[#C9A84C] transition-colors p-2"
              onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length); }}>
              <ChevronLeft size={36} />
            </button>
            <div className="relative w-full max-w-5xl aspect-video" onClick={(e) => e.stopPropagation()}>
              <Image src={filtered[lightboxIndex].src} alt="" fill className="object-contain" sizes="100vw" />
            </div>
            <button className="absolute right-5 text-white hover:text-[#C9A84C] transition-colors p-2"
              onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex + 1) % filtered.length); }}>
              <ChevronRight size={36} />
            </button>
            <div className="absolute bottom-6 text-xs uppercase tracking-widest" style={{ color: "#8B9BB4" }}>
              {filtered[lightboxIndex].category} &nbsp;·&nbsp; {lightboxIndex + 1} / {filtered.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
