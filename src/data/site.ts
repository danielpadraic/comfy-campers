export const site = {
  name: "Comfy Campers",
  domain: "comfycampersidaho.com",
  url: "https://comfycampersidaho.com",
  phone: "(208) 703-5309",
  phoneHref: "tel:+12087035309",
  email: "comfycampersidaho@gmail.com",
  emailHref: "mailto:comfycampersidaho@gmail.com",
  street: "8255 Ustick Rd",
  cityLine: "Nampa, ID 83687",
  address: "8255 Ustick Rd, Nampa, ID 83687",
  hours: "8 a.m. – 8 p.m. daily",
  hoursNote: "Customer service available after hours",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=8255+Ustick+Rd%2C+Nampa%2C+ID+83687",
  about:
    "We’re a Nampa family that grew up camping around Idaho. We rent clean, reliable trailers so you can get out of town without the hassle of owning one.",
  description:
    "Stay in a trailer at 8255 Ustick Rd in Nampa, or tow one and travel with it. On-the-road rates are three times the on-site price. Call (208) 703-5309.",
  slogan: "Explore · Rest · Repeat",
} as const;

export const mainNav = [
  { href: "/trailers", label: "Trailers" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerNav = [
  { href: "/trailers", label: "Trailers" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
] as const;
