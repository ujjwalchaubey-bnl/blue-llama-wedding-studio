import type { Photo } from "@/components/home/photos";
import image1 from "@/assets/pages/publications-1.webp.asset.json";
import image2 from "@/assets/pages/publications-2.webp.asset.json";
import image3 from "@/assets/pages/publications-3.webp.asset.json";
import image4 from "@/assets/pages/publications-4.webp.asset.json";
import image5 from "@/assets/pages/publications-5.webp.asset.json";
import image6 from "@/assets/pages/publications-6.webp.asset.json";
export const PHOTOS = [
{ src: image1.url, alt: "Screenshot 2020-11-09 140214.png", width: 789, height: 525, source: "/publications" },
{ src: image2.url, alt: "Teague Wedding Newfields Aubrey Lynn Photography", width: 1800, height: 1202, source: "/publications" },
{ src: image3.url, alt: "AB0_1919.jpg", width: 1198, height: 1800, source: "/publications" },
{ src: image4.url, alt: "South Asian Bridal", width: 377, height: 517, source: "/publications" },
{ src: image5.url, alt: "South Asian Bridal Annual Edition", width: 766, height: 513, source: "/publications" },
{ src: image6.url, alt: "Teague Wedding Newfields Aubrey Lynn Photography-42 (1).jpg", width: 1207, height: 1800, source: "/publications" }
] as const satisfies readonly Photo[];
export const INTRO = ["We are immensely grateful for our clients that allow us to create memorable and stunning event memories for them.", "And to the vendor teams who work tirelessly to bring the visions to life. It is wonderful to work in a space where creativity knows no bounds."] as const;
export const SPOTLIGHT = "Discover the breathtaking wedding of Paola & Jeff Teague featured on the cover of Style Me Pretty. Blue Llama Events capitalized on every magical moment, from the stunning venue to the heartfelt vows, ensuring the special day is forever etched in memories. Experience the epitome of elegance and romance with our expert wedding planning. Check out:";
export const FEATURES = [{"heading": "Chicago Style Weddings", "year": "2025", "text": "Chicago Style Wedding Publication", "href": "https://www.chicagostyleweddings.com/mandap-marble-at-chicago-history-museum/", "photo": 2}, {"heading": "Style Me Pretty", "year": "2023", "text": "Style Me Pretty Front Cover Publication", "href": "http://www.stylemepretty.com/2023/11/14/chic-black-and-white-wedding-with-lavish-floral-designs/", "photo": 1}, {"heading": "South Asian Bridal", "year": "2019", "text": "2019 South Asian Bridal Annual Edition", "href": "https://issuu.com/southasianbridemagazine/docs/summer24_pdl", "photo": 4}] as const;
export const RIBBON = [PHOTOS[0], PHOTOS[2], PHOTOS[1], PHOTOS[4], PHOTOS[3], PHOTOS[5]] as const;
