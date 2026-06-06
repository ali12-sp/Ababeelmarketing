export interface PlotSize {
  size: string;
  pricePKR: number;
  priceLabel: string;
  monthlyInstallment3yr: number;
  monthlyInstallment4yr: number;
  monthlyInstallment5yr: number;
}

export interface Project {
  id: string;
  name: string;
  slug: string;
  location: string;
  city: string;
  totalPlots: number;
  availablePlots: number;
  status: "Booking Open" | "Development Phase" | "Sold Out";
  statusColor: "success" | "warning" | "info";
  description: string[];
  plotSizes: PlotSize[];
  amenities: string[];
  heroImage: string;
  galleryImages: string[];
  mapSrc: string;
  expectedCompletion: string;
  developmentProgress: number;
  lat: number;
  lng: number;
}

export const projects: Project[] = [
  {
    id: "merry-land",
    name: "Merry Land",
    slug: "merry-land",
    location: "Lahore, Punjab",
    city: "Lahore",
    totalPlots: 450,
    availablePlots: 186,
    status: "Development Phase",
    statusColor: "warning",
    description: [
      "Merry Land is Ababeel's flagship residential project nestled in the heart of Lahore — Pakistan's cultural capital and fastest-growing real estate market. Designed with the vision of creating a self-contained community, Merry Land offers premium plots ranging from 3 to 10 Marla in a meticulously planned layout.",
      "The project features wide tree-lined boulevards, underground utilities, and a full suite of modern amenities. Every plot is LDA-approved, ensuring complete legal protection and investment security for buyers both in Pakistan and abroad.",
      "With construction progressing rapidly and an expected completion in Q4 2026, now is the ideal time to secure your plot at pre-launch prices. Flexible installment plans make ownership accessible for everyone.",
    ],
    plotSizes: [
      {
        size: "3 Marla",
        pricePKR: 1800000,
        priceLabel: "PKR 18,00,000",
        monthlyInstallment3yr: 30000,
        monthlyInstallment4yr: 22500,
        monthlyInstallment5yr: 18000,
      },
      {
        size: "5 Marla",
        pricePKR: 3500000,
        priceLabel: "PKR 35,00,000",
        monthlyInstallment3yr: 58333,
        monthlyInstallment4yr: 43750,
        monthlyInstallment5yr: 35000,
      },
      {
        size: "10 Marla",
        pricePKR: 6500000,
        priceLabel: "PKR 65,00,000",
        monthlyInstallment3yr: 108333,
        monthlyInstallment4yr: 81250,
        monthlyInstallment5yr: 65000,
      },
    ],
    amenities: [
      "Mosque",
      "School",
      "Hospital",
      "Parks & Green Spaces",
      "Commercial Area",
      "Main Entrance Gate",
      "24/7 Security",
      "Wide Roads",
      "Underground Electricity",
      "Street Lighting",
    ],
    heroImage:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
      "https://images.unsplash.com/photo-1582407947304-fd86f28f3861?w=800&q=80",
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    ],
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108887.5788803888!2d74.23149!3d31.5204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190483e58107d9%3A0xc23abe6ccc7e2462!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1701234567890",
    expectedCompletion: "Q4 2026",
    developmentProgress: 45,
    lat: 31.5204,
    lng: 74.3587,
  },
  {
    id: "subhan-smart-city",
    name: "Subhan Smart City",
    slug: "subhan-smart-city",
    location: "Gujranwala, Punjab",
    city: "Gujranwala",
    totalPlots: 620,
    availablePlots: 310,
    status: "Booking Open",
    statusColor: "success",
    description: [
      "Subhan Smart City is a visionary urban development project in Gujranwala — one of Punjab's most industrially dynamic cities. With a total of 620 residential plots, this project is designed around the principles of modern smart-city planning: intelligent infrastructure, sustainable development, and community-centric living.",
      "From 5 Marla family plots to spacious 1 Kanal estates, Subhan Smart City caters to every lifestyle and investment appetite. The project features state-of-the-art smart infrastructure, wide tree-lined boulevards, and premium amenities that rival international standards.",
      "With bookings now officially open, early investors benefit from the most competitive prices and the widest selection of premium plots. This is your opportunity to be part of Gujranwala's most ambitious development.",
    ],
    plotSizes: [
      {
        size: "5 Marla",
        pricePKR: 2800000,
        priceLabel: "PKR 28,00,000",
        monthlyInstallment3yr: 46667,
        monthlyInstallment4yr: 35000,
        monthlyInstallment5yr: 28000,
      },
      {
        size: "10 Marla",
        pricePKR: 5200000,
        priceLabel: "PKR 52,00,000",
        monthlyInstallment3yr: 86667,
        monthlyInstallment4yr: 65000,
        monthlyInstallment5yr: 52000,
      },
      {
        size: "1 Kanal",
        pricePKR: 9500000,
        priceLabel: "PKR 95,00,000",
        monthlyInstallment3yr: 158333,
        monthlyInstallment4yr: 118750,
        monthlyInstallment5yr: 95000,
      },
    ],
    amenities: [
      "Hospital",
      "Parks & Green Zones",
      "Commercial Hub",
      "Smart Infrastructure",
      "Wide Boulevards",
      "Smart Security System",
      "Community Centre",
      "Schools & Academies",
      "Underground Utilities",
      "Fiber Internet Ready",
    ],
    heroImage:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1920&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800&q=80",
      "https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?w=800&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=800&q=80",
    ],
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108887.5788803888!2d74.18!3d32.16!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391f27003f6e5b9b%3A0x4e9e5d0a6e6a7f3!2sGujranwala%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1701234567890",
    expectedCompletion: "Q2 2027",
    developmentProgress: 20,
    lat: 32.1617,
    lng: 74.1883,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
