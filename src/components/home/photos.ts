// Real photos and video from Jean's live site (bluellama.events), one per image slot.
// `source` records the live page each one came from, so originals can be requested from the client.
import closingPortrait from "@/assets/photos/closing_portrait.webp.asset.json";
import corporateAudience from "@/assets/photos/corporate_conference_audience.webp.asset.json";
import corporateConference from "@/assets/photos/corporate_conference_square.webp.asset.json";
import teamGroup from "@/assets/photos/team_portrait_group.webp.asset.json";
import corporateKayaks from "@/assets/photos/corporate_team_kayaks.webp.asset.json";
import corporateVirtual from "@/assets/photos/corporate_virtual_meeting.webp.asset.json";
import doorWedding from "@/assets/photos/door_wedding.webp.asset.json";
import galleryCelebration from "@/assets/photos/gallery_celebration.webp.asset.json";
import galleryCeremony from "@/assets/photos/gallery_ceremony.webp.asset.json";
import galleryCouple from "@/assets/photos/gallery_couple.webp.asset.json";
import galleryDetail from "@/assets/photos/gallery_detail.webp.asset.json";
import galleryReception from "@/assets/photos/gallery_reception.webp.asset.json";
import heroFilm from "@/assets/video/homepage_event_film.mp4.asset.json";
import heroFilmPoster from "@/assets/video/homepage_film_poster.webp.asset.json";
import lakesideTables from "@/assets/photos/hero_poster.webp.asset.json";
import love1 from "@/assets/photos/love_1.webp.asset.json";
import love2 from "@/assets/photos/love_2.webp.asset.json";
import love3 from "@/assets/photos/love_3.webp.asset.json";
import specialCeremony from "@/assets/photos/special_ceremony.webp.asset.json";
import specialDetail from "@/assets/photos/special_detail.webp.asset.json";
import specialFlorals from "@/assets/photos/special_florals.webp.asset.json";
import specialPlanner from "@/assets/photos/special_planner.webp.asset.json";
import specialPortrait from "@/assets/photos/special_portrait.webp.asset.json";
import specialTables from "@/assets/photos/special_tables.webp.asset.json";
import weddingCoordination from "@/assets/photos/wedding_coordination_couple.webp.asset.json";
import weddingGown from "@/assets/photos/wedding_concierge_gown.webp.asset.json";
import stepConsultation from "@/assets/photos/step_consultation.webp.asset.json";
import stepDay from "@/assets/photos/step_day.webp.asset.json";
import stepDesign from "@/assets/photos/step_design.webp.asset.json";
import stepDress from "@/assets/photos/step_dress.webp.asset.json";

export type Photo = { src: string; alt: string; width: number; height: number; source: string };

const p = (src: string, alt: string, width: number, height: number, source: string): Photo => ({
  src,
  alt,
  width,
  height,
  source,
});

// Client-uploaded homepage film; the playback offset is in seconds.
export const HERO_FILM = {
  src: heroFilm.url,
  poster: heroFilmPoster.url,
  startTime: 4,
  source: "Client-uploaded homepage film",
};

export const PHOTOS = {
  doorWedding: p(doorWedding.url, "Bride and groom in garlands smiling at each other", 1200, 1800, "/"),
  specialPortrait: p(specialPortrait.url, "Couple resting foreheads together, bride holding a bouquet", 1202, 1800, "/ourgallery"),
  specialCeremony: p(specialCeremony.url, "Couple seated on a decorated swing during a cultural ceremony", 874, 1280, "/"),
  specialDetail: p(specialDetail.url, "Reception tables with tall white floral centrepieces", 1800, 1202, "/ourgallery"),
  specialTables: p(specialTables.url, "Reception table with tall gold candelabra and white orchids", 1200, 1800, "/wedding-planner-indianapolis-and-chicago"),
  specialFlorals: p(specialFlorals.url, "Head table lined with white florals and candles", 486, 640, "/ourgallery"),
  specialPlanner: p(specialPlanner.url, "Blue Llama planner setting place cards on a reception table", 1200, 1800, "/"),
  stepDress: p(stepDress.url, "Planner helping the bride with her gown on the lawn", 431, 640, "/"),
  galleryReception: p(galleryReception.url, "Reception hall with chandeliers and set tables", 1800, 1200, "/ourgallery"),
  galleryCouple: p(galleryCouple.url, "Couple kissing under an umbrella", 1200, 1800, "/ourgallery"),
  galleryCeremony: p(galleryCeremony.url, "Couple in white wedding attire under falling petals", 436, 640, "/ourgallery"),
  galleryCelebration: p(galleryCelebration.url, "Guests dancing at an outdoor baraat", 1800, 1198, "/ourgallery"),
  galleryDetail: p(galleryDetail.url, "Bridal necklace and rings on a wedding invitation", 1200, 1800, "/ourgallery"),
  teamGroup: p(teamGroup.url, "Four members of the Blue Llama Events team standing behind a table of event photographs", 1522, 1080, "/about"),
  stepConsultation: p(stepConsultation.url, "The Blue Llama team meeting with clients around a table", 1800, 1200, "/"),
  stepDesign: p(stepDesign.url, "Fabric and paper swatch book open during design planning", 1800, 1013, "/ (homepage film, 0:19)"),
  stepDay: p(stepDay.url, "Planner guiding the bride and her father on the wedding day", 1800, 1200, "/"),
  love1: p(love1.url, "Bride and groom laughing together", 1800, 1198, "/"),
  love2: p(love2.url, "Bride and groom smiling at each other indoors", 1800, 1200, "/ourgallery"),
  love3: p(love3.url, "Couple walking hand in hand under white arches", 1800, 1200, "/ourgallery"),
  closingPortrait: p(closingPortrait.url, "Couple walking through a shower of confetti", 1201, 1800, "/ourgallery"),
  lakesideTables: p(lakesideTables.url, "Reception tables set under a tent beside the lake", 1920, 1080, "/"),
  weddingCoordination: p(weddingCoordination.url, "Couple in white wedding attire smiling under falling petals", 1200, 1565, "/wedding-planner-indianapolis-and-chicago"),
  weddingGown: p(weddingGown.url, "Wedding gown hanging from a staircase railing", 1200, 1546, "/wedding-planner-indianapolis-and-chicago"),
  corporateAudience: p(corporateAudience.url, "Audience watching a presentation at a conference", 2400, 1600, "/copy-of-wedding-planner-indianapolis"),
  corporateConference: p(corporateConference.url, "Audience listening to a speaker at a conference", 1200, 1200, "/corporate-events-private-parties"),
  corporateKayaks: p(corporateKayaks.url, "Team in kayaks raising their paddles together on a lake", 1800, 1202, "/copy-of-wedding-planner-indianapolis"),
  corporateVirtual: p(corporateVirtual.url, "Person joining a virtual team meeting on a laptop", 2000, 1334, "/copy-of-wedding-planner-indianapolis"),
} as const;
