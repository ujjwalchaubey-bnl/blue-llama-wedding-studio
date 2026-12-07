import type { Photo } from "@/components/home/photos";
import image1 from "@/assets/pages/corporate-events-private-parties-1.webp.asset.json";
import image2 from "@/assets/pages/corporate-events-private-parties-2.webp.asset.json";
import image3 from "@/assets/pages/corporate-events-private-parties-3.webp.asset.json";
import image4 from "@/assets/pages/corporate-events-private-parties-4.webp.asset.json";
import image5 from "@/assets/pages/corporate-events-private-parties-5.webp.asset.json";
import image6 from "@/assets/pages/corporate-events-private-parties-6.webp.asset.json";
import image7 from "@/assets/pages/corporate-events-private-parties-7.webp.asset.json";
import image8 from "@/assets/pages/corporate-events-private-parties-8.webp.asset.json";
import image9 from "@/assets/pages/corporate-events-private-parties-9.webp.asset.json";
import image10 from "@/assets/pages/corporate-events-private-parties-10.webp.asset.json";
import image11 from "@/assets/pages/corporate-events-private-parties-11.webp.asset.json";
import image12 from "@/assets/pages/corporate-events-private-parties-12.webp.asset.json";
export const PHOTOS = [
{ src: image1.url, alt: "Corporate Conferences & Product Promotions", width: 1800, height: 1800, source: "/corporate-events-private-parties" },
{ src: image2.url, alt: "Corporate Parties & Employee Fun Days", width: 1800, height: 1350, source: "/corporate-events-private-parties" },
{ src: image3.url, alt: "Virtual Team Meeting Events", width: 1800, height: 1200, source: "/corporate-events-private-parties" },
{ src: image4.url, alt: "Event-management-blue-llama", width: 940, height: 627, source: "/corporate-events-private-parties" },
{ src: image5.url, alt: "Expo Event Planning", width: 1800, height: 1200, source: "/corporate-events-private-parties" },
{ src: image6.url, alt: "Corporate Event", width: 480, height: 640, source: "/corporate-events-private-parties" },
{ src: image7.url, alt: "Business Event Planner", width: 1800, height: 1202, source: "/corporate-events-private-parties" },
{ src: image8.url, alt: "Corporate Event Planner", width: 640, height: 427, source: "/corporate-events-private-parties" },
{ src: image9.url, alt: "Party Event Planner", width: 1800, height: 1350, source: "/corporate-events-private-parties" },
{ src: image10.url, alt: "Event Party Planning", width: 1024, height: 768, source: "/corporate-events-private-parties" },
{ src: image11.url, alt: "Events Planning", width: 480, height: 640, source: "/corporate-events-private-parties" },
{ src: image12.url, alt: "Corporate expo Event Planning", width: 960, height: 642, source: "/corporate-events-private-parties" }
] as const satisfies readonly Photo[];
export const BLOCKS = [{"heading": "Corporate Conferences & Product Promotions", "lead": "", "leadLinks": [], "text": "We think outside the box and so should you. Remember that an \u201coccasion\u201d can speak to any number of different events including conferences, product launches and fashion shows. We\u2019re here to help you with all of your event management needs.", "links": [{"text": "event management", "href": "https://share.google/021Oq0YtehJPLNl8c"}]}, {"heading": "Corporate Parties & Employee Fun Days", "lead": "", "leadLinks": [], "text": "Show your staff how much you appreciate them. From beginning to end we will design the perfect event for your team.", "links": []}, {"heading": "Virtual Events", "lead": "", "leadLinks": [], "text": "This is great for employee parties and organizational meetings. Our team will create an agenda that will achieve your company goals. This can be pre recorded or a live stream and we customize each event for each client, the creative options are endless.", "links": []}] as const;
// Approved draft labels from the brief.
export const EYEBROW = "MAKE IT THE ONE PEOPLE REMEMBER";
export const GRID = PHOTOS.slice(3);
