export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  /**
   * true = demo text, not a real review. Placeholders are only rendered in
   * local development, never on the live site. Replace the text with the
   * client's real words and set this to false to publish it.
   */
  placeholder: boolean;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Ibrahim understood our brand from the first call. The new store loads fast, looks premium, and our customers find it much easier to order.",
    name: "Nuqtah Naturals",
    role: "E-commerce brand",
    placeholder: true,
  },
  {
    quote:
      "Clear communication, on-time delivery and a website our students actually enjoy using. We'd work with him again without a second thought.",
    name: "Nuqtah Institute",
    role: "Education",
    placeholder: true,
  },
  {
    quote:
      "He turned my rough ideas into a portfolio that feels like me. Every detail was thought through.",
    name: "Osman Al Ahnaf",
    role: "Personal portfolio",
    placeholder: true,
  },
];

export const visibleTestimonials = testimonials.filter(
  (t) => !t.placeholder || import.meta.env.DEV
);
