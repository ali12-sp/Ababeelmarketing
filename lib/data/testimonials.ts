export interface Testimonial {
  id: number;
  name: string;
  city: string;
  rating: number;
  text: string;
  project: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Muhammad Asim Khan",
    city: "Lahore",
    rating: 5,
    text: "Ababeel made our dream of owning land a reality. The team was professional throughout the entire process — from documentation to plot handover. We couldn't be happier with our 5 Marla in Merry Land.",
    project: "Merry Land",
    initials: "MA",
  },
  {
    id: 2,
    name: "Farida Hussain",
    city: "Dubai, UAE",
    rating: 5,
    text: "As an overseas Pakistani, I was worried about investing from abroad. Ababeel's team handled everything remotely — video calls, online documentation, even a virtual site tour. Absolutely trustworthy.",
    project: "Subhan Smart City",
    initials: "FH",
  },
  {
    id: 3,
    name: "Tariq Mehmood",
    city: "Gujranwala",
    rating: 5,
    text: "I booked a 10 Marla plot in Subhan Smart City and the experience has been exceptional. The installment plan is very manageable and the development progress is clearly visible every visit.",
    project: "Subhan Smart City",
    initials: "TM",
  },
  {
    id: 4,
    name: "Amjad Ali Butt",
    city: "Islamabad",
    rating: 5,
    text: "What sets Ababeel apart is their transparency. Every document was properly explained, all legal approvals were shared upfront. This is rare in Pakistan's real estate market.",
    project: "Merry Land",
    initials: "AA",
  },
  {
    id: 5,
    name: "Sadia Noor",
    city: "Manchester, UK",
    rating: 5,
    text: "Sent money from the UK with complete peace of mind. The LDA approval gave us confidence. Ababeel's post-sale support is outstanding — they answer WhatsApp messages promptly!",
    project: "Merry Land",
    initials: "SN",
  },
];
