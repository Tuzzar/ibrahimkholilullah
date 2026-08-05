# Projects Page — নতুন ৬টি প্রজেক্ট যোগ করা

পুরনো ডেমো প্রজেক্ট (Aurelia Studio, Northwind Coffee, ইত্যাদি) সরিয়ে আপনার আসল ৬টি কাজ বসানো হবে, প্রতিটির হোমপেজের স্ক্রিনশট সহ।

## প্রজেক্ট তালিকা

| # | সাইট | ক্যাটাগরি |
|---|------|-----------|
| 1 | nuqtahnaturals.com | E-commerce |
| 2 | nuqtahinstitute.com | Institute |
| 3 | osmanalahnaf.online | Portfolio |
| 4 | nexnish.com | Agency |
| 5 | almiftah.ibrahimkholilullah.workers.dev | E-commerce |
| 6 | withubd.com | E-commerce |

## যা করা হবে

1. **স্ক্রিনশট তৈরি** — প্রতিটি সাইট হেডলেস ব্রাউজারে খুলে হোমপেজের উপরের অংশের স্ক্রিনশট নেওয়া হবে (1280x960, JPG-তে অপ্টিমাইজ) এবং `src/assets/projects/` এ রাখা হবে। কোনো সাইট লোড না হলে জানাবো এবং ওই একটার জন্য বিকল্প ইমেজ ঠিক করবো।
2. **ক্যাটাগরি আপডেট** — ফিল্টার বারে নতুন দুটি ক্যাটাগরি যোগ: `Institute`, `Agency`। পুরনো অব্যবহৃত ক্যাটাগরি (WordPress, Landing Page, Custom) বাদ, যাতে ফিল্টার খালি না দেখায়। ফাইনাল ফিল্টার: All · E-commerce · Institute · Portfolio · Agency।
3. **ডেটা রিপ্লেস** — `src/data/projects.ts` এ পুরনো ৫টা সরিয়ে নতুন ৬টা বসানো, প্রতিটিতে লাইভ লিংক থাকবে (Case Study লিংক আপাতত থাকবে না, কারণ কেস স্টাডি পেজ নেই)।
4. **Masonry ভ্যারিয়েশন** — aspect ratio মিশিয়ে দেওয়া হবে (tall/short/wide) যাতে গ্রিড সুন্দর দেখায়।
5. **হিরো টেক্সট** — "06 Featured" অটো আপডেট হবে (ইতিমধ্যেই ডাইনামিক)।

## টেকনিক্যাল নোট

- `src/data/projects.ts`: `category` union type-এ `Institute` ও `Agency` যোগ, `categories` array আপডেট, নতুন entries ইমেজ import সহ।
- `src/pages/Projects.tsx` ও `ProjectCard.tsx`-এ কোড পরিবর্তন লাগবে না (ডেটা-ড্রিভেন)।
- ডেটাবেসে যদি প্রজেক্ট রো থাকে, সেগুলো fallback-এর উপরে প্রাধান্য পায় — তাই একই ৬টা প্রজেক্ট ডেটাবেসেও (`projects` টেবিল) insert করা হবে এবং পুরনো রো ডিলিট করা হবে, যাতে Admin থেকেও এডিট করা যায় ও লাইভ সাইটে ঠিক এগুলোই দেখায়। স্ক্রিনশটগুলো Cloud Storage-এ (public bucket) আপলোড করে সেই URL ব্যবহার করা হবে।
