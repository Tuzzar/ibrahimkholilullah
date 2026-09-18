-- =============================================================================
-- FULL SUPABASE DATABASE SETUP FOR IBRAHIM KHOLILULLAH PORTFOLIO & BLOG
-- Copy & paste this entire script into your Supabase SQL Editor and click RUN.
-- =============================================================================

-- 1. ROLES & ADMIN PERMISSIONS
DO $$ BEGIN
  CREATE TYPE public.app_role AS ENUM ('admin', 'editor');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Helper function to check role
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path TO 'public'
AS $function$
  SELECT EXISTS(SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role);
$function$;

GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO anon, authenticated, service_role;
GRANT SELECT ON public.user_roles TO anon, authenticated;
GRANT ALL ON public.user_roles TO service_role;

DROP POLICY IF EXISTS "users read own roles" ON public.user_roles;
DROP POLICY IF EXISTS "admins insert roles" ON public.user_roles;
DROP POLICY IF EXISTS "admins update roles" ON public.user_roles;
DROP POLICY IF EXISTS "admins delete roles" ON public.user_roles;

CREATE POLICY "users read own roles" ON public.user_roles FOR SELECT TO anon, authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "admins insert roles" ON public.user_roles FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "admins update roles" ON public.user_roles FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "admins delete roles" ON public.user_roles FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role));

-- Automatically make the FIRST signed-up user an Admin
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT EXISTS(SELECT 1 FROM public.user_roles WHERE role='admin') THEN
    INSERT INTO public.user_roles(user_id, role) VALUES (NEW.id, 'admin');
  END IF;
  RETURN NEW;
END;$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Updated_at trigger helper
CREATE OR REPLACE FUNCTION public.tg_set_updated_at()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END; $$;

-- 2. SITE CONTENT TABLE
CREATE TABLE IF NOT EXISTS public.site_content (
  key text PRIMARY KEY,
  value jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.site_content TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.site_content TO authenticated;
GRANT ALL ON public.site_content TO service_role;

DROP POLICY IF EXISTS "public read content" ON public.site_content;
DROP POLICY IF EXISTS "admin write content" ON public.site_content;

CREATE POLICY "public read content" ON public.site_content FOR SELECT USING (true);
CREATE POLICY "admin write content" ON public.site_content FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP TRIGGER IF EXISTS trg_site_content_updated ON public.site_content;
CREATE TRIGGER trg_site_content_updated BEFORE UPDATE ON public.site_content
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- 3. CONTACT INFO TABLE
CREATE TABLE IF NOT EXISTS public.contact_info (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label text NOT NULL,
  value text NOT NULL,
  href text,
  type text NOT NULL DEFAULT 'text',
  order_index int NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_info ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.contact_info TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.contact_info TO authenticated;
GRANT ALL ON public.contact_info TO service_role;

DROP POLICY IF EXISTS "public read contact" ON public.contact_info;
DROP POLICY IF EXISTS "admin write contact" ON public.contact_info;

CREATE POLICY "public read contact" ON public.contact_info FOR SELECT USING (true);
CREATE POLICY "admin write contact" ON public.contact_info FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP TRIGGER IF EXISTS trg_contact_info_updated ON public.contact_info;
CREATE TRIGGER trg_contact_info_updated BEFORE UPDATE ON public.contact_info
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- 4. PROJECTS TABLE
CREATE TABLE IF NOT EXISTS public.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL,
  cover text NOT NULL,
  aspect text NOT NULL DEFAULT 'tall',
  live_url text,
  case_study_url text,
  order_index int NOT NULL DEFAULT 0,
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.projects TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.projects TO authenticated;
GRANT ALL ON public.projects TO service_role;

DROP POLICY IF EXISTS "public read published projects" ON public.projects;
DROP POLICY IF EXISTS "admin write projects" ON public.projects;

CREATE POLICY "public read published projects" ON public.projects FOR SELECT
  USING (published OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admin write projects" ON public.projects FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP TRIGGER IF EXISTS trg_projects_updated ON public.projects;
CREATE TRIGGER trg_projects_updated BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- 5. CONTACT MESSAGES TABLE
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
GRANT INSERT ON public.contact_messages TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.contact_messages TO authenticated;
GRANT ALL ON public.contact_messages TO service_role;

DROP POLICY IF EXISTS "anyone insert message" ON public.contact_messages;
DROP POLICY IF EXISTS "admin read messages" ON public.contact_messages;
DROP POLICY IF EXISTS "admin update messages" ON public.contact_messages;
DROP POLICY IF EXISTS "admin delete messages" ON public.contact_messages;

CREATE POLICY "anyone insert message" ON public.contact_messages FOR INSERT
  WITH CHECK (
    char_length(name) BETWEEN 1 AND 120
    AND char_length(email) BETWEEN 3 AND 255
    AND char_length(message) BETWEEN 1 AND 5000
  );

CREATE POLICY "admin read messages" ON public.contact_messages FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admin update messages" ON public.contact_messages FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admin delete messages" ON public.contact_messages FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- 6. STORAGE BUCKET FOR PROJECT COVERS
INSERT INTO storage.buckets (id, name, public)
VALUES ('project-covers', 'project-covers', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DROP POLICY IF EXISTS "public read covers" ON storage.objects;
DROP POLICY IF EXISTS "admin upload covers" ON storage.objects;
DROP POLICY IF EXISTS "admin update covers" ON storage.objects;
DROP POLICY IF EXISTS "admin delete covers" ON storage.objects;

CREATE POLICY "public read covers" ON storage.objects FOR SELECT
  USING (bucket_id = 'project-covers');
CREATE POLICY "admin upload covers" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'project-covers' AND public.has_role(auth.uid(),'admin'));
CREATE POLICY "admin update covers" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'project-covers' AND public.has_role(auth.uid(),'admin'));
CREATE POLICY "admin delete covers" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'project-covers' AND public.has_role(auth.uid(),'admin'));

-- 7. BLOG POSTS TABLE
CREATE TABLE IF NOT EXISTS public.blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  excerpt text NOT NULL,
  content text NOT NULL DEFAULT '',
  cover_image text,
  published boolean NOT NULL DEFAULT false,
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.blog_posts TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.blog_posts TO authenticated;
GRANT ALL ON public.blog_posts TO service_role;

DROP POLICY IF EXISTS "public read published posts" ON public.blog_posts;
DROP POLICY IF EXISTS "admin write posts" ON public.blog_posts;

CREATE POLICY "public read published posts"
  ON public.blog_posts FOR SELECT
  USING (published = true OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "admin write posts"
  ON public.blog_posts FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP TRIGGER IF EXISTS trg_blog_posts_updated ON public.blog_posts;
CREATE TRIGGER trg_blog_posts_updated
  BEFORE UPDATE ON public.blog_posts
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

-- Auto-set published_at when published flips to true
CREATE OR REPLACE FUNCTION public.tg_blog_set_published_at()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF NEW.published = true AND (OLD.published = false OR OLD.published IS NULL) THEN
    NEW.published_at = now();
  END IF;
  RETURN NEW;
END;$$;

DROP TRIGGER IF EXISTS trg_blog_published_at ON public.blog_posts;
CREATE TRIGGER trg_blog_published_at
  BEFORE UPDATE ON public.blog_posts
  FOR EACH ROW EXECUTE FUNCTION public.tg_blog_set_published_at();

-- 8. INITIAL SEED DATA (PROJECTS, CONTACT, 5 SEO BLOG POSTS)
INSERT INTO public.projects (title, category, cover, aspect, live_url, case_study_url, order_index) VALUES
('Aurelia Studio','WordPress','https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=900&q=80','tall','#','#',1),
('Northwind Coffee','E-commerce','https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=80','short','#','#',2),
('Lumen Architects','Landing Page','https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80','wide','#','#',3),
('Maison Noir','Portfolio','https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=900&q=80','tall','#','#',4),
('Vela Skincare','Custom','https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80','short','#','#',5)
ON CONFLICT DO NOTHING;

INSERT INTO public.contact_info (label, value, href, type, order_index) VALUES
('Email','contact@ibrahimkholilullah.com','mailto:contact@ibrahimkholilullah.com','email',1),
('WhatsApp','+8801758891503','https://wa.me/8801758891503','url',2),
('Instagram','@ibrahimkholilullah.official','https://instagram.com/ibrahimkholilullah.official','url',3),
('Facebook','Facebook Profile','https://facebook.com/ibrahimkholilullah','url',4),
('Location','Dhaka, Bangladesh',null,'text',5),
('Availability','Open for projects',null,'text',6)
ON CONFLICT DO NOTHING;

INSERT INTO public.blog_posts (title, slug, excerpt, content, published, published_at) VALUES
(
  'Ibrahim Kholilullah: The Web Designer Dhaka Businesses Trust',
  'ibrahim-kholilullah-web-designer-dhaka',
  'Meet Ibrahim Kholilullah — a multi-disciplinary creative from Dhaka who has built 18+ websites for businesses across Bangladesh and beyond.',
  '<h2>Who Is Ibrahim Kholilullah?</h2>
<p>Ibrahim Kholilullah (also known as Ibrahim Khalilullah) is a professional web designer and digital creative based in Dhaka, Bangladesh. With over 6 years of hands-on experience, Ibrahim has built websites, run Meta Ads campaigns, and designed brand identities for businesses ranging from small local shops to growing e-commerce brands.</p>

<h2>What Ibrahim Does</h2>
<ul>
<li><strong>Web Design &amp; Development</strong> — Pixel-perfect, fast, and mobile-responsive websites using WordPress, Elementor Pro, and modern frameworks.</li>
<li><strong>Meta Ads &amp; Marketing</strong> — Facebook and Instagram ad campaigns that convert.</li>
<li><strong>Calligraphy &amp; Acrylic Art</strong> — Hand-crafted lettering and typographic art for brands and interiors.</li>
<li><strong>Graphics &amp; Branding</strong> — Logo, social media visuals, and brand identity design.</li>
<li><strong>Photography &amp; Video</strong> — Product and portrait photography that tells a story.</li>
</ul>

<h2>Why Clients Choose Ibrahim</h2>
<p>Unlike agencies, Ibrahim works directly with every client — which means faster communication, cleaner execution, and real ownership of the work. He has completed 14+ projects and delivered 18+ live websites, each built with attention to detail, performance, and measurable results.</p>

<h2>Get in Touch</h2>
<p>If you are looking for a reliable web designer in Dhaka, reach Ibrahim at <a href="mailto:ibrahimkholilullah321@gmail.com">ibrahimkholilullah321@gmail.com</a> or on <a href="https://wa.me/8801758891503" target="_blank" rel="noopener">WhatsApp</a>.</p>',
  true,
  now()
),
(
  'ইব্রাহিম খলিলুল্লাহ — ঢাকার সেরা ওয়েব ডিজাইনার',
  'ibrahim-kholilullah-dhaka-web-designer-bangla',
  'ইব্রাহিম খলিলুল্লাহ একজন পেশাদার ওয়েব ডিজাইনার যিনি ঢাকা থেকে বাংলাদেশের শত শত ব্যবসাপ্রতিষ্ঠানকে অনলাইনে সাফল্য পেতে সাহায্য করছেন।',
  '<h2>ইব্রাহিম খলিলুল্লাহ কে?</h2>
<p>ইব্রাহিম খলিলুল্লাহ (Ibrahim Kholilullah বা Ibrahim Khalilullah নামেও পরিচিত) ঢাকার একজন পেশাদার ওয়েব ডিজাইনার ও ডিজিটাল ক্রিয়েটিভ। ৬ বছরেরও বেশি অভিজ্ঞতায় তিনি ১৮টির বেশি ওয়েবসাইট তৈরি করেছেন এবং বিভিন্ন ব্র্যান্ডের জন্য মেটা অ্যাডস পরিচালনা করেছেন।</p>

<h2>কী কী সেবা দেন ইব্রাহিম?</h2>
<ul>
<li><strong>ওয়েব ডিজাইন ও ডেভেলপমেন্ট</strong> — WordPress, Elementor Pro দিয়ে দ্রুত ও সুন্দর ওয়েবসাইট।</li>
<li><strong>ফেসবুক ও ইনস্টাগ্রাম বিজ্ঞাপন</strong> — কার্যকর Meta Ads ক্যাম্পেইন।</li>
<li><strong>ক্যালিগ্রাফি ও অ্যাক্রিলিক আর্ট</strong> — হাতে আঁকা ইসলামিক ও আধুনিক ক্যালিগ্রাফি।</li>
<li><strong>গ্রাফিক্স ডিজাইন</strong> — লোগো, সোশ্যাল মিডিয়া পোস্ট ও ব্র্যান্ড আইডেন্টিটি।</li>
<li><strong>ফটোগ্রাফি</strong> — পণ্য ও পোর্ট্রেট ফটোগ্রাফি।</li>
</ul>

<h2>যোগাযোগ করুন</h2>
<p>ইব্রাহিমের সাথে যোগাযোগ করতে ইমেইল করুন: <a href="mailto:ibrahimkholilullah321@gmail.com">ibrahimkholilullah321@gmail.com</a> অথবা <a href="https://wa.me/8801758891503" target="_blank" rel="noopener">WhatsApp-এ মেসেজ দিন</a>।</p>',
  true,
  now()
),
(
  'Ibrahim''s Guide: How to Build a Website That Gets Real Clients in Bangladesh',
  'how-to-build-website-get-clients-bangladesh',
  'A practical, honest guide from Ibrahim Kholilullah on what makes a business website actually work in the Bangladeshi market — and what most designers get wrong.',
  '<h2>Introduction</h2>
<p>I am Ibrahim Kholilullah, a web designer based in Dhaka. Over the last 6 years I have built websites for over 18 businesses in Bangladesh. In that time, I have noticed one thing: most business websites look decent but fail to convert visitors into customers.</p>
<p>Here is what I have learned.</p>

<h2>1. Speed Is More Important Than Looks</h2>
<p>Bangladeshi mobile users have limited data and patience. A beautiful website that takes 5 seconds to load loses more than 60% of its visitors. Always optimise images, use modern formats (WebP), and choose a fast host.</p>

<h2>2. WhatsApp Is Your Best CTA</h2>
<p>In Bangladesh, customers trust WhatsApp over contact forms. Every website I build includes a visible WhatsApp button. Conversion rates improve immediately.</p>

<h2>3. Bengali + English Content Works Best</h2>
<p>A bilingual website reaches both educated urban clients and tier-2 city customers. Do not write only in English if your target market speaks Bengali.</p>

<h2>4. Mobile First, Always</h2>
<p>Over 85% of Bangladeshi internet users browse on mobile. I design every layout on a 375px screen first and scale up to desktop — never the other way around.</p>

<h2>5. Social Proof Closes Deals</h2>
<p>Show real client work, real testimonials, and real results. A portfolio without real projects is just decoration.</p>

<h2>Work With Ibrahim</h2>
<p>Need a website built right? Contact Ibrahim Kholilullah at <a href="mailto:ibrahimkholilullah321@gmail.com">ibrahimkholilullah321@gmail.com</a>.</p>',
  true,
  now()
),
(
  'Ibrahim Kholilullah Portfolio: 18+ Websites Built Across Bangladesh',
  'ibrahim-kholilullah-portfolio-websites-bangladesh',
  'A look at the work of Ibrahim Kholilullah — web designer, calligraphy artist, and digital creative from Dhaka who has completed 18+ websites and 14+ client projects across Bangladesh.',
  '<h2>About the Portfolio</h2>
<p>Ibrahim Kholilullah (sometimes spelled Ibrahim Khalilullah) is a Dhaka-based creative who has been building websites, running ad campaigns, and creating visual identities since 2018. This page documents the scope and range of his work.</p>

<h2>Web Design Projects</h2>
<p>Ibrahim has worked across multiple categories:</p>
<ul>
<li><strong>WordPress &amp; Elementor Pro</strong> — Business sites, landing pages, and portfolios.</li>
<li><strong>E-Commerce</strong> — WooCommerce stores optimised for Bangladeshi payment gateways.</li>
<li><strong>Custom Designs</strong> — Bespoke layouts for brands that want to stand out.</li>
</ul>

<h2>Calligraphy &amp; Visual Art</h2>
<p>Beyond web design, Ibrahim is a practising calligraphy artist. His acrylic pieces and typographic art have been commissioned for both corporate interiors and personal gifts. This cross-disciplinary background gives every Ibrahim-designed website a distinctive visual intelligence.</p>

<h2>Meta Ads &amp; Marketing</h2>
<p>Ibrahim manages Facebook and Instagram ad accounts for clients in retail, services, and hospitality. His campaigns focus on measurable ROI — not just impressions.</p>

<h2>Start a Project</h2>
<p>To commission a website or creative project, email <a href="mailto:ibrahimkholilullah321@gmail.com">ibrahimkholilullah321@gmail.com</a> or message on <a href="https://wa.me/8801758891503" target="_blank" rel="noopener">WhatsApp: +880 1758-891503</a>.</p>',
  true,
  now()
),
(
  'ক্যালিগ্রাফি শিল্পী ইব্রাহিম — হাতের লেখায় ব্র্যান্ড আইডেন্টিটি',
  'ibrahim-calligraphy-artist-dhaka-bangla',
  'ঢাকার ক্যালিগ্রাফি শিল্পী ইব্রাহিম খলিলুল্লাহ কীভাবে হাতে আঁকা ক্যালিগ্রাফি দিয়ে ব্র্যান্ডকে অনন্য পরিচয় দিচ্ছেন।',
  '<h2>ইব্রাহিমের ক্যালিগ্রাফি</h2>
<p>ইব্রাহিম খলিলুল্লাহ শুধু একজন ওয়েব ডিজাইনার নন — তিনি একজন দক্ষ ক্যালিগ্রাফি শিল্পীও। আরবি, বাংলা ও ইংরেজি হরফে তৈরি তার হস্তশিল্প ব্যক্তি ও প্রতিষ্ঠান উভয়ের জন্যই বিশেষ।</p>

<h2>কোন কাজ করেন ইব্রাহিম?</h2>
<ul>
<li><strong>ইসলামিক ক্যালিগ্রাফি</strong> — আয়াতুল কুরসি, বিসমিল্লাহ ও সুরার অ্যাক্রিলিক পেইন্টিং।</li>
<li><strong>লোগো ক্যালিগ্রাফি</strong> — ব্র্যান্ডের নাম হাতে লিখে লোগো তৈরি।</li>
<li><strong>গিফট পিস</strong> — বিশেষ অনুষ্ঠানের জন্য কাস্টম ক্যালিগ্রাফি উপহার।</li>
<li><strong>ইন্টেরিয়র ডেকোর</strong> — অফিস ও বাড়ির দেয়ালের জন্য বড় ফরম্যাটের পিস।</li>
</ul>

<h2>ক্যালিগ্রাফি ও ওয়েব ডিজাইনের মেলবন্ধন</h2>
<p>ইব্রাহিমের ওয়েব ডিজাইনে সবসময় একটি শিল্পীর দৃষ্টিভঙ্গি থাকে। প্রতিটি ওয়েবসাইটে টাইপোগ্রাফি, স্পেসিং এবং রঙের ব্যবহার একজন ক্যালিগ্রাফি শিল্পীর অনুভূতি নিয়ে করা হয়।</p>

<h2>অর্ডার করুন</h2>
<p>ক্যালিগ্রাফি অর্ডার করতে বা ওয়েবসাইট বানাতে যোগাযোগ করুন: <a href="mailto:ibrahimkholilullah321@gmail.com">ibrahimkholilullah321@gmail.com</a></p>',
  true,
  now()
)
ON CONFLICT (slug) DO NOTHING;
