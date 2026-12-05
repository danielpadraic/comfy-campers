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
    "Comfy Campers is a family-owned business run by Idaho natives who grew up camping and exploring the outdoors. We’re based in Nampa and rent quality, reliable trailers so families can make memories and get out and see more of Idaho and the rest of the country.",
  description:
    "Family-owned trailer rentals in Nampa, Idaho. Clean campers for weekends and longer trips, with pickup at 8255 Ustick Rd. Call (208) 703-5309.",
  slogan: ["Explore", "Rest", "Repeat"],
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
