import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { openHireModal } from "@/components/HireModal";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string | null;
  published_at: string | null;
}

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    supabase
      .from("blog_posts")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle()
      .then(({ data }) => {
        if (!data) {
          navigate("/blog", { replace: true });
        } else {
          setPost(data);
        }
        setLoading(false);
      });
  }, [slug, navigate]);

  const fmtDate = (iso: string | null) => {
    if (!iso) return "";
    return new Date(iso).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-txf text-[11.5px] tracking-[3px] uppercase">Loading…</p>
      </div>
    );
  }

  if (!post) return null;

  const canonicalUrl = `https://ibrahimkholilullah.com/blog/${post.slug}`;
  // Titles that already contain the name don't need it appended again.
  const seoTitle = /ibrahim|ইব্রাহিম/i.test(post.title) ? post.title : `${post.title} | Ibrahim Kholilullah`;

  return (
    <div className="min-h-screen bg-background text-tx font-body">
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={post.excerpt} />
        <link rel="canonical" href={canonicalUrl} />
        <meta name="author" content="Ibrahim Kholilullah" />

        {/* Open Graph */}
        <meta property="og:type" content="article" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={post.excerpt} />
        {post.cover_image && (
          <meta property="og:image" content={post.cover_image} />
        )}

        {/* Article schema — helps Google Feature Snippets */}
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": post.title,
          "description": post.excerpt,
          "image": post.cover_image ?? "https://ibrahimkholilullah.com/logo-white.png",
          "author": {
            "@type": "Person",
            "name": "Ibrahim Kholilullah",
            "alternateName": ["Ibrahim Khalilullah", "ইব্রাহিম খলিলুল্লাহ"],
            "url": "https://ibrahimkholilullah.com"
          },
          "publisher": {
            "@type": "Person",
            "name": "Ibrahim Kholilullah",
            "url": "https://ibrahimkholilullah.com"
          },
          "datePublished": post.published_at,
          "url": canonicalUrl
        })}</script>
      </Helmet>

      <SiteNav />

      {/* HERO */}
      <section className="px-6 md:px-12 pt-40 pb-12 border-b border-border max-w-4xl mx-auto">
        <Link
          to="/blog"
          className="inline-block text-[10.5px] tracking-[3px] uppercase text-txf hover:text-gold mb-8 transition-colors"
        >
          ← Back to Blog
        </Link>
        <p className="text-[10.5px] tracking-[3px] uppercase text-txf mb-5">
          {fmtDate(post.published_at)} &nbsp;·&nbsp; Ibrahim Kholilullah
        </p>
        <h1
          className="font-serif-display font-light leading-[1.05] tracking-tight mb-6"
          style={{ fontSize: "clamp(2rem, 5vw, 3.8rem)" }}
        >
          {post.title}
        </h1>
        <p className="text-[14px] text-txm leading-[1.9] max-w-[680px]">
          {post.excerpt}
        </p>
      </section>

      {/* COVER IMAGE */}
      {post.cover_image && (
        <div className="max-w-4xl mx-auto px-6 md:px-12 py-10">
          <img
            src={post.cover_image}
            alt={post.title}
            className="w-full aspect-video object-cover rounded-2xl border border-border"
          />
        </div>
      )}

      {/* CONTENT */}
      <article
        className="article-body px-6 md:px-12 py-12 md:py-16 max-w-[760px] mx-auto"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* AUTHOR BIO */}
      <section className="px-6 md:px-12 py-12 border-t border-border max-w-4xl mx-auto">
        <div className="flex items-start gap-5 p-7 border border-border bg-bgc">
          <img
            src="/logo-white.png"
            alt="Ibrahim Kholilullah"
            className="w-12 h-12 object-contain shrink-0"
          />
          <div>
            <p className="text-[11.5px] tracking-[2px] uppercase text-txf mb-1">Written by</p>
            <p className="font-serif-display text-lg text-tx mb-1">Ibrahim Kholilullah</p>
            <p className="text-[12px] text-txm leading-[1.8]">
              Custom web developer and UI/UX designer in Dhaka, Bangladesh — building fast websites,
              web apps, admin dashboards and e-commerce systems with React, Next.js and Node.js.
            </p>
            <a
              href="https://wa.me/8801758891503?text=Hi%20Ibrahim%2C%20I%20read%20your%20blog%20and%20would%20like%20to%20talk%20about%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-[11.5px] tracking-[2px] uppercase text-gold hover:opacity-70 transition-opacity"
            >
              Chat on WhatsApp →
            </a>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
};

export default BlogPost;
