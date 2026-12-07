// Existing Blue Llama page addresses (kept identical to the live site for SEO).
// Addresses without a route file yet open "page not found" for now.
export const PATHS = {
  home: "/",
  weddingPlanning: "/wedding-planner-indianapolis-and-chicago",
  corporateSocial: "/copy-of-wedding-planner-indianapolis",
  weddingPlannerIndy: "/weddingplannerindianapolis",
  corporateParties: "/corporate-events-private-parties",
  team: "/about",
  gallery: "/ourgallery",
  faq: "/faq",
  publications: "/publications",
  bookOnline: "/book-online",
  blog: "/blog",
  privacy: "/privacypolicy",
  sitemap: "/sitemap",
} as const;

// Booking remains on Jean’s original website until the booking page is supplied.
export const LIVE_BOOKING_URL = "https://www.bluellama.events/book-online";

export const NAV_ITEMS = [
  { label: "Home", href: PATHS.home },
  { label: "Wedding Planning", href: PATHS.weddingPlanning },
  { label: "Corporate & Social Event Planning", href: PATHS.corporateSocial },
  { label: "Our Team", href: PATHS.team },
  { label: "Gallery", href: PATHS.gallery },
] as const;

export const MORE_ITEMS = [
  { label: "FAQ", href: PATHS.faq },
  { label: "Publications", href: PATHS.publications },
  { label: "Blog", href: PATHS.blog },
  { label: "Book Online", href: PATHS.bookOnline },
] as const;

// Jean's social profiles, as linked from bluellama.events.
export const SOCIALS = [
  { label: "TikTok", href: "https://www.tiktok.com/@bluellamaevents" },
  { label: "Facebook", href: "https://www.facebook.com/bluellamaevents/" },
  { label: "Instagram", href: "https://www.instagram.com/bluellamaevents/" },
  { label: "YouTube", href: "https://www.youtube.com/@bluellamaevents" },
  { label: "Pinterest", href: "https://www.pinterest.com/jeanrivers7/pins/" },
] as const;
