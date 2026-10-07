import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Logo from "@/components/Logo";
import { NavSocialButtons } from "@/components/NavSocialButtons";
import { openHireModal } from "@/components/HireModal";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  cover_image: string | null;
  published_at: string | null;
}

const Blog = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("blog_posts")
      .select("id, title, slug, excerpt, cover_image, published_at")
      .eq("published", true)
      .order("published_at", { ascending: false })
      .then(({ data }) => {
        if (data) setPosts(data);
        setLoading(false);
      });
  }, []);

  const fmtDate = (iso: string | null) => {
    if (!iso) return "";
    return new Date(iso).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-background text-tx font-body">
      <Helmet>
        <title>Blog — Ibrahim Kholilullah | Web Design & Creative Tips</title>
        <meta
          name="description"
          content="Articles by Ibrahim Kholilullah on web design, development, Meta Ads, and growing a business online — from Dhaka, Bangladesh."
        />
        <link rel="canonical" href="https://ibrahimkholilullah.com/blog" />
        <meta property="og:url" content="https://ibrahimkholilullah.com/blog" />
        <meta property="og:title" content="Blog — Ibrahim Kholilullah" />
        <meta
          property="og:description"
          content="Articles on web design, development, Meta Ads, and growing a business online."
        />
      </Helmet>

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/90 border-b border-border">
        <div className="flex items-center justify-between px-6 md:px-12 py-5">
          <Logo to="/" />
          <ul className="hidden md:flex gap-10 list-none">
            {[
              { l: "Home", h: "/" },
              { l: "About", h: "/about" },
              { l: "Services", h: "/services" },
              { l: "Projects", h: "/projects" },
              { l: "Blog", h: "/blog" },
            ].map((i) => (
              <li key={i.l}>
                <Link
                  to={i.h}
                  className={`text-[11.5px] tracking-[2.5px] uppercase font-medium transition-colors ${
                    i.h === "/blog" ? "text-gold" : "text-txm hover:text-gold"
                  }`}
                >
                  {i.l}
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden md:flex items-center gap-3">
            <NavSocialButtons />
            <button
              type="button"
              onClick={openHireModal}
              className="px-5 py-2 border border-border text-[11.5px] tracking-[2px] uppercase font-semibold text-txm hover:border-[hsl(var(--gold))] hover:text-gold transition-all cursor-pointer"
            >
              Hire Me
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="px-6 md:px-12 pt-40 pb-16 border-b border-border text-center">
        <p className="text-[11.5px] tracking-[4px] uppercase text-txf mb-6">
          Dhaka, Bangladesh &nbsp;·&nbsp; Ibrahim Kholilullah
        </p>
        <h1
          className="font-serif-display font-light leading-[0.95] tracking-tight mb-6"
          style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)" }}
        >
          The <em className="italic text-gold">Blog</em>
        </h1>
        <div className="w-[60px] h-px bg-border mx-auto mb-7" />
        <p className="text-[13px] md:text-[14px] tracking-wide text-txm leading-[1.9] max-w-[560px] mx-auto">
          Articles on web design, development, Meta Ads, and building a creative
          practice in Dhaka — by Ibrahim Kholilullah (also known as Ibrahim Khalilullah).
        </p>
      </section>

      {/* POSTS GRID */}
      <section className="px-6 md:px-12 py-16 md:py-24 max-w-6xl mx-auto">
        {loading ? (
          <p className="text-txf text-[11px] tracking-[3px] uppercase text-center py-20">
            Loading…
          </p>
        ) : posts.length === 0 ? (
          <p className="text-txf text-[11px] tracking-[3px] uppercase text-center py-20">
            No posts yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px border border-border">
            {posts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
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
                  {fmtDate(post.published_at)}
                </p>
                <h2 className="font-serif-display text-xl font-light text-tx leading-[1.3] mb-3 group-hover:text-gold transition-colors">
                  {post.title}
                </h2>
                <p className="text-[12px] text-txm leading-[1.9] flex-1">
                  {post.excerpt}
                </p>
                <span className="mt-5 text-[11.5px] tracking-[2px] uppercase text-gold">
                  Read →
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer className="px-6 md:px-12 py-7 flex flex-col md:flex-row gap-2 justify-between items-center border-t border-border text-center">
        <span className="font-serif-display text-base font-light text-txf">
          Ibrahim Kholilullah &nbsp;·&nbsp; Studio
        </span>
        <span className="text-[11.5px] tracking-[2px] uppercase text-txf">
          Dhaka &nbsp;·&nbsp; Bangladesh &nbsp;·&nbsp; {new Date().getFullYear()}
        </span>
      </footer>
    </div>
  );
};

export default Blog;
