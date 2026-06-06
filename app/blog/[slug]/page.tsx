import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { blogPosts, getBlogPost } from "@/lib/data/blog-posts";
import PageWrapper from "@/components/layout/PageWrapper";
import GoldDivider from "@/components/ui/GoldDivider";
import { Clock, Calendar, ArrowLeft, Share2 } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt, openGraph: { images: [post.image] } };
}

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <PageWrapper>
      {/* Hero — cinematic with image */}
      <section className="relative h-[55vh] min-h-[380px] overflow-hidden flex items-end"
        style={{ background: "linear-gradient(180deg, #0D1E38 0%, #0B1628 100%)" }}>
        <Image src={post.image} alt={post.title} fill className="object-cover" sizes="100vw" priority style={{ opacity: 0.32 }} />
        {/* Radial vignette — no harsh solid sides */}
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, rgba(11,22,40,0.1) 0%, rgba(11,22,40,0.55) 65%, rgba(11,22,40,0.88) 100%)" }} />
        <div className="absolute bottom-0 left-0 right-0 h-2/3" style={{ background: "linear-gradient(180deg, transparent 0%, rgba(11,22,40,0.95) 100%)" }} />
        {/* Gold top border */}
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #C9A84C 30%, #C9A84C 70%, transparent)" }} />
        {/* Corner brackets */}
        <div className="absolute top-8 left-8 w-16 h-16" style={{ borderTop: "1px solid rgba(201,168,76,0.4)", borderLeft: "1px solid rgba(201,168,76,0.4)" }} />
        <div className="absolute top-8 right-8 w-16 h-16" style={{ borderTop: "1px solid rgba(201,168,76,0.4)", borderRight: "1px solid rgba(201,168,76,0.4)" }} />
        {/* Gold glow */}
        <div className="absolute top-0 right-0 w-80 h-80 pointer-events-none" style={{ background: "radial-gradient(ellipse at top right, rgba(201,168,76,0.1) 0%, transparent 65%)" }} />

        <div className="container-custom relative z-10 pb-14 max-w-4xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-6 bg-[#C9A84C]" />
            <span className="text-[10px] font-medium uppercase tracking-[0.3em]" style={{ color: "#C9A84C" }}>{post.category}</span>
          </div>
          <h1 className="text-[32px] sm:text-[52px] text-white font-light max-w-3xl" style={{ fontFamily: "Cormorant Garamond, serif", letterSpacing: "-0.02em", lineHeight: 1.1 }}>
            {post.title}
          </h1>
        </div>
      </section>

      <GoldDivider />

      {/* Article body — light */}
      <section className="section-pad" style={{ background: "#FFFFFF" }}>
        <div className="container-custom max-w-3xl">
          {/* Meta bar */}
          <div className="flex items-center justify-between mb-10 pb-6" style={{ borderBottom: "1px solid #EDE8DF" }}>
            <div className="flex items-center gap-5 text-sm">
              <div>
                <div className="font-medium text-sm" style={{ color: "#1A1A2E" }}>{post.author}</div>
                <div className="text-xs" style={{ color: "#8B96A8" }}>{post.authorTitle}</div>
              </div>
              <span className="flex items-center gap-1 text-xs" style={{ color: "#8B96A8" }}><Calendar size={12} />{post.date}</span>
              <span className="flex items-center gap-1 text-xs" style={{ color: "#8B96A8" }}><Clock size={12} />{post.readTime}</span>
            </div>
            <button className="flex items-center gap-1.5 text-xs hover:text-[#C9A84C] transition-colors" style={{ color: "#8B96A8" }}>
              <Share2 size={13} /> Share
            </button>
          </div>

          {/* Content */}
          <div className="text-[#5A6478] leading-relaxed">
            {post.content.trim().split("\n\n").map((block, i) => {
              if (block.startsWith("## ")) {
                return (
                  <h2 key={i} className="text-[28px] font-light mt-10 mb-4" style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E", letterSpacing: "-0.01em" }}>
                    {block.slice(3)}
                  </h2>
                );
              }
              if (block.startsWith("| ")) {
                const rows = block.trim().split("\n").filter(r => !r.match(/^\|[-| ]+\|$/));
                return (
                  <div key={i} className="overflow-x-auto mb-6 rounded-sm" style={{ border: "1px solid #EDE8DF" }}>
                    <table className="w-full text-sm">
                      <tbody>
                        {rows.map((row, ri) => (
                          <tr key={ri} style={{ borderBottom: "1px solid #EDE8DF", background: ri === 0 ? "#F9F7F3" : ri % 2 === 0 ? "#FDFAF4" : "#FFFFFF" }}>
                            {row.split("|").filter((_, ci) => ci > 0 && ci < row.split("|").length - 1).map((cell, ci) => (
                              <td key={ci} className={`px-4 py-2.5 ${ri === 0 ? "font-semibold text-[#1A1A2E]" : ""}`}>{cell.trim()}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }
              const parts = block.split(/\*\*(.*?)\*\*/g);
              return (
                <p key={i} className="mb-4 text-[15px] leading-[1.8]">
                  {parts.map((part, pi) => pi % 2 === 1 ? <strong key={pi} className="font-semibold" style={{ color: "#1A1A2E" }}>{part}</strong> : part)}
                </p>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-14 p-8 rounded-sm relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #0D1E38 0%, #0B1628 100%)", border: "1px solid rgba(201,168,76,0.2)" }}>
            <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: "linear-gradient(90deg, #C9A84C, rgba(201,168,76,0.2))" }} />
            <div className="absolute top-4 right-4 w-12 h-12" style={{ borderTop: "1px solid rgba(201,168,76,0.3)", borderRight: "1px solid rgba(201,168,76,0.3)" }} />
            <h3 className="text-[26px] font-light mb-2" style={{ fontFamily: "Cormorant Garamond, serif", color: "#FFFFFF" }}>Ready to Invest?</h3>
            <p className="text-sm mb-6" style={{ color: "#8B9BB4" }}>Explore available plots in Merry Land and Subhan Smart City.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/projects/merry-land" className="px-6 py-2.5 rounded-sm text-sm font-semibold" style={{ background: "#C9A84C", color: "#0B1628" }}>Merry Land</Link>
              <Link href="/projects/subhan-smart-city" className="px-6 py-2.5 rounded-sm text-sm font-medium" style={{ border: "1px solid rgba(201,168,76,0.4)", color: "#C9A84C" }}>Subhan Smart City</Link>
            </div>
          </div>

          <div className="mt-8">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm hover:text-[#C9A84C] transition-colors" style={{ color: "#8B96A8" }}>
              <ArrowLeft size={14} /> Back to Blog
            </Link>
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* Related posts */}
      <section className="section-pad" style={{ background: "#F9F7F3" }}>
        <div className="container-custom">
          <div className="flex items-center gap-3 mb-8">
            <span className="h-px w-8 bg-[#C9A84C]" />
            <span className="text-[10px] font-medium uppercase tracking-[0.3em]" style={{ color: "#C9A84C" }}>More Articles</span>
          </div>
          <h2 className="text-[32px] font-light mb-8" style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E" }}>Related Posts</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {related.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex gap-4 items-start p-5 rounded-sm bg-white"
                style={{ border: "1px solid #EDE8DF", boxShadow: "0 2px 10px rgba(26,26,46,0.04)" }}>
                <div className="relative w-24 h-20 rounded-sm overflow-hidden shrink-0">
                  <Image src={p.image} alt={p.title} fill className="object-cover" sizes="96px" />
                </div>
                <div>
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em]" style={{ color: "#C9A84C" }}>{p.category}</span>
                  <h3 className="font-light mt-1 group-hover:text-[#C9A84C] transition-colors text-[17px]"
                    style={{ fontFamily: "Cormorant Garamond, serif", color: "#1A1A2E" }}>
                    {p.title}
                  </h3>
                  <span className="text-xs" style={{ color: "#8B96A8" }}>{p.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
