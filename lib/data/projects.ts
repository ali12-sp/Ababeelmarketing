export interface PlotSize {
  size: string;
  pricePKR: number;
  priceLabel: string;
  monthlyInstallment3yr: number;
  monthlyInstallment4yr: number;
  monthlyInstallment5yr: number;
}

export interface ProjectPricingRow {
  plotSize: string;
  totalCost: string;
  downPayment: string;
  monthlyInstallment: string;
  duration: string;
}

export interface ProjectBrochure {
  image: string;
  alt: string;
  plotSizes: string[];
  ratePerMarla: string;
  installmentPlan: string;
  downPayment: string;
  chargesNote: string;
  pricingRows?: ProjectPricingRow[];
  showPreview?: boolean;
  showWhatsappCta?: boolean;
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
  type: string;
  detail: string;
  model: string;
  highlights: string[];
  cta: string;
  imageAlt: string;
  brochure?: ProjectBrochure;
}

export const projects: Project[] = [
  {
    id: "merry-land",
    name: "Merry Land",
    slug: "merry-land",
    location: "Mardan, Khyber Pakhtunkhwa",
    city: "Mardan",
    totalPlots: 450,
    availablePlots: 186,
    status: "Development Phase",
    statusColor: "warning",
    description: [
      "Merry Land is Ababeel's flagship residential project in Mardan. Designed with the vision of creating a self-contained community, Merry Land offers premium plots ranging from 3 to 10 Marla in a carefully planned layout.",
      "The project features wide tree-lined boulevards, underground utilities, and a full suite of modern amenities, giving buyers a clear path toward secure plot ownership in Mardan.",
      "With construction progressing rapidly and an expected completion in Q4 2026, now is the ideal time to secure your plot. Flexible installment plans make ownership accessible for families and investors.",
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
    heroImage: "/images/hero/merry-land-entrance-road.png",
    galleryImages: [
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
      "https://images.unsplash.com/photo-1582407947304-fd86f28f3861?w=800&q=80",
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    ],
    mapSrc: "https://www.google.com/maps?q=Merry%20Land%20Mardan&output=embed",
    expectedCompletion: "Q4 2026",
    developmentProgress: 45,
    lat: 34.1989,
    lng: 72.0231,
    type: "Housing Society",
    detail: "Merry Land brings together planned community living and plot-based investment in Mardan. The project is positioned for buyers seeking residential or commercial land with a clear, guided investment process.",
    model: "Plot-Based Investment",
    highlights: ["Residential plots", "Commercial opportunities", "Mardan location"],
    cta: "Enquire Now",
    imageAlt: "Merry Land Housing Society entrance in Mardan",
    brochure: {
      image: "/images/brochures/merry-land-payment-schedule.png",
      alt: "Merry Land Housing Society payment schedule brochure",
      plotSizes: ["3 Marla", "5 Marla", "6 Marla", "8 Marla", "10 Marla", "20 Marla"],
      ratePerMarla: "PKR 600,000 per Marla",
      installmentPlan: "4 Year Installment Plan",
      downPayment: "20%",
      chargesNote: "No development charges or possession charges",
    },
  },
  {
    id: "subhan-smart-city",
    name: "Subhan Smart City",
    slug: "subhan-smart-city",
    location: "Mardan, Khyber Pakhtunkhwa",
    city: "Mardan",
    totalPlots: 620,
    availablePlots: 310,
    status: "Booking Open",
    statusColor: "success",
    description: [
      "Subhan Smart City is a modern housing society project in Mardan. With a total of 620 residential plots, this project is designed around planned infrastructure, sustainable development, and community-focused living.",
      "From 5 Marla family plots to spacious 1 Kanal estates, Subhan Smart City caters to different lifestyle and investment goals in Mardan.",
      "With bookings now officially open, early investors benefit from competitive prices and a wide selection of plots. This is your opportunity to be part of a growing Mardan development.",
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
    heroImage: "/images/hero/subhan-smart-city-wide-lawn.png",
    galleryImages: [
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800&q=80",
      "https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?w=800&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=800&q=80",
    ],
    mapSrc: "https://www.google.com/maps?q=Subhan%20Smart%20City%20Mardan&output=embed",
    expectedCompletion: "Q2 2027",
    developmentProgress: 20,
    lat: 34.1989,
    lng: 72.0231,
    type: "Housing Society",
    detail: "Subhan Smart City is a modern housing society opportunity in Mardan. It is designed for families, buyers, and investors looking for plot ownership within a planned development environment.",
    model: "Plot-Based Investment",
    highlights: ["Housing society", "Flexible plot options", "Mardan location"],
    cta: "Enquire Now",
    imageAlt: "Subhan Smart City entrance and green landscape in Mardan",
    brochure: {
      image: "/images/brochures/subhan-smart-city-payment-schedule.png",
      alt: "Subhan Smart City payment schedule brochure",
      plotSizes: ["5 Marla", "8 Marla", "10 Marla", "20 Marla"],
      ratePerMarla: "PKR 450,000 per Marla",
      installmentPlan: "4 Years / 48 Months",
      downPayment: "20%",
      chargesNote: "No development or possession charges",
      showPreview: true,
      showWhatsappCta: true,
      pricingRows: [
        {
          plotSize: "5 Marla",
          totalCost: "PKR 2,250,000",
          downPayment: "PKR 450,000",
          monthlyInstallment: "PKR 37,500",
          duration: "48 Months",
        },
        {
          plotSize: "8 Marla",
          totalCost: "PKR 3,600,000",
          downPayment: "PKR 720,000",
          monthlyInstallment: "PKR 60,000",
          duration: "48 Months",
        },
        {
          plotSize: "10 Marla",
          totalCost: "PKR 4,500,000",
          downPayment: "PKR 900,000",
          monthlyInstallment: "PKR 75,000",
          duration: "48 Months",
        },
        {
          plotSize: "20 Marla",
          totalCost: "PKR 9,000,000",
          downPayment: "PKR 1,800,000",
          monthlyInstallment: "PKR 150,000",
          duration: "48 Months",
        },
      ],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
