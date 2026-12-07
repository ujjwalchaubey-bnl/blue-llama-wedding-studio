// Jean's own words from bluellama.events/wedding-planner-indianapolis-and-chicago and /faq,
// word for word. Only edit: her typo "Managment" is spelled "Management".
export const INTRO = {
  opening:
    "At Blue Llama Events, we offer professional wedding planning and coordination services designed to support couples at every stage of the planning process.",
  statementLead:
    "Whether you’re looking for full-service wedding planning or expert coordination leading up to the big day, our team is here to ensure your wedding is thoughtfully planned, beautifully executed, and",
  statementEmphasis: "completely stress-free.",
  serve:
    "We proudly serve couples looking for wedding planners, wedding coordinators, and day-of wedding support, with customizable services tailored to your vision, timeline, and needs.",
} as const;

export const FULL_PLANNING = {
  text: "Our Full Wedding Planning and Coordination service is ideal for couples who want hands-on guidance from start to finish. From the initial planning stages through the final send-off, we manage the details so you can enjoy the experience.",
  items: [
    "Project Management",
    "Client & Vendor Communication",
    "On-Site Coordination",
    "Detailed Timeline & Run of Show",
    "Design & Layout Planning",
    "Digital Planning Tools",
    "Risk Management & Contingency Planning",
    "Vendor Management & Coordination",
    "Event Monitoring",
    "Guest List & RSVP Management",
    "Room Block Coordination",
    "Save the Dates & Invitations",
    "Wedding Party Coordination",
    "Marriage License & Ritual Items",
    "Vendor Assistance",
  ],
} as const;

export const COORDINATION = {
  text: "Our Wedding Coordination service (sometimes referred to as month-of or day-of coordination) is perfect for couples who have planned their wedding but want a professional team to take over the final details and execution.",
  items: [
    "Project Oversight",
    "Client & Vendor Communication",
    "On-Site Coordination",
    "Rehearsal Management",
    "Vendor Management",
    "Guest & Itinerary Management",
    "Wedding Party Coordination",
    "Day-Of Oversight",
    "Marriage License & Ritual Items",
    "Day-Of Timeline Management",
    "Event Monitoring",
  ],
} as const;

export const CONCIERGE = {
  text: [
    "Our Bridal Concierge is included in all our wedding planning and coordination services.",
    "We are dedicated exclusively to the couple on the wedding day, ensuring you feel supported, polished, and taken care of from start to finish.",
  ],
  items: [
    "Wedding dress steaming, pressing, and last minute wardrobe fixes",
    "Bustle assistance, gown pinning, and attire adjustments throughout the day",
    "Pinning corsages and boutonnieres",
    "Delivering welcome bags to hotels on your behalf",
    "Coordinating with hotel staff for guest check-ins and suite readiness",
    "Overseeing hair and makeup timelines for the wedding party",
    "Managing tuxedo pickup and attire logistics as needed",
    "Tracking vendor deliveries, setup, and tear downs across one or multiple venues",
    "Managing gifts, cards, envelopes, and personal belongings at the end of the evening",
    "Emergency kit management and on-the-spot problem solving",
    "Personalized, hands-on support for the couple during key moments",
  ],
} as const;

// Supplied by the client for this page.
export const CHOICES = [
  {
    title: "Full Planning",
    text: "You want hands-on guidance from the start — design, vendors, budget and every decision, with a planner beside you the whole way.",
  },
  {
    title: "Coordination",
    text: "You’ve planned it yourselves and want a professional team to take over the final details and run the day, so you can actually enjoy it.",
  },
] as const;

export const FAQS = [
  {
    q: "What is full service event planning and design?",
    a: "Full service event planning and design allows us to help you through the entire process of planning & design. We will provide all of the services included managing the timeline for planning, the event day as well as budgeting, researching, selection of vendors, contract negotiation and review, and event design. We attend vendor meetings all the way through final consultations. You make all the decisions and we help you to keep you on track in the planning phases.",
  },
  {
    q: "What is event or wedding coordination?",
    a: "Wedding coordination allows you to plan all of the major events of the day with someone on your side to email with questions and then we take over executing those for you 1-3 months before your wedding. This includes us creating a timeline, working with all your vendors to ensure timely arrival and departure, setting up any items at your ceremony or reception, executing all of the major events of your day, and getting all your personal items to the correct people at the end of the night. We will be sure that you and your family and friends only think about fun!",
  },
  {
    q: "Is a wedding coordinator or planner needed if the venue offers a Venue Coordinator?",
    a: "Venue coordinators coordinate all things related to the venue but that is usually where their responsibilities end. Throughout working with venue coordinators, we are an advocate for you and we ensure your wedding day is planned as you would like it to be with each vendor. We will ensure all the details are executed as you'd like not just the venue side but all the additional details that are outside their responsibilities.",
  },
] as const;

// Rotating lines beside the image pair. All three are Jean's own words from this page and the
// homepage. When she supplies real client quotes, replace these entries (add `by` for the name);
// the section needs no redesign.
export type RotatingLine = { text: string; by?: string };
export const ROTATING_LINES_INTERVAL_MS = 3000;
export const ROTATING_LINES: readonly RotatingLine[] = [
  { text: "Thoughtfully planned, beautifully executed, and completely stress-free." },
  { text: "We manage the details so you can enjoy the experience." },
  { text: "Whimsical by name, meticulous by nature." },
];
