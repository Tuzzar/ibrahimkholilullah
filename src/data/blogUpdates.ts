/**
 * Prepared blog changes. The admin Blog page lists any of these that differ
 * from the database and lets an admin review and apply them in one click.
 * Once applied they match the database and stop showing up.
 */

export type BlogUpdate =
  | { action: "upsert"; slug: string; title: string; excerpt: string; content: string }
  | { action: "unpublish"; slug: string; reason: string };

const enAuthorCta = `
<div class="callout">
<p><strong>Have a project in mind?</strong> I build custom websites, web apps, admin dashboards and e-commerce systems for businesses in Bangladesh and abroad. <a href="/services">See what I build</a> or <a href="https://wa.me/8801758891503" target="_blank" rel="noopener noreferrer">message me on WhatsApp</a>.</p>
</div>`;

const bnAuthorCta = `
<div class="callout">
<p><strong>নতুন প্রজেক্ট নিয়ে ভাবছেন?</strong> কাস্টম ওয়েবসাইট, ওয়েব অ্যাপ, অ্যাডমিন ড্যাশবোর্ড বা ই-কমার্স সিস্টেম — <a href="/services">আমার সার্ভিসগুলো দেখুন</a> অথবা <a href="https://wa.me/8801758891503" target="_blank" rel="noopener noreferrer">সরাসরি WhatsApp-এ মেসেজ দিন</a>।</p>
</div>`;

export const blogUpdates: BlogUpdate[] = [
  {
    action: "upsert",
    slug: "ibrahim-kholilullah-web-designer-dhaka",
    title: "Ibrahim Kholilullah: Custom Web Developer & UI/UX Designer in Dhaka",
    excerpt:
      "Meet Ibrahim Kholilullah (also spelled Ibrahim Khalilullah) — a Dhaka-based developer who designs and codes websites, web apps, admin dashboards and e-commerce systems from scratch.",
    content: `<p>If you are looking for <strong>Ibrahim Kholilullah</strong> — or <strong>Ibrahim Khalilullah</strong>, as many people spell it — you've found him. I'm a custom web developer and UI/UX designer based in Dhaka, Bangladesh, and for more than six years I've been designing and building websites and web applications for growing businesses.</p>

<h2>What makes my work different</h2>
<p>I don't use page builders or ready-made themes. Every project is designed for the business first and then coded from scratch, so it loads fast, works the way the team actually works, and can keep growing without being rebuilt.</p>
<ul>
<li><strong>Custom code</strong> — built with React, Next.js, Vite and Node.js.</li>
<li><strong>Your own database</strong> — a proper Postgres database (often with Supabase) instead of plugins stacked on plugins.</li>
<li><strong>Admin dashboards</strong> — a control panel made for your team, not a generic back-end.</li>
<li><strong>Server-side tracking</strong> — Meta Conversions API and server-side events, so your ad data stays accurate.</li>
<li><strong>UI/UX design</strong> — interfaces planned around your customers before a single line of code is written.</li>
</ul>

<h2>What I build</h2>
<h3>Custom websites</h3>
<p>Fast, SEO-ready business and brand websites that are designed to turn visitors into enquiries.</p>
<h3>Web apps and admin dashboards</h3>
<p>Internal tools and dashboards to manage products, orders, content, customers, team roles and reports — without touching code.</p>
<h3>E-commerce and order systems</h3>
<p>Online stores with smart order management and vendor management, designed around how customers buy in Bangladesh — from cash on delivery to WhatsApp follow-ups.</p>
<h3>Tracking and growth</h3>
<p>Server-side tracking and Meta Ads that work together, so every rupee of ad spend is measured properly.</p>

<h2>Recent work</h2>
<p>Some of the projects I've designed and built include <a href="/projects/nuqtah-naturals">Nuqtah Naturals</a> (a premium fruit e-commerce store), <a href="/projects/nuqtah-institute">Nuqtah Institute</a> (a Bangla-first education site), <a href="/projects/byat-al-qalam">Byat Al-Qalam</a> (a bilingual art studio and gallery) and <a href="/projects/osman-al-ahnaf">Osman Al Ahnaf</a> (a cinematic portfolio). You can see everything on the <a href="/projects">projects page</a>.</p>

<h2>How I work</h2>
<ol>
<li><strong>Discovery</strong> — we talk about your business, customers and goals.</li>
<li><strong>Design</strong> — I design the key screens so you can see the direction early.</li>
<li><strong>Build</strong> — the site or app is coded, connected to its database and tested on every screen size.</li>
<li><strong>Launch & grow</strong> — we go live together, with tracking in place from day one.</li>
</ol>
${enAuthorCta}`,
  },
  {
    action: "upsert",
    slug: "ibrahim-kholilullah-dhaka-web-designer-bangla",
    title: "ইব্রাহিম খলিলুল্লাহ — ঢাকার কাস্টম ওয়েব ডেভেলপার ও UI/UX ডিজাইনার",
    excerpt:
      "ইব্রাহিম খলিলুল্লাহ (Ibrahim Kholilullah / Ibrahim Khalilullah) ঢাকার একজন কাস্টম ওয়েব ডেভেলপার ও UI/UX ডিজাইনার — যিনি React, Next.js ও Node.js দিয়ে ওয়েবসাইট, ওয়েব অ্যাপ, অ্যাডমিন ড্যাশবোর্ড ও ই-কমার্স সিস্টেম তৈরি করেন।",
    content: `<p>আমি <strong>ইব্রাহিম খলিলুল্লাহ</strong> — ইংরেজিতে Ibrahim Kholilullah, আবার অনেকে লেখেন Ibrahim Khalilullah। ঢাকা থেকে কাজ করি একজন কাস্টম ওয়েব ডেভেলপার ও UI/UX ডিজাইনার হিসেবে। ছয় বছরেরও বেশি সময় ধরে ব্যবসার জন্য ওয়েবসাইট ও ওয়েব অ্যাপ্লিকেশন ডিজাইন ও তৈরি করছি।</p>

<h2>আমার কাজ কেন আলাদা</h2>
<p>আমি কোনো পেজ বিল্ডার বা রেডিমেড থিম ব্যবহার করি না। প্রতিটা প্রজেক্ট আগে ব্যবসার প্রয়োজন বুঝে ডিজাইন করি, তারপর শুরু থেকে কোড করি। ফলে সাইট দ্রুত লোড হয়, আপনার টিম যেভাবে কাজ করে ঠিক সেভাবে চলে, আর ব্যবসা বড় হলেও নতুন করে বানাতে হয় না।</p>
<ul>
<li><strong>কাস্টম কোড</strong> — React, Next.js, Vite ও Node.js দিয়ে তৈরি।</li>
<li><strong>নিজস্ব ডাটাবেস</strong> — প্লাগইনের উপর প্লাগইন নয়, আলাদা Postgres ডাটাবেস (প্রায়ই Supabase)।</li>
<li><strong>অ্যাডভান্সড অ্যাডমিন ড্যাশবোর্ড</strong> — আপনার টিমের জন্য বানানো নিজস্ব কন্ট্রোল প্যানেল।</li>
<li><strong>সার্ভার-সাইড ট্র্যাকিং</strong> — Meta Conversions API, যাতে বিজ্ঞাপনের ডেটা সঠিক থাকে।</li>
<li><strong>UI/UX ডিজাইন</strong> — কোড লেখার আগেই গ্রাহকের কথা মাথায় রেখে ইন্টারফেস পরিকল্পনা।</li>
</ul>

<h2>কী কী তৈরি করি</h2>
<h3>কাস্টম ওয়েবসাইট</h3>
<p>দ্রুত, SEO-বান্ধব বিজনেস ও ব্র্যান্ড ওয়েবসাইট — যা ভিজিটরকে গ্রাহকে পরিণত করার জন্য ডিজাইন করা।</p>
<h3>ওয়েব অ্যাপ ও অ্যাডমিন ড্যাশবোর্ড</h3>
<p>প্রোডাক্ট, অর্ডার, কনটেন্ট, কাস্টমার, টিমের রোল ও রিপোর্ট — সব এক জায়গা থেকে ম্যানেজ করার নিজস্ব সিস্টেম।</p>
<h3>ই-কমার্স, স্মার্ট অর্ডার ও ভেন্ডর ম্যানেজমেন্ট</h3>
<p>বাংলাদেশের গ্রাহকরা যেভাবে কেনাকাটা করেন — ক্যাশ অন ডেলিভারি থেকে WhatsApp ফলো-আপ — সেটা মাথায় রেখে বানানো অনলাইন স্টোর, অর্ডার ও ভেন্ডর ম্যানেজমেন্ট সিস্টেম।</p>
<h3>ট্র্যাকিং ও গ্রোথ</h3>
<p>সার্ভার-সাইড ট্র্যাকিং আর Meta Ads একসাথে, যাতে বিজ্ঞাপনের প্রতিটা টাকার হিসাব ঠিকমতো পাওয়া যায়।</p>

<h2>সাম্প্রতিক কিছু কাজ</h2>
<p><a href="/projects/nuqtah-naturals">Nuqtah Naturals</a> (প্রিমিয়াম ফলের ই-কমার্স), <a href="/projects/nuqtah-institute">Nuqtah Institute</a> (বাংলা ভাষার শিক্ষা প্রতিষ্ঠানের সাইট), <a href="/projects/byat-al-qalam">Byat Al-Qalam</a> (দ্বিভাষিক আর্ট স্টুডিও ও গ্যালারি) আর <a href="/projects/osman-al-ahnaf">Osman Al Ahnaf</a> (সিনেমাটিক পোর্টফোলিও)। সব কাজ দেখতে <a href="/projects">প্রজেক্ট পেজে</a> যান।</p>

<h2>কাজের ধাপ</h2>
<ol>
<li><strong>আলোচনা</strong> — আপনার ব্যবসা, গ্রাহক আর লক্ষ্য বোঝা।</li>
<li><strong>ডিজাইন</strong> — মূল পেজগুলো আগে ডিজাইন করে দেখানো।</li>
<li><strong>ডেভেলপমেন্ট</strong> — কোড, ডাটাবেস আর সব স্ক্রিনে টেস্ট।</li>
<li><strong>লঞ্চ ও গ্রোথ</strong> — প্রথম দিন থেকেই ট্র্যাকিংসহ লাইভ।</li>
</ol>
${bnAuthorCta}`,
  },
  {
    action: "upsert",
    slug: "how-to-build-website-get-clients-bangladesh",
    title: "Ibrahim's Guide: How to Build a Website That Gets Real Clients in Bangladesh",
    excerpt:
      "A practical guide from Ibrahim Kholilullah on what actually makes a business website win customers in Bangladesh — speed, WhatsApp, trust, admin control and accurate tracking.",
    content: `<p>I'm Ibrahim Kholilullah, a web developer and UI/UX designer in Dhaka. After years of building websites and web apps for businesses here, one pattern keeps repeating: most business websites look fine, but very few of them actually bring in customers. These are the things that make the difference.</p>

<h2>1. Speed beats decoration</h2>
<p>Most of your visitors are on a phone, often on mobile data. A heavy theme stuffed with plugins can take several seconds to load — and many people leave before it does. Custom-coded sites with optimised images (WebP/AVIF), lazy loading and a modern framework like Next.js or Vite feel instant.</p>

<h2>2. Make WhatsApp the main call-to-action</h2>
<p>In Bangladesh, people trust a WhatsApp chat far more than a contact form. Put a clear WhatsApp button where people decide — on the hero, on product pages and at the end of every section — and pre-fill the message so starting a conversation takes one tap.</p>

<h2>3. Show proof, not promises</h2>
<ul>
<li>Real customer reviews with names and photos.</li>
<li>Your actual work — projects, products, results.</li>
<li>Delivery areas, payment options and a real phone number.</li>
</ul>

<h2>4. Give your team a real admin dashboard</h2>
<p>A website you can't update quickly becomes outdated quickly. A custom admin dashboard lets your team change prices, publish products, manage orders and read enquiries in minutes — without calling a developer every time.</p>

<h2>5. Build order management in from day one</h2>
<p>If you sell online, the website is only half the system. Order status, cash-on-delivery confirmation, courier handover and vendor or supplier management should live in the same place. That's where most stores lose time and money.</p>

<h2>6. Track conversions on the server, not just the browser</h2>
<p>Browser pixels miss more and more events because of ad blockers and privacy settings. Server-side tracking with the Meta Conversions API sends purchases and leads straight from your server, so your ads are optimised on accurate data.</p>

<h2>7. Write for search</h2>
<p>Each service and product deserves its own page with a clear title and description. Add structured data, keep the site fast, and publish helpful articles regularly — that's how people find you on Google without paying for every click.</p>

<blockquote>A website should work like your best salesperson — available all day, fast to respond, and easy to trust.</blockquote>
${enAuthorCta}`,
  },
  {
    action: "upsert",
    slug: "ibrahim-kholilullah-portfolio-websites-bangladesh",
    title: "Ibrahim Kholilullah Portfolio: Custom Websites & Web Apps Built in Bangladesh",
    excerpt:
      "An overview of the custom websites, e-commerce systems and web apps designed and built by Ibrahim Kholilullah (Ibrahim Khalilullah) for brands in Bangladesh.",
    content: `<p>This page gives an overview of the work of <strong>Ibrahim Kholilullah</strong> (also spelled Ibrahim Khalilullah) — a Dhaka-based custom web developer and UI/UX designer. Every project below was designed and coded from scratch, without page builders.</p>

<h2>The stack</h2>
<ul>
<li><strong>Front-end</strong> — React, Next.js, Vite and Tailwind CSS.</li>
<li><strong>Back-end</strong> — Node.js and serverless functions.</li>
<li><strong>Data</strong> — Postgres databases, often with Supabase, with proper access rules.</li>
<li><strong>Tracking</strong> — server-side events and the Meta Conversions API.</li>
<li><strong>Hosting</strong> — fast edge hosting such as Cloudflare.</li>
</ul>

<h2>Selected projects</h2>
<h3><a href="/projects/nuqtah-naturals">Nuqtah Naturals</a> — e-commerce</h3>
<p>A premium online fruit store with seasonal collections, flexible pricing units (per kg, per crate, per piece) and a mobile-first checkout.</p>
<h3><a href="/projects/nuqtah-institute">Nuqtah Institute</a> — education</h3>
<p>A Bangla-first website that presents many different courses clearly and guides students and parents towards enrolling.</p>
<h3><a href="/projects/byat-al-qalam">Byat Al-Qalam</a> — art studio</h3>
<p>A bilingual site that combines an online gallery of original paintings, classes and the artist's story under one roof.</p>
<h3><a href="/projects/osman-al-ahnaf">Osman Al Ahnaf</a> — portfolio</h3>
<p>A cinematic portfolio for a video editor, typographer and writer, built to keep heavy video and image work fast to browse.</p>
<h3>NexNish — agency</h3>
<p>My own agency for digital products, services and free tools, for projects that need a bigger team. <a href="https://nexnish.com/">Visit nexnish.com</a>.</p>

<h2>What clients usually get</h2>
<ul>
<li>A custom design built around their customers.</li>
<li>Their own admin dashboard to manage content, products and orders.</li>
<li>Order and vendor management for online stores.</li>
<li>Server-side tracking ready for Meta Ads.</li>
<li>Technical SEO and fast load times from day one.</li>
</ul>

<p>See every project on the <a href="/projects">projects page</a>.</p>
${enAuthorCta}`,
  },
  {
    action: "unpublish",
    slug: "ibrahim-calligraphy-artist-dhaka-bangla",
    reason: "Calligraphy is no longer part of the services shown on the site.",
  },
  {
    action: "upsert",
    slug: "ibrahim-kholilullah-or-khalilullah",
    title: "Ibrahim Kholilullah or Ibrahim Khalilullah? The Story Behind My Name",
    excerpt:
      "Ibrahim Kholilullah, Ibrahim Khalilullah, ইব্রাহিম খলিলুল্লাহ — different spellings, one person. A web developer from Dhaka explains the name.",
    content: `<p>If you searched for <strong>Ibrahim Khalilullah</strong> and landed here — you're in the right place. My name is <strong>Ibrahim Kholilullah</strong> (<span lang="bn">ইব্রাহিম খলিলুল্লাহ</span>), a custom web developer and UI/UX designer based in Dhaka, Bangladesh.</p>

<h2>Why two spellings?</h2>
<p>My name comes from Arabic: <em>Ibrahim Khalilullah</em> (إبراهيم خليل الله), meaning "Ibrahim, the friend of Allah" — a title of the Prophet Ibrahim (peace be upon him). In Arabic and most English transliterations it is written with an "a": <strong>Khalilullah</strong>.</p>
<p>In Bangla we pronounce it closer to "Kho-li-lul-lah", so the spelling on my documents became <strong>Kholilullah</strong>. That's the spelling I use for my work, this website and my social profiles.</p>

<h2>Common spellings of my name</h2>
<ul>
<li>Ibrahim Kholilullah — the official spelling</li>
<li>Ibrahim Khalilullah</li>
<li>Ibrahim Kholilulla / Ibrahim Khalilulla</li>
<li><span lang="bn">ইব্রাহিম খলিলুল্লাহ</span></li>
</ul>
<p>All of these point to the same person. Whatever spelling you used, you've found me.</p>

<h2>What I do</h2>
<p>I design and build custom websites, web apps, admin dashboards and e-commerce systems with React, Next.js, Vite and Node.js — with their own databases and server-side tracking. You can see my work on the <a href="/projects">projects page</a> or read more <a href="/about">about me</a>.</p>

<h2>Find me online</h2>
<ul>
<li><a href="https://www.linkedin.com/in/ibrahimofficail/">LinkedIn</a></li>
<li><a href="https://www.facebook.com/ibrahimkholilullah76">Facebook</a></li>
<li><a href="https://www.instagram.com/ibrahimkholilullah.official">Instagram</a></li>
<li><a href="https://www.threads.com/@ibrahimkholilullah.official">Threads</a></li>
<li><a href="https://www.pinterest.com/ibrahimkholilullahofficial/">Pinterest</a></li>
</ul>
${enAuthorCta}`,
  },
  {
    action: "upsert",
    slug: "server-side-tracking-meta-capi-bangla",
    title: "সার্ভার-সাইড ট্র্যাকিং কী? Meta Ads-এ কেন এখন এটা জরুরি",
    excerpt:
      "ব্রাউজার পিক্সেল এখন অনেক অর্ডার আর লিড মিস করে। সার্ভার-সাইড ট্র্যাকিং ও Meta Conversions API কীভাবে কাজ করে আর আপনার ব্যবসায় কেন দরকার — সহজ বাংলায়।",
    content: `<p>আপনি যদি Facebook বা Instagram-এ বিজ্ঞাপন চালান, তাহলে হয়তো খেয়াল করেছেন — Ads Manager-এ যত অর্ডার দেখায়, আসল অর্ডার তার চেয়ে বেশি। এর বড় কারণ হলো <strong>ব্রাউজার পিক্সেল</strong> এখন অনেক ইভেন্ট ধরতে পারে না। সমাধান হলো <strong>সার্ভার-সাইড ট্র্যাকিং</strong>।</p>

<h2>ব্রাউজার পিক্সেলের সমস্যা কোথায়</h2>
<ul>
<li>অ্যাড ব্লকার আর ব্রাউজারের প্রাইভেসি সেটিং পিক্সেল আটকে দেয়।</li>
<li>iPhone-এর প্রাইভেসি ফিচারে অনেক ইভেন্ট হারিয়ে যায়।</li>
<li>স্লো ইন্টারনেটে পেজ পুরো লোড হওয়ার আগেই গ্রাহক চলে গেলে ইভেন্ট যায় না।</li>
</ul>
<p>ফলাফল: Meta আপনার আসল ক্রেতাদের চিনতে পারে না, তাই বিজ্ঞাপন ভুল মানুষের কাছে যায় আর খরচ বাড়ে।</p>

<h2>সার্ভার-সাইড ট্র্যাকিং কীভাবে কাজ করে</h2>
<p>গ্রাহক যখন অর্ডার দেন বা ফর্ম পূরণ করেন, তখন তথ্যটা আপনার ওয়েবসাইটের <strong>সার্ভার</strong> থেকে সরাসরি Meta-র কাছে পাঠানো হয় — এটাকে বলে <strong>Meta Conversions API (CAPI)</strong>। ব্রাউজারে কী ব্লক হলো, তাতে আর কিছু যায় আসে না।</p>
<ol>
<li>গ্রাহক অর্ডার কনফার্ম করেন।</li>
<li>আপনার সার্ভার অর্ডারটা ডাটাবেসে সেভ করে।</li>
<li>একই সময়ে সার্ভার Meta-কে Purchase ইভেন্ট পাঠায়।</li>
<li>ব্রাউজার পিক্সেল আর সার্ভার ইভেন্ট মিলিয়ে Meta একটাই হিসাব রাখে, ডুপ্লিকেট হয় না।</li>
</ol>

<h2>আপনার ব্যবসায় কী লাভ</h2>
<ul>
<li><strong>সঠিক রিপোর্ট</strong> — কোন বিজ্ঞাপন থেকে আসলে বিক্রি হচ্ছে, তা পরিষ্কার বোঝা যায়।</li>
<li><strong>ভালো অপ্টিমাইজেশন</strong> — Meta সঠিক ক্রেতা খুঁজে পায়, তাই একই বাজেটে ভালো ফল আসে।</li>
<li><strong>ক্যাশ অন ডেলিভারির হিসাব</strong> — অর্ডার কনফার্ম বা ডেলিভারি হওয়ার পরেও সার্ভার থেকে ইভেন্ট পাঠানো যায়।</li>
</ul>

<h2>কাদের জন্য দরকার</h2>
<p>যারা নিয়মিত Meta Ads চালান — বিশেষ করে ই-কমার্স স্টোর, কোর্স বা সার্ভিস বিজনেস — তাদের জন্য সার্ভার-সাইড ট্র্যাকিং এখন আর বিলাসিতা নয়, প্রয়োজন।</p>

<blockquote>বিজ্ঞাপনের বাজেট যত বড়, সঠিক ডেটার দামও তত বেশি।</blockquote>
${bnAuthorCta}`,
  },
];
