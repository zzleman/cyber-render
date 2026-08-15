export const testimonialIds = ["leyla", "rauf", "nigar"] as const;

export type TestimonialId = (typeof testimonialIds)[number];

export type Testimonial = {
  id: TestimonialId;
  name: string;
  photo: string;
};

/** Temporary mock clients until Cyber Render supplies approved quotes. */
export const testimonials: Testimonial[] = [
  {
    id: "leyla",
    name: "Leyla Həsənova",
    photo: "/testimonials/leyla.jpg",
  },
  {
    id: "rauf",
    name: "Rauf Əliyev",
    photo: "/testimonials/rauf.jpg",
  },
  {
    id: "nigar",
    name: "Nigar Quliyeva",
    photo: "/testimonials/nigar.jpg",
  },
];
