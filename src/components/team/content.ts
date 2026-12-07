// Our Team page copy. Everything in the first block is Jean's own text from
// bluellama.events/about, word for word (links included). Everything in PENDING is a bracketed
// content Jean has not supplied yet — never fill it with invented people or text.
import { PATHS } from "@/components/home/site-links";

export const LABEL = "Our Team";
export const WELCOME = "Welcome!";
export const INTRO =
  "Since you’re here, we're guessing you have an event coming up and you either want to make it the best it can be or event planning is just not your cup of tea and you would like to turn over the reins to a professional.";

export const STATEMENT = "You're in the right place, my friend!";

/** A run of text, optionally a link (and optionally italic). */
export type Run = { text: string; href?: string; external?: boolean; italic?: boolean };

export const PHILOSOPHY: Run[][] = [
  [
    {
      text: "Our team knows how amazing it is to have a successful event and we believe everyone deserves that experience! We are relentless in making that a reality for our clients. We will be your guide and your advocate throughout the planning process.",
    },
  ],
  [
    { text: "When it comes to " },
    { text: "event planning", href: PATHS.corporateParties },
    {
      text: ", while the devil may be in the details – the finished product will include so much more than checking items off a to-do list. Whether it's corporate or ",
    },
    { text: "wedding planning", href: PATHS.weddingPlanning },
    {
      text: ", it is a truly personal experience for every individual involved, so personalizing every event is one of our core principles.",
    },
  ],
  [
    {
      text: "Our philosophy is to ensure your day is meaningful for you and memorable for your guests. We are all about helping our clients enjoy all the special moments of their event. We believe that relationships are built on moments and moments create memories that will span a lifetime.",
    },
  ],
];

export const PROOF_LABEL = "Voted one of the best in Indianapolis";
export const PROOF: Run[] = [
  { text: "Blue Llama Events was voted one of the best wedding and event planners in Indianapolis by the " },
  { text: "Indy A-List", href: "https://www.facebook.com/IndyAList/", external: true, italic: true },
  { text: " and " },
  { text: "Three Best Rated", italic: true },
  { text: " for personalized wedding planning, luxury and creative design for Indianapolis Indiana and surrounding area." },
];

// Jean's link row: same wording, order and destinations as her live page.
export const LINK_ROWS = [
  [
    { text: "Indianapolis Wedding Planners", href: PATHS.weddingPlannerIndy },
    { text: "Indianapolis Event Planners", href: PATHS.corporateParties },
  ],
  [
    { text: "Chicago Wedding Planners", href: PATHS.weddingPlannerIndy },
    { text: "Chicago Event Planners", href: PATHS.corporateParties },
  ],
] as const;

// ---- Meet the planners: Jean's own words from her live homepage ("what makes us special
// amongst wedding planners"), word for word with its links. Her live site has no personal bio. ----
export const SPECIAL = {
  leadIn: "What makes us special",
  headline: "amongst wedding planners",
  paragraphs: [
    [
      { text: "Blue Llama is recognized as a top luxury " },
      { text: "wedding planner", href: PATHS.weddingPlanning },
      { text: " in the Midwest. We specialize in cultural events, both weddings and " },
      { text: "corporate events", href: PATHS.corporateSocial },
      { text: " fusing multiple cultures and traditions." },
    ],
    [
      {
        text: "We love to bring families together to celebrate each other. Whether you are traditional or want a modernized wedding we work with you on all the details to make sure your event is everything you envision it. Find out why our clients and vendor partners consistently rate us as the best Indianapolis ",
      },
      { text: "wedding planners", href: "https://www.theknot.com/content/what-do-wedding-planners-do", external: true },
      { text: "." },
    ],
  ] as Run[][],
  culturesLabel: "We’ve planned weddings and other events showcasing many different cultures including:",
  cultures: ["Indian", "Pakistani", "Jewish", "Persian", "Egyptian and more."],
};

export const TEAM_LABEL = "The Team";

// ---- Not on Jean's live site: nobody on the team is named there. Add one entry per person when
// Jean sends names, roles and bios; until then the section shows her real team photograph. ----
export type Member = { id: number; name: string; role: string; bio: string };
export const PENDING: { members: Member[] } = { members: [] };
