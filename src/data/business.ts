/* Central source of truth for The Clean and Tidy Space.
   Every factual claim is labelled per ground rules:
   VERIFIED (with source URL) | INFERRED (with reasoning) | UNKNOWN
*/

export type FactLabel = "VERIFIED" | "INFERRED" | "UNKNOWN";

export interface SourcedFact {
  value: string;
  label: FactLabel;
  source?: string;
  note?: string;
}

export const BUSINESS = {
  name: "The Clean and Tidy Space",
  owner: {
    value: "Georgiana Viarba",
    label: "VERIFIED",
    source: "https://nextdoor.co.uk/pages/the-clean-and-tidy-space/",
    note: "Stated in Our Story on Nextdoor business page",
  } as SourcedFact,
  tagline: {
    value: "Your home should be the antidote of stress, not the cause of it!",
    label: "VERIFIED",
    source: "https://nextdoor.co.uk/pages/the-clean-and-tidy-space/",
    note: "Posted 16 Feb 2023 on Nextdoor",
  } as SourcedFact,
  facebookLine: {
    value:
      "Domestic cleaning services. Are you relocating, downsizing or you want to declutter and keep your home clean? I am here to help!",
    label: "VERIFIED",
    source: "https://www.facebook.com/Thecleanandtidyspace/",
    note: "Facebook page description via search snippet",
  } as SourcedFact,
  phoneDisplay: "07459 280006",
  phoneHref: "tel:+447459280006",
  whatsapp: "https://wa.me/447459280006",
  email: "thecleanandtidyspace@gmail.com",
  emailHref: "mailto:thecleanandtidyspace@gmail.com",
  emailFact: {
    value: "thecleanandtidyspace@gmail.com",
    label: "VERIFIED",
    source: "https://nextdoor.co.uk/pages/the-clean-and-tidy-space/photos/",
    note: "Shown on the business's own service flyers (cover + gallery images)",
  } as SourcedFact,
  phoneFact: {
    value: "+447459280006",
    label: "VERIFIED",
    source: "https://nextdoor.co.uk/pages/the-clean-and-tidy-space/",
    note: "Listed as business telephone + WhatsApp contact",
  } as SourcedFact,
  hours: {
    value: "Mon–Sat 8:00am–8:00pm, Sun Closed",
    label: "VERIFIED",
    source: "https://nextdoor.co.uk/pages/the-clean-and-tidy-space/",
  } as SourcedFact,
  hoursDetail: [
    { day: "Monday", time: "8:00am – 8:00pm" },
    { day: "Tuesday", time: "8:00am – 8:00pm" },
    { day: "Wednesday", time: "8:00am – 8:00pm" },
    { day: "Thursday", time: "8:00am – 8:00pm" },
    { day: "Friday", time: "8:00am – 8:00pm" },
    { day: "Saturday", time: "8:00am – 8:00pm" },
    { day: "Sunday", time: "Closed" },
  ],
  city: {
    value: "Bournemouth, England",
    label: "VERIFIED",
    source: "https://nextdoor.co.uk/pages/the-clean-and-tidy-space/",
  } as SourcedFact,
  londonService: {
    value: "London service — unconfirmed",
    label: "UNKNOWN",
    note: "Brief lists both Bournemouth and London. Only Bournemouth is verified. Owner must confirm London coverage before advertising it.",
  } as SourcedFact,
  inferredArea: {
    value: "Bournemouth + nearby BH postcodes (Poole, Christchurch, Southbourne, Boscombe — ask at quote)",
    label: "INFERRED",
    note: "Poole review exists (J.T., Poole). Nearby-town coverage inferred from typical Bournemouth cleaner radius. Must be confirmed by owner.",
  } as SourcedFact,
  services: [
    {
      value: "Weekly, fortnightly & one-off domestic cleaning",
      label: "VERIFIED",
      source: "https://nextdoor.co.uk/pages/the-clean-and-tidy-space/",
    },
    {
      value: "Decluttering & home organising",
      label: "VERIFIED",
      source: "https://nextdoor.co.uk/pages/the-clean-and-tidy-space/",
    },
    {
      value: "Move support: relocating & downsizing help",
      label: "VERIFIED",
      source: "https://www.facebook.com/Thecleanandtidyspace/",
    },
    {
      value: "Office cleaning (added Feb 2023 as team grew)",
      label: "VERIFIED",
      source: "https://nextdoor.co.uk/pages/the-clean-and-tidy-space/",
    },
    {
      value: "Airbnb / holiday-let turnovers",
      label: "VERIFIED",
      source: "https://nextdoor.co.uk/pages/the-clean-and-tidy-space/",
      note: "Via Nextdoor review: bungalow cleaned after Airbnb",
    },
    {
      value: "Professional carpet and upholstery cleaning",
      label: "VERIFIED",
      source: "https://nextdoor.co.uk/pages/the-clean-and-tidy-space/photos/",
      note: "Dedicated flyer advertises pro carpet + upholstery cleaning with extraction equipment",
    },
    {
      value: "End of tenancy cleaning",
      label: "VERIFIED",
      source: "https://nextdoor.co.uk/pages/the-clean-and-tidy-space/photos/",
      note: "Listed on the 'Our Services' flyer alongside one-off/deep, weekly and fortnightly",
    },
  ] as SourcedFact[],
  logo: {
    value: "Actual logo retrieved and used on this page",
    label: "VERIFIED",
    source: "https://nextdoor.co.uk/pages/the-clean-and-tidy-space/photos/",
    note: "Gold house + mop mark with 'The Clean and Tidy Space' wordmark. File: business_logo JPG from Nextdoor CDN (2048px). A vector/SVG original would sharpen large display.",
  } as SourcedFact,
  logoSourceUrl:
    "https://us1-photo.nextdoor.com/business_logo/4c/e2/4ce2ad209d66b3d9ee57987994392a16.jpg",
  brandColors: {
    value: "Brand gold #D89D35 + royal blue #0071BD",
    label: "VERIFIED",
    source: "https://nextdoor.co.uk/pages/the-clean-and-tidy-space/photos/",
    note: "Sampled from the actual logo file (gold #D89D35) and service flyers (blue #0071BD). Per owner request the site wears a coastal palette (white/mist/slate/calm teal #2E7D7B); brand gold kept for logo, stars and badges. All pairs re-checked to WCAG AA.",
  } as SourcedFact,
  pricing: {
    value: "No published pricing found",
    label: "UNKNOWN",
    note: "No prices on any public profile. Page uses fixed-quote-from-photos model. Owner must approve price bands before publishing.",
  } as SourcedFact,
  insurance: {
    value: "Insurance status unconfirmed",
    label: "UNKNOWN",
    note: "Not stated publicly. Do not claim insured until owner supplies proof.",
  } as SourcedFact,
  guarantee: {
    value: "No public guarantee found",
    label: "UNKNOWN",
    note: "48-hour Fix-It-Free promise on this page is PROPOSED and needs owner sign-off before going live.",
  } as SourcedFact,
  yearsInBusiness: {
    value: "Active at least since Aug 2021 (earliest public activity found)",
    label: "INFERRED",
    source: "https://nextdoor.co.uk/pages/the-clean-and-tidy-space/",
    note: "Aug 2021 recommendation thread. Formal start year UNKNOWN — ask owner.",
  } as SourcedFact,
  address: {
    value: "Street address not published",
    label: "UNKNOWN",
    note: "Only Bournemouth, England shown. Needed for Google Business Profile + NAP consistency.",
  } as SourcedFact,
  googleProfile: {
    value: "No Google Business Profile found",
    label: "UNKNOWN",
    note: "Searched brand + Bournemouth; no GBP located. Creating one is priority #1.",
  } as SourcedFact,
  socials: {
    instagram: "https://instagram.com/thecleanandtidyspace",
    facebook: "https://www.facebook.com/Thecleanandtidyspace/",
    nextdoor: "https://nextdoor.co.uk/pages/the-clean-and-tidy-space/",
  },
  realReview: {
    quote: "Georgiana cleaned my bungalow last week after Airbnb. She is amazing.",
    author: "J. T., Poole",
    context: "Nextdoor recommendation, Aug 2021",
    source: "https://nextdoor.co.uk/pages/the-clean-and-tidy-space/",
  },
  faves: {
    value: "1 Fave on Nextdoor",
    label: "VERIFIED",
    source: "https://nextdoor.co.uk/pages/the-clean-and-tidy-space/",
  } as SourcedFact,
};

export interface Competitor {
  name: string;
  url: string;
  rating: string;
  reviews: string;
  source: string;
  headline: string;
  cta: string;
  pricing: string;
  guarantee: string;
  strengths: string[];
  weakness?: string;
}

export const COMPETITORS: Competitor[] = [
  {
    name: "OneCall Cleaners",
    url: "https://onecallcleaners.com/",
    rating: "4.8–4.9",
    reviews: "136–139 Google reviews",
    source: "https://topratedhousecleaners.co.uk/england/dorset/bournemouth/ + https://onecallcleaners.com/",
    headline: "“HATE CLEANING? YOU'LL LOVE US! Reliable local cleaners since 2009”",
    cta: "Request Your Free Quote / Call 01202 144 144",
    pricing: "Regular from £22/hr; deep £195–£550; holiday-let £60–£150. Weekly avg £44–£66. Transparent tables.",
    guarantee: "48-hour deposit-back reclean-free + £50 off promo + half-price carpet upsell",
    strengths: ["16 yrs signal + 139 reviews = trust moat", "Published prices kill quote anxiety", "Named insurer (£1M Simply Business)", "No long-term contracts", "8am–10pm 7 days"],
    weakness: "Clean-only; no organising/decluttering angle",
  },
  {
    name: "Revive Services",
    url: "https://revive-services.co.uk/carpet-cleaning-bournemouth/",
    rating: "4.9",
    reviews: "55 Google reviews",
    source: "https://topratedhousecleaners.co.uk/england/dorset/bournemouth/",
    headline: "Carpet + deep-clean specialist positioning",
    cta: "Free quotes / call",
    pricing: "Carpet: 1 room from £25, 2 rooms £45, 3 rooms £65, stairs £25. Clear add-ons.",
    guarantee: "100% satisfaction promise (carpet page)",
    strengths: ["Specialist gear (hot-water extraction)", "Video updates praised in reviews", "DBS on request, uniformed techs", "Pet/child-safe products"],
    weakness: "Narrow specialist; weak on regular tidy + organise",
  },
  {
    name: "Cleanhome",
    url: "https://bournemouthfinder.co.uk/best-house-cleaning-services-in-bournemouth/",
    rating: "4.9",
    reviews: "40–42 Google reviews",
    source: "https://topratedhousecleaners.co.uk/england/dorset/bournemouth/",
    headline: "Long-established house-cleaning service (15+ yrs signal)",
    cta: "Call / profile enquiry",
    pricing: "Not published on listing (UNKNOWN — needs fetch)",
    guarantee: "Not stated publicly",
    strengths: ["15+ yr longevity signal", "‘Reliable and professional’ 5-star language", "Simple domestic focus"],
    weakness: "Low pricing transparency; no offer/hook visible",
  },
  {
    name: "Toughmuck Cleaning",
    url: "https://bournemouthfinder.co.uk/best-house-cleaning-services-in-bournemouth/",
    rating: "4.8",
    reviews: "402 reviews (largest count in set)",
    source: "https://bournemouthfinder.co.uk/best-house-cleaning-services-in-bournemouth/",
    headline: "Volume + in-person service + online quotes",
    cta: "Online quote",
    pricing: "Quote-based (bands not in listing)",
    guarantee: "Not stated in listing",
    strengths: ["402 reviews = social-proof leader", "7+ yrs + online quote route", "Broad domestic + commercial"],
    weakness: "Scale suggests rotating teams, less personal",
  },
  {
    name: "Maid2Clean Bournemouth (agency model)",
    url: "https://www.maid2clean.co.uk/domestic-cleaning/bournemouth/",
    rating: "4.7 (66 reviews, per finder) / mixed Trustpilot nationally",
    reviews: "66 (finder) + national Trustpilot volume",
    source: "https://bournemouthfinder.co.uk/best-house-cleaning-services-in-bournemouth/ + https://uk.trustpilot.com/review/maid2clean.co.uk",
    headline: "Vetted & insured house cleaners around Bournemouth — 91% recommend",
    cta: "Find/apply funnel (agency matching)",
    pricing: "Competitive hourly; exact Bournemouth rate via quote",
    guarantee: "Replacement cleaner if match fails (agency promise)",
    strengths: ["National brand + fast matching", "Rich local testimonial wall (punctual, trustworthy, thorough)"],
    weakness: "Agency = rotating strangers; Trustpilot flags lateness, no supplies, vetting fears",
  },
];

export const PAIN_POINTS = [
  {
    pain: "Cleaners arrive late — or never show up",
    evidence: "Trustpilot: ‘arrived an hour late’, ‘30 mins late’, ‘charged £234, never turned up’ (Cleaners London / Maid2Clean / CMH reviews)",
    sources: ["https://www.trustpilot.com/review/cleanerslondon.com", "https://uk.trustpilot.com/review/maid2clean.co.uk"],
  },
  {
    pain: "Surprise pricing & on-the-day upsells",
    evidence: "‘asked for double the price or they will leave’, ‘£90 more to complete the job’, ‘£50 on top’ demanded on site",
    sources: ["https://smart.reviews/business/cleanerslondon.com", "https://www.trustpilot.com/review/maincleaners.co.uk"],
  },
  {
    pain: "Surface-only cleans — dirt left behind",
    evidence: "‘cleaned around items’, ‘tops of mirrors / under radiators untouched’, ‘landlord classed it domestic, some effort made’",
    sources: ["https://www.yell.com/biz/cleaners-of-london-london-8798332/", "https://ie.trustpilot.com/review/cmhcleaning.co.uk"],
  },
  {
    pain: "Strangers, no trust signals",
    evidence: "‘does not vet cleaners’, ‘no background checks’, ‘refused refund’, ‘couldn’t reach them via phone’",
    sources: ["https://uk.trustpilot.com/review/maid2clean.co.uk", "https://uk.trustpilot.com/review/housecleanerlondon.co.uk"],
  },
];

export const FIVE_STAR_LANGUAGE = [
  { phrase: "“She is amazing”", source: "J.T., Poole on Nextdoor — client's own review" },
  { phrase: "“Always punctual, a lovely person and honest”", source: "Maid2Clean Bournemouth reviews" },
  { phrase: "“Does exactly what you ask… gets on with exactly what is needed”", source: "Maid2Clean Bournemouth reviews" },
  { phrase: "“Thorough… attention to detail… sparkling”", source: "Top-rated Bournemouth set (OneCall / Revive / Cleanhome praise tags)" },
  { phrase: "“Trustworthy… fast… amazing job… would definitely recommend”", source: "Bournemouth 5-star corpus" },
];

export const UNKNOWNS_CHECKLIST = [
  { item: "Hi-res logo original (SVG/PNG, transparent)", why: "Actual JPG logo retrieved from Nextdoor and used on-page. A vector original would sharpen large display + print.", priority: "Medium" },
  { item: "Brand fonts (colours now VERIFIED from logo)", why: "Gold #D89D35 + blue #0071BD sampled from real files; site re-themed to match. Font names still unknown.", priority: "Low" },
  { item: "More real photos: team, before/after, supplies, van", why: "3 real job photos retrieved from Nextdoor now power the hero slider. Fresh before/afters remain the highest-impact asset.", priority: "High" },
  { item: "Confirm service area: Bournemouth-only or + London?", why: "Brief lists both. Only Bournemouth verified. Do not advertise London until confirmed.", priority: "Critical" },
  { item: "Street address / postcode for NAP + GBP", why: "Required for LocalBusiness schema + map pack. Currently Bournemouth-only.", priority: "Critical" },
  { item: "Price bands or ‘starting at’ per service", why: "Competitors publish prices. Fixed-quote model works, but bands reduce friction.", priority: "High" },
  { item: "Insurance proof (provider + cover level)", why: "Cannot claim insured/vetted without proof — and the redesign's trust badges stay locked until then. Supply documents to unlock them.", priority: "Critical" },
  { item: "Guarantee sign-off (proposed 48-hr Fix-It-Free)", why: "Page shows it as PROPOSED. Needs terms: window, scope, exclusions.", priority: "High" },
  { item: "Exact inclusions per service (checklists)", why: "Prevents ‘you didn’t do X’ disputes — the #1 1-star driver.", priority: "Medium" },
  { item: "Supplies & equipment policy", why: "Customers ask: do you bring products/hoover? State it to avoid agency complaints.", priority: "Medium" },
  { item: "Availability / lead time / same-week slots", why: "Enables urgency (‘3 slots left this week’) only if true.", priority: "Medium" },
  { item: "Review permission + Google review link", why: "Only 1 Nextdoor review on file. Need 10+ Google reviews to compete with 40–400.", priority: "Critical" },
  { item: "Years in business / founding date", why: "Earliest proof Aug 2021. Exact date needed for trust line.", priority: "Low" },
  { item: "Pet, keys & parking policy", why: "Top FAQ objections. One line each removes booking friction.", priority: "Low" },
  { item: "Live domain + canonical URL", why: "Page currently uses a placeholder canonical. Needed for indexing, GBP website link and ad landing URL.", priority: "High" },
];

export const AB_TESTS = [
  {
    rank: 1,
    name: "Hero CTA: ‘Get my fixed quote on WhatsApp’ vs ‘Get my free quote’",
    hypothesis: "Naming WhatsApp + ‘fixed’ attacks the market's #1 anxiety (surprise pricing) and matches verified contact behaviour (owner replies on WhatsApp).",
    metric: "Quote-start rate (form view + WhatsApp click)",
    expected: "High — CTA clarity is the biggest lever for cold Meta/flyer traffic.",
  },
  {
    rank: 2,
    name: "Risk reversal on/off: 48-hr Fix-It-Free strip below hero",
    hypothesis: "OneCall wins with a 48-hr guarantee. A matching promise (if owner-approved) should lift form submits from comparison shoppers.",
    metric: "Form submit rate",
    expected: "High — directly counters ‘surface-only clean, no refund’ reviews.",
  },
  {
    rank: 3,
    name: "Social proof: real-photo + Nextdoor review vs placeholder trio",
    hypothesis: "One real attributed review + honest ‘new reviews loading’ outperforms three generic placeholders by feeling truthful.",
    metric: "Scroll-to-quote + call-click rate",
    expected: "Medium — trust matters most once traffic has intent (Google/GBP).",
  },
];
