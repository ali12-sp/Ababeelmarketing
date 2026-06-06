"use client";
import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/lib/data/blog-posts";
import GoldDivider from "@/components/ui/GoldDivider";
import PageHero from "@/components/layout/PageHero";
import { ArrowRight, Clock, Calendar } from "lucide-react";

export default function BlogClient() {
  const [featured, ...rest] = blogPosts;
  return (
    <>
      <PageHero
        label="Insights"
        title={<>Real Estate <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Blog</span></>}
        subtitle="Market news, investment tips, and guides for Pakistani property buyers."
        image="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&q=80"
      />

      <GoldDivider />

      <section className="section-pad" style={{ background: "#F9F7F3" }}>
        <div className="container-custom">
          {/* Featured */}
          <Link href={`/blog/${featured.slug}`} className="group block mb-10">
            <div className="grid lg:grid-cols-2 gap-0 rounded-sm overflow-hidden bg-white"
              style={{ border: "1px solid #EDE8DF", boxShadow: "0 8px 36px rgba(26,26,46,0.09)" }}>
              <div className="relative h-64 lg:h-80 overflow-hidden">
                <Image src={featured.image} alt={featured.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(11,22,40,0.2), transparent)" }} />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1.5 rounded-sm text-xs font-semibold" style={{ background: "#C9A84C", color: "#0B1628" }}>
                    {featured.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4 w-10 h-10"
                  style={{ borderTop: "1.5px solid rgba(201,168,76,0.6)", borderRight: "1.5px solid rgba(201,168,76,0.6)" }} />
              </div>
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-3">
                  <span className="h-px w-6 bg-[#C9A84C]" />
                  <span className="text-[10px] font-medium uppercase tracking-[0.25em]" style={{ color: "#C9A84C" }}>Featured Article</span>
                </div>
                <h2 className="text-[28px] font-light mb-4 group-hover:text-[#C9A84C] transition-colors duration-200"
                  style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E", letterSpacing: "-0.01em" }}>
                  {featured.title}
                </h2>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "#5A6478" }}>{featured.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs" style={{ color: "#8B96A8" }}>
                    <span className="flex items-center gap-1"><Calendar size={11} />{featured.date}</span>
                    <span className="flex items-center gap-1"><Clock size={11} />{featured.readTime}</span>
                  </div>
                  <span className="flex items-center gap-1.5 text-sm font-medium group-hover:gap-3 transition-all duration-200" style={{ color: "#C9A84C" }}>
                    Read <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </div>
          </Link>

          {/* Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {rest.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}
                className="group block rounded-sm overflow-hidden bg-white"
                style={{ border: "1px solid #EDE8DF", boxShadow: "0 4px 18px rgba(26,26,46,0.06)" }}>
                <div className="relative h-52 overflow-hidden">
                  <Image src={post.image} alt={post.title} fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw" />
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1.5 rounded-sm text-xs font-semibold" style={{ background: "#C9A84C", color: "#0B1628" }}>
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="h-px mb-4" style={{ background: "rgba(201,168,76,0.2)" }} />
                  <h3 className="text-xl font-light mb-3 group-hover:text-[#C9A84C] transition-colors"
                    style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E" }}>
                    {post.title}
                  </h3>
                  <p className="text-sm mb-4 line-clamp-2" style={{ color: "#5A6478" }}>{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs" style={{ color: "#8B96A8" }}>
                    <span className="flex items-center gap-1"><Calendar size={11} />{post.date}</span>
                    <span className="flex items-center gap-1"><Clock size={11} />{post.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
