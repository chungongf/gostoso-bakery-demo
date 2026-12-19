export const SITE = {
  name: "Gostoso Bakery",
  phoneDisplay: "(407) 447-8946",
  phoneTel: "+14074478946",
  addressLine: "5472 International Dr",
  cityStateZip: "Orlando, FL 32819",
  address: "5472 International Dr, Orlando, FL 32819",
  facebook: "https://www.facebook.com/gostosobakery",
  instagram: "https://www.instagram.com/gostosobakery/",
  reviewsLabel: "2,866+ Public Reviews",
  seoTitle:
    "Gostoso Bakery | Brazilian Bakery, Cafe & Custom Cakes in Orlando, FL",
  seoDescription:
    "Enjoy fresh Brazilian breads, pastries, coffee, and custom wedding cakes at Gostoso Bakery on International Drive in Orlando, FL 32819. Call (407) 447-8946.",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/menu", label: "Menu" },
  { href: "/custom-cakes", label: "Custom Cakes" },
  { href: "/gallery", label: "Gallery" },
  { href: "/visit", label: "Visit Us" },
  { href: "/contact", label: "Contact" },
] as const;

export const DEMO_BANNER =
  "Independent Website Demonstration Concept — prepared for demonstration purposes only. This is not an existing, official, or approved website for Gostoso Bakery.";

export function getSiteUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://chungongf.github.io/gostoso-bakery-demo"
  );
}

export function mapsDirectionsUrl() {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.address)}`;
}

export function mapsEmbedUrl() {
  return `https://maps.google.com/maps?q=${encodeURIComponent(SITE.address)}&z=16&output=embed`;
}

export const DEMO_HOURS = [
  { day: "Monday – Friday", hours: "7:00 AM – 8:00 PM" },
  { day: "Saturday", hours: "7:00 AM – 9:00 PM" },
  { day: "Sunday", hours: "8:00 AM – 7:00 PM" },
] as const;
