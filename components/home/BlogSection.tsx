"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";
import { getLimitedBlogs } from "@/app/actions/blogs.actions";
import { format } from "date-fns";
import { LazySwiper } from "@/components/LazySwiper";

export interface BlogCardItem {
  id: string;
  slug: string;
  title: string;
  image?: string | null;
  createdAt: Date | string;
  excerpt: string;
}

const stripHtmlExcerpt = (html?: string | null) =>
  (html || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 180);

export const BlogSection = ({
  initialBlogs,
}: {
  initialBlogs?: BlogCardItem[];
} = {}) => {
  const [blogs, setBlogs] = useState<BlogCardItem[]>(initialBlogs || []);
  const [loading, setLoading] = useState(!initialBlogs);

  useEffect(() => {
    if (initialBlogs) return;
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const { data, success } = await getLimitedBlogs(5);
        if (success && data) {
          setBlogs(
            data.map((b) => ({
              id: b.id,
              slug: b.slug,
              title: b.title,
              image: b.image,
              createdAt: b.createdAt,
              excerpt: stripHtmlExcerpt(b.content || b.description),
            }))
          );
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, [initialBlogs]);

  return (
    <section className="py-10 md:py-16 bg-muted overflow-hidden">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <span className="text-secondary font-medium text-sm uppercase tracking-wider">
            Blog
          </span>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mt-2 mb-4">
            Travel Stories &amp; Tips
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get inspired with travel stories, insider tips, and wildlife
            insights from our expert guides and fellow travelers.
          </p>
        </div>

        {/* Blog Slider (5 Articles, Smooth Autoplay, No Dots, No Arrows) */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <BlogSkeleton />
          </div>
        ) : (
          <LazySwiper
            autoplayDelay={4500}
            spaceBetween={24}
            className="items-stretch"
            slideClassName="!h-auto pb-2"
            fallbackGridClassName="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 [&>*:nth-child(n+2)]:hidden md:[&>*:nth-child(n+2)]:block md:[&>*:nth-child(n+3)]:hidden lg:[&>*:nth-child(n+3)]:block lg:[&>*:nth-child(n+4)]:hidden"
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            slides={blogs.map((post, index) => (
              <Link
                key={post.id || post.slug || index}
                href={`/blog/${post.slug}`}
                className="bg-card rounded-2xl overflow-hidden transition-all duration-300 group flex flex-col h-full border border-border/40"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden shrink-0">
                  <Image
                    src={post.image || "/assets/sundarban-tiger.jpeg"}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    quality={75}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <Calendar className="w-4 h-4" />
                      {format(new Date(post.createdAt), "MMM dd, yyyy")}
                    </div>
                    <h3 className="text-base md:text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-secondary font-medium group-hover:gap-3 transition-all mt-auto pt-2">
                    Read More <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          />
        )}

        {/* View All CTA */}
        <div className="text-center mt-8 md:mt-12">
          <Button variant="hero" size="lg" asChild>
            <Link href="/blog">View All Articles</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export const BlogSkeleton = () => {
  return (
    <>
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="bg-card rounded-2xl overflow-hidden shadow-soft border border-slate-100 animate-pulse"
        >
          <div className="relative h-48 bg-slate-300/70" />
          <div className="p-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded-full bg-slate-200" />
              <div className="h-3 w-24 bg-slate-200 rounded" />
            </div>
            <div className="space-y-2 mb-4">
              <div className="h-5 w-full bg-slate-300/50 rounded" />
              <div className="h-5 w-2/3 bg-slate-300/50 rounded" />
            </div>
            <div className="space-y-2 mb-6">
              <div className="h-3 w-full bg-slate-200 rounded" />
              <div className="h-3 w-5/6 bg-slate-200 rounded" />
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-20 bg-slate-200 rounded" />
              <div className="h-3 w-4 bg-slate-200 rounded" />
            </div>
          </div>
        </div>
      ))}
    </>
  );
};
