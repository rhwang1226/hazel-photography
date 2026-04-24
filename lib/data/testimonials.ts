export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Hazel has this quiet way of directing — by the end of the session I forgot there was a camera at all. The photos actually look like me.",
    author: "Priya Anand",
    role: "Founder, Olive & Ember",
  },
  {
    id: "t2",
    quote:
      "Our grad photos felt so rushed everywhere else. Hazel made the whole afternoon feel like ours. We'll treasure these forever.",
    author: "Marcus Chen",
    role: "U of T, Class of 2025",
  },
  {
    id: "t3",
    quote:
      "She captured our wedding with such tenderness. Every image feels like a memory we'd already forgotten we had.",
    author: "Sasha & Julian",
    role: "Prince Edward County",
  },
  {
    id: "t4",
    quote:
      "Working with Hazel on our brand shoot was effortless. She brought the concept to life and then quietly elevated it.",
    author: "Dani Okafor",
    role: "Creative Director, Hearth Studio",
  },
];
