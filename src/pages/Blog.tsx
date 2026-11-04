import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { Seo, useI18n } from "@/i18n";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  cover_image: string | null;
  published_at: string | null;
  created_at: string;
}

const Blog = () => {
  const { t, to, dateLocale } = useI18n();
  const b = t.blog;
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("blog_posts")
      .select("id, title, slug, excerpt, cover_image, published_at, created_at")
      .eq("published", true)
      .order("published_at", { ascending: false })
      .then(({ data }) => {
        if (data) setPosts(data);
        setLoading(false);
      });
  }, []);

  const fmtDate = (iso: string | null) => {
    if (!iso) return "";
    return new Date(iso).toLocaleDateString(dateLocale, {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-background text-tx font-body">
      <Seo title={b.title} description={b.description} path="/blog" ogDescription={b.ogDescription} />

      <SiteNav />

      {/* HERO */}
      <section className="px-6 md:px-12 pt-40 pb-16 border-b border-border text-center">
        <p className="text-[11.5px] tracking-[4px] uppercase text-txf mb-6">
          {b.eyebrow}
        </p>
        <h1
          className="font-serif-display font-light leading-[0.95] tracking-tight mb-6"
          style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)" }}
        >
          {b.heading} <em className="italic text-gold">{b.headingAccent}</em>
        </h1>
        <div className="w-[60px] h-px bg-border mx-auto mb-7" />
        <p className="text-[13px] md:text-[14px] tracking-wide text-txm leading-[1.9] max-w-[560px] mx-auto">
          {b.intro}
        </p>
      </section>

      {/* POSTS GRID */}
      <section className="px-6 md:px-12 py-16 md:py-24 max-w-6xl mx-auto">
        {loading ? (
          <p className="text-txf text-[11px] tracking-[3px] uppercase text-center py-20">
            {t.common.loading}
          </p>
        ) : posts.length === 0 ? (
          <p className="text-txf text-[11px] tracking-[3px] uppercase text-center py-20">
            {b.empty}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px border border-border">
            {posts.map((post) => (
              <Link
                key={post.id}
                to={to(`/blog/${post.slug}`)}
                className="group flex flex-col p-7 md:p-8 border-border hover:bg-bgh transition-colors"
              >
                {post.cover_image && (
                  <div className="w-full aspect-video overflow-hidden mb-5">
                    <img
                      src={post.cover_image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                )}
                <p className="text-[10.5px] tracking-[2.5px] uppercase text-txf mb-3">
                  {fmtDate(post.published_at || post.created_at)}
                </p>
                <h2 className="font-serif-display text-xl font-medium text-tx leading-[1.3] mb-3 group-hover:text-gold transition-colors">
                  {post.title}
                </h2>
                <p className="text-[12px] text-txm leading-[1.9] flex-1">
                  {post.excerpt}
                </p>
                <span className="mt-5 text-[11.5px] tracking-[2px] uppercase text-gold">
                  {b.read}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <SiteFooter />
    </div>
  );
};

export default Blog;
