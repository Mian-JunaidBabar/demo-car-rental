export type Brand = {
  slug: string;
  name: string;
  logo: { src: string; w: number; h: number };
  image: string;
};

export type Car = {
  slug: string;
  brand: string;
  name: string;
  category: "Sedan" | "SUV" | "Hatchback" | "Luxury";
  seats: number;
  transmission: "Automatic" | "Manual";
  fuel: "Petrol";
  hourly: number; // PKR per hour in Lahore
  outOfCity: number; // PKR per day, out of city
  popular?: boolean;
  tags: string[];
  description: string;
  features: string[];
};

export const brands: Brand[] = [
  { slug: "honda", name: "Honda", logo: { src: "/brands/honda.webp", w: 222, h: 160 }, image: "/brands/honda-cars.webp" },
  { slug: "suzuki", name: "Suzuki", logo: { src: "/brands/suzuki.webp", w: 236, h: 160 }, image: "/brands/suzuki-cars.webp" },
  { slug: "toyota", name: "Toyota", logo: { src: "/brands/toyota.webp", w: 222, h: 160 }, image: "/brands/toyota-cars.webp" },
  { slug: "bmw", name: "BMW", logo: { src: "/brands/bmw.webp", w: 140, h: 160 }, image: "/brands/bmw-cars.webp" },
];

const commonFeatures = ["Air-conditioned cabin", "Available with or without driver"];

export const cars: Car[] = [
  {
    slug: "honda-city", brand: "honda", name: "Honda City", category: "Sedan", seats: 5, transmission: "Automatic", fuel: "Petrol",
    hourly: 2500, outOfCity: 12000, popular: true,
    tags: ["Compact", "Comfortable", "Fuel Efficient"],
    description: "A perfect blend of comfort, style and fuel efficiency. Ideal for city rides in Lahore and out-of-city travel.",
    features: ["Spacious & Comfortable", "Fuel Efficient", "Well-Maintained & Clean", "Available with or without Driver"],
  },
  {
    slug: "honda-civic", brand: "honda", name: "Honda Civic", category: "Sedan", seats: 5, transmission: "Automatic", fuel: "Petrol",
    hourly: 3500, outOfCity: 16000,
    tags: ["Stylish", "Spacious", "Premium Comfort"],
    description: "A stylish sedan with a roomy cabin and a smooth ride. A good pick for business trips and special occasions.",
    features: ["Premium comfort", "Roomy rear seat", ...commonFeatures],
  },
  {
    slug: "honda-br-v", brand: "honda", name: "Honda BR-V", category: "SUV", seats: 7, transmission: "Automatic", fuel: "Petrol",
    hourly: 4000, outOfCity: 18000,
    tags: ["7-Seater", "Family Friendly", "Versatile"],
    description: "A seven-seater with space for the whole family and luggage. Suited to group outings and longer trips.",
    features: ["Seven seats", "Space for family and luggage", ...commonFeatures],
  },
  {
    slug: "honda-accord", brand: "honda", name: "Honda Accord", category: "Sedan", seats: 5, transmission: "Automatic", fuel: "Petrol",
    hourly: 5000, outOfCity: 22000,
    tags: ["Executive", "Refined", "Smooth Ride"],
    description: "A refined executive sedan with a quiet cabin. Well suited to airport pickups and important meetings.",
    features: ["Quiet, refined cabin", "Comfortable for long drives", ...commonFeatures],
  },
  {
    slug: "honda-cr-v", brand: "honda", name: "Honda CR-V", category: "SUV", seats: 5, transmission: "Automatic", fuel: "Petrol",
    hourly: 5500, outOfCity: 24000,
    tags: ["Roomy", "Higher Seating", "Comfortable"],
    description: "A comfortable five-seat SUV with a high seating position and generous boot space.",
    features: ["High seating position", "Generous boot space", ...commonFeatures],
  },
  {
    slug: "suzuki-alto", brand: "suzuki", name: "Suzuki Alto", category: "Hatchback", seats: 4, transmission: "Manual", fuel: "Petrol",
    hourly: 1200, outOfCity: 6500,
    tags: ["Budget Friendly", "Easy to Park", "Compact"],
    description: "A small, easy-to-drive hatchback for city errands. The most economical car in our fleet.",
    features: ["Easy to park in the city", "Low running cost", ...commonFeatures],
  },
  {
    slug: "toyota-corolla", brand: "toyota", name: "Toyota Corolla", category: "Sedan", seats: 5, transmission: "Automatic", fuel: "Petrol",
    hourly: 2800, outOfCity: 13500,
    tags: ["Reliable", "Comfortable", "Everyday Sedan"],
    description: "A dependable sedan that is comfortable in the city and on the motorway.",
    features: ["Comfortable ride", "Easy to drive", ...commonFeatures],
  },
  {
    slug: "bmw-3-series", brand: "bmw", name: "BMW 3 Series", category: "Luxury", seats: 5, transmission: "Automatic", fuel: "Petrol",
    hourly: 6000, outOfCity: 28000,
    tags: ["Luxury", "Sporty", "Premium Interior"],
    description: "A luxury sports sedan for weddings, events and travel in style.",
    features: ["Premium interior", "Sporty, confident drive", ...commonFeatures],
  },
];

export const hondaCityGallery = [
  { src: "/cars/honda-city-rear.webp", alt: "Honda City rear view" },
  { src: "/cars/honda-city-dashboard.webp", alt: "Honda City dashboard" },
  { src: "/cars/honda-city-seats.webp", alt: "Honda City seats" },
  { src: "/cars/honda-city-boot.webp", alt: "Honda City boot space" },
];

export const getBrand = (slug: string) => brands.find((b) => b.slug === slug);
export const getCar = (slug: string) => cars.find((c) => c.slug === slug);
export const carsOfBrand = (brand: string) => cars.filter((c) => c.brand === brand);
export const carUrl = (c: Car) => `/cars/${c.brand}/${c.slug}`;
export const modelName = (c: Car, brandName: string) => c.name.replace(`${brandName} `, "");
export const minHourly = Math.min(...cars.map((c) => c.hourly));
export const minOutOfCity = Math.min(...cars.map((c) => c.outOfCity));

export function formatPKR(n: number) {
  return `PKR ${n.toLocaleString("en-US")}`;
}

// Popular first, then data order.
export function byPopularity(a: Car, b: Car) {
  return Number(!!b.popular) - Number(!!a.popular);
}

export function otherCars(car: Car): { title: string; href: string; linkLabel: string; list: Car[] } {
  const brand = getBrand(car.brand)!;
  const same = carsOfBrand(car.brand).filter((c) => c.slug !== car.slug);
  if (same.length >= 2) {
    return { title: `Other ${brand.name} Cars`, href: `/cars/${brand.slug}`, linkLabel: `View All ${brand.name} Cars`, list: same.slice(0, 4) };
  }
  const rest = cars.filter((c) => c.slug !== car.slug).sort(byPopularity).slice(0, 4);
  return { title: "Other cars", href: "/cars", linkLabel: "View All Cars", list: rest };
}
