import type { Faq } from "./site";
import type { ProofItem } from "./locations";

export interface ServicePage {
  slug: string;
  shortName: string; // used on cards and in nav
  title: string; // 60 chars or less, brand added by template
  description: string; // 155 chars or less
  eyebrow: string;
  h1: string;
  tagline: string;
  heroImage: string;
  heroAlt: string;
  // Optional real photo shown uncropped after the first intro section (e.g. a portrait-shaped
  // photo that would crop badly as the 4:3 hero).
  featureImage?: { src: string; alt: string; width: number; height: number };
  cardBlurb: string; // may contain {town}
  intro: { heading: string; paragraphs: string[] }[];
  includes?: { heading: string; items: { label: string; text: string }[] };
  why: { heading: string; items: { title: string; body: string }[] };
  pricing: { heading: string; text: string };
  faqs: Faq[];
  faqHeading?: string; // optional FAQ section heading; defaults to "Common questions about <h1>"
  proof: ProofItem[];
  related: { label: string; href: string }[];
  cta: { heading: string; text: string; button: string };
  serviceType: string;
  hasOwnPage?: boolean; // a static route under src/app/sessions/<slug> renders this service
}

const pricingNote =
  "Every package includes professionally edited images in a private online gallery with full print rights. A $50 travel fee may apply. If you're curious, just ask!";

export const services: Record<string, ServicePage> = {
  "newborn-photography": {
    slug: "newborn-photography",
    hasOwnPage: true,
    shortName: "Newborn Sessions",
    title: "Skokie Newborn Photographer, North Shore",
    description:
      "In-home newborn photography in Skokie, Evanston, Wilmette and Chicago's North Shore. Gentle, natural light sessions, baby-led timing. From $300.",
    eyebrow: "Skokie and Chicago North Shore",
    h1: "Newborn Photography",
    tagline: "The tiny details you will want to remember forever.",
    heroImage: "/photos/parents-newborn-window.jpg",
    heroAlt: "In-home newborn photographer Skokie, parents holding newborn by window light",
    cardBlurb: "Gentle, in-home newborn photography for {town} families welcoming a new baby.",
    intro: [
      {
        heading: "What a newborn session feels like",
        paragraphs: [
          "Your baby just got here. Everything is new, a little chaotic, and completely beautiful. The last thing you need is to pack a diaper bag and drive across town for photos.",
          "That's why I come to you. I'll show up at your home in Skokie, Evanston, Wilmette, or anywhere on the North Shore with everything I need. You stay in your pajamas if you want. Your baby stays comfortable in the space they already know. And I work around their schedule: feeding breaks, diaper changes, nap time. None of it is a problem. All of it is expected.",
          "The result? Photos that feel exactly like those first days actually feel. Quiet, warm, and full of a love so big it surprises you.",
        ],
      },
      {
        heading: "The best time for newborn photos",
        paragraphs: [
          "The sweet spot is 5 to 14 days old. During this window, babies are sleepier, curlier, and still have that brand-new softness that disappears faster than you'd think. I can gently pose them in those tucked, cozy positions that look so natural because they just spent nine months like that.",
          "That said, if your baby is three weeks old and you haven't booked yet, don't panic. We can absolutely still do a beautiful session. It just might look a little different, and that's perfectly fine.",
          "I recommend reaching out during your third trimester so we can get a tentative date on the calendar. Once your baby arrives, we'll confirm the real date together.",
        ],
      },
    ],
    includes: {
      heading: "What you get",
      items: [
        { label: "In-home session", text: "I come to you, no studio needed" },
        { label: "Baby-led timing", text: "we follow your newborn's cues, not a shot list" },
        { label: "Gentle, natural posing", text: "no props, no forced positions, just your baby being brand new" },
        { label: "Family and sibling photos", text: "we'll capture the whole crew together" },
        { label: "Detail shots", text: "tiny toes, curled fingers, that impossibly soft skin" },
        { label: "Professionally edited images", text: "delivered in a private online gallery" },
        { label: "Full print rights", text: "print whatever you want, wherever you want" },
      ],
    },
    why: {
      heading: "What makes in-home newborn photos work",
      items: [
        {
          title: "Dark rooms are the number one worry, and the easiest fix.",
          body: "Nearly every home has one window with enough light. I find it, turn off the overhead lights so skin tones stay true, and work within a few feet of it. One good window is all your living room needs.",
        },
        {
          title: "The 5 to 14 day window closes fast.",
          body: "That is why I hold a tentative date during your third trimester instead of waiting for the birth announcement. If baby arrives early or late, we shift.",
        },
        {
          title: "Safety comes before any pose.",
          body: "No props, no balancing, no stacked positions. Every pose is one your baby can hold on their own on a safe surface, with a parent always within reach.",
        },
        {
          title: "Siblings need their own plan.",
          body: "A toddler meeting the camera and a new baby on the same afternoon is a lot. I photograph sibling and family frames first while everyone is fresh, then let the big kid go play while we do the quiet baby details.",
        },
        {
          title: "Feeding and fussing are part of the session, not interruptions.",
          body: "I book newborn sessions with generous time so a feed or a diaper change never means we run out of light or patience.",
        },
      ],
    },
    pricing: {
      heading: "Newborn session pricing",
      text: `Sessions start at $300 for a mini session and go up to $550 for a full session with extended coverage and more edited images. ${pricingNote}`,
    },
    faqs: [
      {
        question: "When should I book my newborn session?",
        answer:
          "Book during your third trimester, ideally around 30 to 34 weeks. We'll set a tentative date based on your due date, then confirm once your baby arrives. The best window for photos is 5 to 14 days old.",
      },
      {
        question: "How much does newborn photography cost in the Chicago area?",
        answer:
          "My newborn sessions run from $300 to $550 depending on length and the number of edited images. Published Chicago cost guides put typical newborn sessions anywhere from a few hundred dollars for a mini session to well over $1,000 for studio packages with products, so an in-home lifestyle session is usually the more affordable route.",
      },
      {
        question: "Do I need to have a clean house?",
        answer:
          "No. I only need a small area near a window with good natural light. I'll move things around if needed. Your home doesn't need to be magazine-ready. It needs to be yours.",
      },
      {
        question: "What if my baby won't sleep or is fussy?",
        answer:
          "That's completely normal and expected. We go at your baby's pace. If they need to eat, we pause. If they need to be held, we adjust. Some of my favorite images come from those wide-awake, curious moments.",
      },
      {
        question: "Can we include siblings and family photos?",
        answer:
          "Absolutely. I always build in ample time for family shots and sibling photos. These are some of the most meaningful images from a newborn session.",
      },
      {
        question: "How long does the session last?",
        answer:
          "Newborn sessions typically run 1.5 to 2 hours depending on the baby's mood. There's no clock running. We take whatever time we need.",
      },
      {
        question: "Where do you photograph newborn sessions?",
        answer:
          "Primarily in-home throughout Skokie, Evanston, Wilmette, Lincolnwood, and the greater North Shore. Your baby is most comfortable at home, and the photos feel more personal and authentic.",
      },
    ],
    proof: [
      {
        title: "In-home newborn session in Skokie",
        href: "/gallery/newborn/cooper-family-welcome-baby-billie",
        blurb: "Baby Billie at home with her family by the window light.",
      },
      {
        title: "Downtown Chicago newborn session",
        href: "/gallery/newborn/nemsick-family-welcome-baby-henry",
        blurb: "Baby Henry at home in the city, sibling included.",
      },
      {
        title: "In-home newborn lifestyle session",
        href: "/gallery/newborn/hoffman-family-welcome-baby-ava",
        blurb: "Baby Ava's first days at home.",
      },
    ],
    related: [
      { label: "View the Newborn Gallery", href: "/gallery/newborn" },
      { label: "When to Book Newborn Photos", href: "/blog/when-to-book-newborn-photos-what-to-expect" },
      { label: "Maternity Photography", href: "/sessions/maternity-photography" },
      { label: "Sessions and Pricing", href: "/sessions" },
    ],
    cta: {
      heading: "Ready to capture these first days?",
      text: "I'd love to hear about your growing family and start planning your session. Reach out during your pregnancy or after delivery so we can save your spot.",
      button: "Let's Talk",
    },
    serviceType: "Newborn Photography",
  },

  "family-photography": {
    slug: "family-photography",
    hasOwnPage: true,
    shortName: "Family Sessions",
    title: "Skokie Family Photographer, North Shore",
    description:
      "Natural, relaxed family photography in Skokie, Evanston, Wilmette and Chicago's North Shore. Outdoor and in-home sessions in natural light. From $300.",
    eyebrow: "Skokie and Chicago North Shore",
    h1: "Family Photography",
    tagline: "Real moments with the people who matter most.",
    heroImage: "/photos/family-plaza-swinging.jpg",
    heroAlt: "Skokie family photographer, parents swinging toddler during outdoor family session",
    cardBlurb: "Capture your family's real connection at {town} parks, in your backyard, or at home.",
    intro: [
      {
        heading: "What a family session actually looks like",
        paragraphs: [
          "Nobody stands in a line and says cheese.",
          "A session with me looks like your family being your family: walking through a park, sitting on a blanket, kids running ahead, someone tickling someone, everyone laughing. I guide you gently (\"walk toward me,\" \"whisper something silly to each other\") but I never force a pose that doesn't feel like you.",
          "I photograph families throughout Skokie, Evanston, Wilmette, and the North Shore. At parks you already love, in your own backyard, or inside your home where the real life happens. The location should feel natural to your family, not like a backdrop you drove an hour to find.",
          "The photos you get back? They look like your family on your best day.",
        ],
      },
      {
        heading: "Every kind of family",
        paragraphs: [
          "Whether it's just the three of you or a four-generation gathering at grandma's house, family sessions are designed to be flexible. I regularly photograph growing families with young kids, extended families and multigenerational groups, couples without kids who want beautiful portraits together, siblings with all their chaotic energy, and families going through transitions who want to freeze a moment in time.",
          "Your family doesn't need to be \"picture perfect.\" They need to be present. I'll handle the rest.",
        ],
      },
    ],
    includes: {
      heading: "How family sessions work",
      items: [
        { label: "Outdoor sessions", text: "parks throughout the North Shore offer incredible backdrops. I know the best spots in Skokie (Emily Oaks Nature Center, Laramie Park), Evanston, Wilmette, and beyond. Golden hour, that warm light about an hour before sunset, makes everything glow." },
        { label: "In-home sessions", text: "some of my favorite family photos happen on the couch, in the kitchen, or on the front porch. These sessions capture the everyday moments that feel ordinary now and priceless later." },
        { label: "Wardrobe guidance", text: "for Classic and Full sessions, I'll help you coordinate outfits before the session so everything looks intentional without looking overdone. Think warm neutrals, soft textures, nothing too matchy." },
      ],
    },
    why: {
      heading: "What makes family photos work",
      items: [
        {
          title: "Midday sun is the fastest way to squinting and shadows.",
          body: "I schedule outdoor sessions in the last hour or so before sunset, or the first hour after sunrise for early risers, and I pick spots with open shade for the rare midday slot.",
        },
        {
          title: "Toddlers have about twenty good minutes.",
          body: "So we use them first. Family and sibling frames happen at the start, and the rest of the session is built around walking, playing and following their lead.",
        },
        {
          title: "Matching outfits flatten everyone.",
          body: "Coordinated colors and mixed textures photograph far better than identical shirts. Classic and Full sessions include wardrobe help so nobody has to guess.",
        },
        {
          title: "Popular parks are crowded when the light is best.",
          body: "I know the quiet corners of the busy parks and the underused ones, and I will suggest a weekday evening when weekends are packed.",
        },
        {
          title: "Some parks need a photography permit.",
          body: "The Chicago Botanic Garden, the Cook County forest preserves and some lakefront parks have rules for professional sessions. I check before we book so the day stays simple.",
        },
      ],
    },
    pricing: {
      heading: "Family session pricing",
      text: `Sessions start at $300 for a 30-minute mini session, perfect for seasonal updates and quick family portraits. The Classic session ($425, 60 minutes) is the most popular choice for families who want more relaxed coverage and time to capture real moments. The Full session ($550, 90 minutes) is ideal for extended families and multigenerational groups. ${pricingNote}`,
    },
    faqs: [
      {
        question: "What should we wear for family photos?",
        answer:
          "Coordinate, don't match. Pick 2 to 3 complementary colors in soft, warm tones: cream, olive, rust, navy, mustard. Avoid logos, neon, and all-white (it reflects light and washes everyone out). I provide wardrobe guidance with Classic and Full sessions.",
      },
      {
        question: "How much do family photos cost?",
        answer:
          "My family sessions run from $300 for a 30-minute mini to $550 for a 90-minute full session, with edited images and print rights included. Published 2026 cost guides put a typical professional family session in the United States somewhere between about $300 and $750, with big-city studios often higher.",
      },
      {
        question: "My kids won't sit still. Is that okay?",
        answer:
          "That's the best-case scenario. I don't need kids to sit still. I need them to be themselves. Running, climbing, laughing, refusing to cooperate and then suddenly hugging their sibling? That's the good stuff.",
      },
      {
        question: "When is the best time for outdoor family photos?",
        answer:
          "Golden hour, about 60 to 90 minutes before sunset. The light is warm, soft, and flattering for everyone. I'll suggest the ideal time based on the season and your session date.",
      },
      {
        question: "How far in advance should I book?",
        answer:
          "For fall sessions (the most popular), I recommend booking in August or early September. For other seasons, 2 to 3 weeks ahead usually works. Holiday card sessions should be booked by early October.",
      },
      {
        question: "Where do you shoot family sessions?",
        answer:
          "Throughout Skokie, Evanston, Wilmette, Lincolnwood, and the broader North Shore. I have favorite spots in each area, but I'm also happy to photograph at a location that's meaningful to your family.",
      },
      {
        question: "Can I include our dog?",
        answer: "Yes! Pets are absolutely welcome. They're part of the family.",
      },
    ],
    proof: [
      {
        title: "Outdoor family session at the Skokie Public Library",
        href: "/gallery/family/glickman-family-skokie-library",
        blurb: "A relaxed outdoor session in the heart of Skokie.",
      },
      {
        title: "In-home family session in West Rogers Park",
        href: "/gallery/family/west-rogers-park-9-month-family-session",
        blurb: "A nine-month milestone at home, right where the everyday happens.",
      },
      {
        title: "Family session at Keay Nature Center in Wilmette",
        href: "/gallery/family/keay-nature-center-wilmette-family-session",
        blurb: "Wooded paths and a family that let the kids lead the way.",
      },
    ],
    related: [
      { label: "View the Family Gallery", href: "/gallery/family" },
      { label: "What to Wear for Family Photos", href: "/blog/what-to-wear-family-photo-session" },
      { label: "Family Photo Locations in Skokie", href: "/blog/best-family-photo-locations-skokie-north-shore" },
      { label: "Family Photos in Evanston", href: "/locations/evanston" },
      { label: "Planning a Fall Family Photoshoot", href: "/blog/fall-family-photos-guide" },
      { label: "Mini Sessions", href: "/sessions/mini-sessions" },
      { label: "Outdoor Family Photo Locations on the North Shore", href: "/blog/outdoor-family-photo-locations-north-shore-chicago" },
    ],
    cta: {
      heading: "Let's plan your family session",
      text: "Tell me about your family and what kind of session feels right. I'll help you pick the perfect time, location, and package.",
      button: "Get in Touch",
    },
    serviceType: "Family Photography",
  },

  "maternity-photography": {
    slug: "maternity-photography",
    shortName: "Maternity Sessions",
    title: "Skokie Maternity Photographer, Chicago and the North Shore",
    description:
      "Skokie maternity and pregnancy photographer serving Chicago and the North Shore. Natural light, at home or outdoors, partner and kids welcome. From $300.",
    eyebrow: "Chicago, Skokie and the North Shore",
    h1: "Maternity Photographer for Chicago and the North Shore",
    tagline: "The waiting, the wonder, and the two of you before you become three.",
    heroImage: "/photos/family-bed-portrait.jpg",
    heroAlt: "Parents with their newborn and two young children on a bed during a relaxed in-home session",
    featureImage: {
      src: "/photos/maternity-side-profile-bw.jpg",
      alt: "Black and white maternity portrait of an expecting mother in profile, one hand on her belly",
      width: 1200,
      height: 1800,
    },
    cardBlurb: "Relaxed maternity photos at home or outdoors around {town}, with your partner and kids if you like.",
    intro: [
      {
        heading: "Looking for a maternity photographer in Chicago?",
        paragraphs: [
          "I am Gabi Tovy of Tovy Photography, a maternity photographer for Chicago and the North Shore based in Skokie, and I offer relaxed, natural light pregnancy sessions at your home or outdoors, with your partner and kids welcome. Sessions run from $300 for 30 minutes and 10+ edited images to $550 for 90 minutes and 40+ images, delivered in a private online gallery with full print rights.",
          "I have photographed maternity sessions in River North, Skokie and Evanston. Wherever you live in the city or on the North Shore, we will choose the setting together, and if you would like newborn photos that match, you can plan both sessions with me at once.",
        ],
      },
      {
        heading: "What a maternity session feels like",
        paragraphs: [
          "A maternity session with me is not a studio production. It is an hour of slowing down. We walk, we sit, your partner rests a hand on your belly, your toddler climbs into your lap, and I photograph the way you already are with each other.",
          "I photograph maternity sessions outdoors at golden hour in parks around Skokie, Evanston, Wilmette and the North Shore, and at home for parents who want something quieter and more personal. Both work beautifully. The choice usually comes down to how you feel and what you want to remember.",
          "These photos become the first chapter of your baby's story. Many families pair a maternity session with a newborn session a few months later so the two galleries belong together.",
        ],
      },
      {
        heading: "Where can we take pregnancy photos in Chicago and the North Shore?",
        paragraphs: [
          "Pregnancy photos can be taken at your home, in a park near you, or in a garden, and I come to you in Chicago and across the North Shore. At home, we work with daylight from your brightest window, you stay comfortable, and the nursery can be part of the story. It works in every season.",
          "Outdoors, we can meet at a park close to your home or along the lakefront in the last hour before sunset, when the light is soft and warm. Some parks and gardens have their own rules for professional photography, so we will check the spot you love before the session.",
        ],
      },
      {
        heading: "When to book maternity photos",
        paragraphs: [
          "The best window is 28 to 34 weeks. You are visibly pregnant, still comfortable moving around, and far enough from your due date that a surprise early arrival is unlikely. If you are expecting twins or have been told to expect an early delivery, we aim earlier.",
          "Reach out around 20 weeks so we can hold a date that fits the season you want. Spring blossoms, summer golden hour, fall color and cozy winter at-home sessions each have their own feel.",
        ],
      },
    ],
    includes: {
      heading: "What you get",
      items: [
        { label: "Outdoor or in-home", text: "a North Shore park at golden hour or the quiet of your own home" },
        { label: "Partner and kids included", text: "this is a family session too, if you want it to be" },
        { label: "Wardrobe guidance", text: "for Classic and Full sessions, help choosing dresses and colors that move and photograph well" },
        { label: "Gentle direction", text: "simple prompts, no stiff poses" },
        { label: "Professionally edited images", text: "delivered in a private online gallery" },
        { label: "Full print rights", text: "print whatever you want, wherever you want" },
      ],
    },
    why: {
      heading: "What makes maternity photos work",
      items: [
        {
          title: "Comfort decides everything in the third trimester.",
          body: "Long walks, stairs down to a beach and standing in the sun for an hour are harder at 34 weeks. I plan short distances, places to sit, and a pace that follows you.",
        },
        {
          title: "Flowing fabric photographs better than fitted.",
          body: "Long dresses in soft, warm colors move in the wind and show the shape you want to remember. I will send suggestions and you never have to buy anything new.",
        },
        {
          title: "Golden hour is short in fall and winter.",
          body: "By November, sunset is before 5 pm and the warm light lasts about 45 minutes. For late-year sessions I often suggest an in-home session by a big window instead.",
        },
        {
          title: "Toddlers make it real, and they need a plan.",
          body: "If a big sibling is joining, we photograph the family frames first, then let them play while we do the quiet belly-and-partner photos.",
        },
      ],
    },
    pricing: {
      heading: "Maternity session pricing",
      text: `Maternity sessions use the same packages as every other session: $300 for a 30-minute mini, $425 for a 60-minute Classic, and $550 for a 90-minute Full session. ${pricingNote} Ask about pairing a maternity and newborn session.`,
    },
    faqs: [
      {
        question: "When is the best time for maternity photos?",
        answer:
          "Between 28 and 34 weeks. You are clearly showing, still comfortable, and unlikely to deliver before the session. For twins or an expected early delivery, aim for 26 to 30 weeks.",
      },
      {
        question: "How much does a maternity photographer cost in Chicago?",
        answer:
          "My maternity sessions run from $300 to $550 with edited images and print rights included. Published 2026 cost guides put most professional Chicago maternity sessions between about $500 and $1,200, and the national average between $250 and $700, so a natural light session at home or in a park is the affordable route. See my maternity photoshoot cost guide for the full breakdown.",
      },
      {
        question: "What should I wear for maternity photos?",
        answer:
          "A long, flowing dress in a soft warm color is the easiest choice. Fitted ribbed dresses also work well. Avoid busy patterns, logos and pure white. Partners look best in solid neutrals that complement the dress.",
      },
      {
        question: "Can my partner and kids be in the photos?",
        answer:
          "Yes, and I encourage it. A maternity session is really a family session with a belly in it. We will do frames of just you, you and your partner, and the whole family.",
      },
      {
        question: "Should I do maternity photos at home or outdoors?",
        answer:
          "Outdoors at golden hour gives you soft light and open space. At home gives you privacy, comfort and the nursery. If you are unsure, tell me what season it is and how you are feeling and I will recommend one.",
      },
      {
        question: "Where do you photograph maternity sessions?",
        answer:
          "Throughout Skokie, Evanston, Wilmette, Lincolnwood, Glenview, Northbrook and the North Shore, outdoors or in your home.",
      },
      {
        question: "Do you photograph pregnancy and maternity sessions in Chicago?",
        answer:
          "Yes. I am based in Skokie and offer maternity sessions in Chicago and across the North Shore, at your home or outdoors in natural light. Sessions run from $300 to $550 depending on the package.",
      },
      {
        question: "How do I find a maternity photographer near me?",
        answer:
          "Look for a photographer who comes to you, so the session happens at your home or a park you already love. If you live in Chicago or on the North Shore, tell me your neighborhood or town and your due date, and I will suggest a setting and a time of day.",
      },
    ],
    faqHeading: "Common questions about maternity and pregnancy photos in Chicago",
    proof: [
      {
        title: "In-home newborn session in Skokie",
        href: "/gallery/newborn/cooper-family-welcome-baby-billie",
        blurb: "Where a maternity session leads: baby Billie at home a few weeks later.",
      },
      {
        title: "Garfield Park Conservatory engagement session",
        href: "/gallery/milestone/garfield-park-conservatory-engagement",
        blurb: "Greenery and soft indoor light, a favorite setting for couples in any season.",
      },
      {
        title: "In-home family session in West Rogers Park",
        href: "/gallery/family/west-rogers-park-9-month-family-session",
        blurb: "The kind of window light an in-home maternity session is built on.",
      },
    ],
    related: [
      { label: "Maternity Photos: When to Book and What to Wear", href: "/blog/maternity-photos-when-to-book-what-to-wear" },
      { label: "Maternity Photoshoot Cost in Chicago", href: "/blog/maternity-photoshoot-cost-chicago" },
      { label: "Outdoor Maternity Photo Locations on the North Shore", href: "/blog/best-maternity-photo-locations-north-shore" },
      { label: "Maternity and Newborn Photography", href: "/sessions/maternity-and-newborn-photography" },
      { label: "Newborn Photography", href: "/sessions/newborn-photography" },
      { label: "Maternity Photos in Chicago", href: "/locations/chicago" },
      { label: "Sessions and Pricing", href: "/sessions" },
    ],
    cta: {
      heading: "Ready to plan your maternity session?",
      text: "Tell me your due date and the season you have in mind. I will suggest timing, a location and a package, and we can hold your newborn date at the same time.",
      button: "Let's Talk",
    },
    serviceType: "Maternity Photography",
  },

  "milestone-photography": {
    slug: "milestone-photography",
    shortName: "Milestone Sessions",
    title: "Baby Milestone Photographer, Skokie",
    description:
      "Baby milestone, first birthday and cake smash photography in Skokie and Chicago's North Shore. Sitter sessions, first year, graduations. From $300.",
    eyebrow: "Skokie and Chicago North Shore",
    h1: "Milestone Photography",
    tagline: "Birthdays, first steps, first haircuts, and everything worth pausing for.",
    heroImage: "/photos/birthday-cake-candles.jpg",
    heroAlt: "Milestone birthday photographer Chicago North Shore, child with birthday cake and candles",
    cardBlurb: "Birthdays, baby's first year, graduations and celebrations photographed in {town} or at home.",
    intro: [
      {
        heading: "What a milestone session feels like",
        paragraphs: [
          "Milestones are the moments you swear you will remember and then somehow blur together. The first time they sit up. The cake they demolished. The graduation gown that was too long. A milestone session is a short, relaxed session built around one of those moments, at home or at a favorite spot nearby.",
          "I photograph baby milestone sessions at 3, 6, 9 and 12 months, first birthdays and cake smashes, upsherins and first haircuts, graduations, engagements and holiday sessions throughout Skokie, Evanston, Wilmette and Chicago's North Shore.",
        ],
      },
      {
        heading: "Baby's first year",
        paragraphs: [
          "The first year moves fastest of all. Many families book a newborn session and then come back at six months, when baby can sit and smile, and at one year for the cake. Photographed in the same home with the same light, those galleries become a record of a whole year.",
          "Sitter sessions at 6 to 9 months are my favorite. Baby is sturdy enough to sit, delighted by everything, and not yet fast enough to crawl out of frame.",
        ],
      },
    ],
    includes: {
      heading: "What you get",
      items: [
        { label: "At home or on location", text: "your living room, backyard, or a nearby park" },
        { label: "Family frames too", text: "parents and siblings are always included" },
        { label: "Real celebrations", text: "cake, candles, balloons and the mess that comes with them" },
        { label: "Professionally edited images", text: "delivered in a private online gallery" },
        { label: "Full print rights", text: "print whatever you want, wherever you want" },
      ],
    },
    why: {
      heading: "What makes milestone photos work",
      items: [
        {
          title: "Babies have a schedule, and we follow it.",
          body: "A six-month session at nap time is a session of tears. I book around your baby's best window of the day, usually the hour after a morning nap and a feed.",
        },
        {
          title: "Cake smashes are messy, quick and worth planning.",
          body: "We do the clean portraits first, then bring out the cake. A plain cake with soft frosting photographs best. I bring a drop cloth, and a bath afterward is part of the plan.",
        },
        {
          title: "First-year sessions look best in the same light.",
          body: "If we photographed your newborn session by the nursery window, we come back to it. The consistency is what makes a first-year set feel like a story.",
        },
        {
          title: "Graduations and ceremonies have a clock.",
          body: "For Northwestern graduations and school events I photograph the portraits before or after the ceremony crowd, at a spot we choose in advance.",
        },
      ],
    },
    pricing: {
      heading: "Milestone session pricing",
      text: `Most milestone sessions fit the $300 mini (30 minutes) or the $425 Classic (60 minutes). Cake smashes and celebrations with extended family usually suit the Classic. ${pricingNote}`,
    },
    faqs: [
      {
        question: "What ages are best for baby milestone photos?",
        answer:
          "Newborn (5 to 14 days), 3 months for smiles, 6 to 9 months for sitting up, and 12 months for the first birthday and cake smash. Any of those alone is lovely. Together they tell the whole first year.",
      },
      {
        question: "How much does a first birthday or cake smash session cost?",
        answer:
          "A first birthday or cake smash session is usually the $300 mini or the $425 Classic session, with edited images and print rights included. You provide the cake and I bring the rest.",
      },
      {
        question: "Do you photograph upsherins and first haircuts?",
        answer:
          "Yes. I have photographed an upsherin and third birthday celebration and love the mix of ceremony, family and a very brave three-year-old. Event pricing depends on length, so tell me the plan and I will send a quote.",
      },
      {
        question: "Can milestone photos be taken at home?",
        answer:
          "Yes, and for babies I usually recommend it. Home means naps on schedule, favorite toys within reach, and photos in the space they are growing up in.",
      },
      {
        question: "Do you photograph graduations and engagements?",
        answer:
          "Yes. Graduation portraits around Evanston and the North Shore, and engagement sessions in Chicago and the suburbs, both use the same packages as every other session.",
      },
    ],
    proof: [
      {
        title: "In-home family session in West Rogers Park",
        href: "/gallery/family/west-rogers-park-9-month-family-session",
        blurb: "A nine-month milestone photographed at home.",
      },
      {
        title: "Birthday party and first haircut celebration",
        href: "/gallery/milestone/shilo-3rd-birthday-upshirin",
        blurb: "Shilo's third birthday and upsherin.",
      },
      {
        title: "Garfield Park Conservatory engagement session",
        href: "/gallery/milestone/garfield-park-conservatory-engagement",
        blurb: "An engagement session in the greenery of the conservatory.",
      },
    ],
    related: [
      { label: "View the Milestone Gallery", href: "/gallery/milestone" },
      { label: "Birthday Party Photography", href: "/sessions/birthday-party-photography" },
      { label: "First Birthday Photoshoot", href: "/sessions/first-birthday-photography" },
      { label: "Cake Smash Photography", href: "/sessions/cake-smash-photography" },
      { label: "What Is an Upsherin?", href: "/blog/what-is-an-upsherin" },
      { label: "Baby's First Year Photo Plan", href: "/blog/babys-first-year-photo-plan" },
      { label: "Newborn Photography", href: "/sessions/newborn-photography" },
      { label: "Engagement Photography", href: "/sessions/engagement-photography" },
      { label: "Sessions and Pricing", href: "/sessions" },
    ],
    cta: {
      heading: "Which moment are we marking?",
      text: "Tell me the milestone and the date, and I will suggest a session that fits it.",
      button: "Get in Touch",
    },
    serviceType: "Milestone Photography",
  },

  "engagement-photography": {
    slug: "engagement-photography",
    hasOwnPage: true,
    shortName: "Engagement Sessions",
    title: "Chicago North Shore Engagement Photographer",
    description:
      "Relaxed engagement photography in Chicago and the North Shore. Garfield Park Conservatory, lakefront and park sessions in natural light. From $300.",
    eyebrow: "Chicago and the North Shore",
    h1: "Engagement Photography",
    tagline: "The two of you, before the whirlwind.",
    heroImage: "/photos/hero-engagement-lift.jpg",
    heroAlt: "Chicago engagement photographer, couple laughing during natural light engagement session",
    cardBlurb: "Relaxed engagement sessions in Chicago parks, the lakefront, or a spot near {town} that means something to you.",
    intro: [
      {
        heading: "What an engagement session feels like",
        paragraphs: [
          "An engagement session is an hour of walking, talking and being a little silly together while I photograph what that looks like from a few steps away. No stiff poses. A few simple prompts. The photos end up looking like the two of you on a good day, which is the point.",
          "I photograph engagement sessions throughout Chicago and the North Shore: the Garfield Park Conservatory, the lakefront beaches in Evanston and Wilmette, the Skokie Lagoons, and the parks and neighborhoods where your story actually happened.",
        ],
      },
      {
        heading: "Choosing a location",
        paragraphs: [
          "The best engagement locations have two things: good light and some meaning. A conservatory gives you greenery in any season and shelter from Chicago weather. A beach at golden hour gives you sky and water. Your own neighborhood gives you the coffee shop, the street and the front steps you will actually remember.",
          "If you want ideas, I keep a running list of favorite engagement spots on the North Shore and in the city.",
        ],
      },
    ],
    includes: {
      heading: "What you get",
      items: [
        { label: "One or two locations", text: "a conservatory, a beach, a park or your neighborhood" },
        { label: "Wardrobe guidance", text: "help choosing outfits that photograph well together" },
        { label: "Gentle direction", text: "prompts instead of poses" },
        { label: "Professionally edited images", text: "delivered in a private online gallery" },
        { label: "Full print rights", text: "for save-the-dates, prints and anything else" },
      ],
    },
    why: {
      heading: "What makes engagement photos work",
      items: [
        {
          title: "Chicago weather is the biggest variable.",
          body: "Indoor and sheltered locations like the Garfield Park Conservatory take the wind and the cold out of the plan. For outdoor sessions I build in a rain date.",
        },
        {
          title: "Some locations require a permit.",
          body: "The Garfield Park Conservatory, the Chicago Botanic Garden and several Chicago Park District sites have photography permit rules. I check what applies before we book.",
        },
        {
          title: "Two outfits beat one.",
          body: "A casual look and a dressier look, with a quick change between locations, gives you a gallery that works for save-the-dates and for framing.",
        },
        {
          title: "Golden hour on the lakefront lasts about an hour.",
          body: "We start about 90 minutes before sunset so we have the warm light and a few minutes of blue afterward.",
        },
      ],
    },
    pricing: {
      heading: "Engagement session pricing",
      text: `Engagement sessions use the standard packages: $300 for a 30-minute mini, $425 for a 60-minute Classic (the most popular for couples), and $550 for a 90-minute Full session with two locations. ${pricingNote}`,
    },
    faqs: [
      {
        question: "How much does an engagement photographer cost in Chicago?",
        answer:
          "My engagement sessions run from $300 to $550 with edited images and print rights included. Published Chicago guides show a wide range, from a few hundred dollars for a short session to well over $1,000 when bundled with wedding coverage.",
      },
      {
        question: "Where are the best engagement photo locations in Chicago and the North Shore?",
        answer:
          "The Garfield Park Conservatory for greenery in any season, Lighthouse Beach in Evanston and Gillson Park in Wilmette for the lake, the Skokie Lagoons for still water and trees, and Chicago neighborhoods that mean something to you.",
      },
      {
        question: "When should we book an engagement session?",
        answer:
          "Two to four weeks ahead for most of the year, and earlier for fall. If you want the photos for save-the-dates, plan the session at least two months before you need to send them.",
      },
      {
        question: "What should we wear for engagement photos?",
        answer:
          "Coordinate rather than match. Soft, warm solids and a little texture photograph best. Bring a second outfit if we are doing two locations.",
      },
      {
        question: "Do you photograph weddings?",
        answer:
          "My focus is families, newborns, milestones and celebrations. Engagement sessions and small family celebrations are a good fit. For full wedding day coverage, ask and I will tell you honestly whether it suits what you are planning.",
      },
    ],
    proof: [
      {
        title: "Garfield Park Conservatory engagement session",
        href: "/gallery/milestone/garfield-park-conservatory-engagement",
        blurb: "Greenery, soft light and a couple who forgot the camera was there.",
      },
      {
        title: "Family session at Keay Nature Center in Wilmette",
        href: "/gallery/family/keay-nature-center-wilmette-family-session",
        blurb: "The kind of wooded North Shore light that works for couples too.",
      },
      {
        title: "Outdoor family session at the Skokie Public Library",
        href: "/gallery/family/glickman-family-skokie-library",
        blurb: "Relaxed, walking-style direction in the heart of Skokie.",
      },
    ],
    related: [
      { label: "Engagement Photoshoot Cost in Chicago", href: "/blog/engagement-photoshoot-cost-chicago" },
      { label: "Garfield Park Conservatory Engagement Photos", href: "/blog/garfield-park-conservatory-engagement-photos-chicago" },
      { label: "Best Engagement Photo Locations on the North Shore", href: "/blog/engagement-photo-locations-north-shore-chicago" },
      { label: "Sessions and Pricing", href: "/sessions" },
    ],
    cta: {
      heading: "Ready to plan your engagement session?",
      text: "Tell me a little about the two of you and where you would like to be photographed. I will suggest timing, a location and a package.",
      button: "Let's Talk",
    },
    serviceType: "Engagement Photography",
  },

  "mini-sessions": {
    slug: "mini-sessions",
    shortName: "Mini Sessions",
    title: "Family Mini Sessions, Skokie North Shore",
    description:
      "30-minute family mini sessions in Skokie, Evanston, Wilmette and Chicago's North Shore. Fall, holiday and spring minis in natural light. $300.",
    eyebrow: "Skokie and Chicago North Shore",
    h1: "Mini Sessions",
    tagline: "Thirty minutes, one location, photos you will actually print.",
    heroImage: "/photos/family-walking-playful.jpg",
    heroAlt: "Family mini session Skokie, family walking and laughing outdoors in natural light",
    cardBlurb: "A 30-minute session at a {town} park or at home. Perfect for holiday cards and yearly updates.",
    intro: [
      {
        heading: "What a mini session is",
        paragraphs: [
          "A mini session is a 30-minute session at one location with 10+ edited images. It is the right choice when you want updated family photos without making a whole afternoon of it: a holiday card, a yearly update, a quick set with grandparents in town, or a milestone that does not need a full session.",
          "Minis are photographed the same way as every session: natural light, gentle direction, real moments. The only difference is the length.",
        ],
      },
      {
        heading: "Seasonal mini sessions",
        paragraphs: [
          "Fall minis in October, when the North Shore turns gold, are the most popular sessions of the year and fill first. Holiday minis in November are timed for card printing. Spring minis in May catch the blossoms, and summer minis at the lakefront are the easiest to schedule.",
          "Watch the blog and Instagram for seasonal dates, or book a mini any time of year at a park near you or at home.",
        ],
      },
    ],
    includes: {
      heading: "What you get",
      items: [
        { label: "30-minute session", text: "at one location" },
        { label: "10+ edited digital images", text: "in a private online gallery" },
        { label: "Full print rights", text: "for cards, prints and sharing" },
        { label: "Location suggestions", text: "I will recommend a spot that fits the season and your family" },
      ],
    },
    why: {
      heading: "What makes mini sessions work",
      items: [
        {
          title: "Thirty minutes is enough only if the plan is tight.",
          body: "I choose the exact spot and the exact light before you arrive, so we spend the time on your family rather than on scouting.",
        },
        {
          title: "Minis are not the right fit for every family.",
          body: "A newborn, a shy toddler who needs time to warm up, or a group of twelve usually does better with a Classic session. I will tell you honestly which one to book.",
        },
        {
          title: "Fall dates go in August.",
          body: "The peak color window on the North Shore is only two or three weeks. If you want October minis, book in August.",
        },
        {
          title: "Holiday cards need a deadline.",
          body: "Galleries are delivered within 2 to 3 weeks. For cards that mail in early December, book your mini by early November.",
        },
      ],
    },
    pricing: {
      heading: "Mini session pricing",
      text: `Mini sessions are $300 for 30 minutes at one location with 10+ edited images. ${pricingNote} Need more time or more images? The Classic session is $425 for 60 minutes and 25+ images.`,
    },
    faqs: [
      {
        question: "How much is a family mini session?",
        answer:
          "$300 for a 30-minute session at one location with 10+ edited digital images, an online gallery and full print rights. A $50 travel fee may apply. If you're curious, just ask!",
      },
      {
        question: "Where are mini sessions held?",
        answer:
          "At parks throughout Skokie, Evanston, Wilmette, Lincolnwood and the North Shore, or at your home. For seasonal minis I announce a location and date. Otherwise we pick a spot together.",
      },
      {
        question: "Are mini sessions good for newborns?",
        answer:
          "Usually not. Newborn sessions need feeding breaks and unhurried time, so I recommend the Classic or Full session for a new baby.",
      },
      {
        question: "How many people can be in a mini session?",
        answer:
          "Immediate family works best. For extended family or groups larger than six, book a Classic or Full session so everyone gets their frames.",
      },
      {
        question: "When will we get our photos?",
        answer:
          "Your edited gallery is delivered within 2 to 3 weeks. If you are on a holiday card deadline, tell me when you book and I will plan around it.",
      },
    ],
    proof: [
      {
        title: "Outdoor family session at the Skokie Public Library",
        href: "/gallery/family/glickman-family-skokie-library",
        blurb: "Short, relaxed and full of movement.",
      },
      {
        title: "Family session at Keay Nature Center in Wilmette",
        href: "/gallery/family/keay-nature-center-wilmette-family-session",
        blurb: "Wooded paths and dappled light.",
      },
      {
        title: "In-home family session in West Rogers Park",
        href: "/gallery/family/west-rogers-park-9-month-family-session",
        blurb: "Minis work at home too.",
      },
    ],
    related: [
      { label: "Family Photography", href: "/sessions/family-photography" },
      { label: "Best Family Photo Locations in Skokie", href: "/blog/best-family-photo-locations-skokie-north-shore" },
      { label: "Outdoor Family Photo Locations on the North Shore", href: "/blog/outdoor-family-photo-locations-north-shore-chicago" },
      { label: "Christmas Mini Sessions", href: "/sessions/christmas-mini-sessions" },
      { label: "Planning Christmas Family Photos", href: "/blog/christmas-holiday-family-photos" },
      { label: "Planning a Hanukkah Photoshoot", href: "/blog/hanukkah-family-photoshoot" },
      { label: "Sessions and Pricing", href: "/sessions" },
    ],
    cta: {
      heading: "Ready for a quick, beautiful update?",
      text: "Tell me the season and the area you have in mind and I will suggest a mini session date and location.",
      button: "Book a Mini",
    },
    serviceType: "Family Photography",
  },

  "bar-mitzvah-photography": {
    slug: "bar-mitzvah-photography",
    shortName: "Bar and Bat Mitzvahs",
    title: "Bar Mitzvah Photographer, Skokie and Chicago",
    description:
      "Bar Mitzvah, Bat Mitzvah, upsherin and bris photography in Skokie and Chicago's North Shore. Relaxed, respectful event coverage. Custom quotes.",
    eyebrow: "Skokie and Chicago North Shore",
    h1: "Bar and Bat Mitzvah Photography",
    tagline: "Every detail and every real feeling, so it all comes rushing back.",
    heroImage: "/photos/bar-mitzvah-torah.jpg",
    heroAlt: "Bar Mitzvah photographer Skokie, boy reading from the Torah during the ceremony",
    cardBlurb: "Bar and Bat Mitzvahs, upsherins, brises and family celebrations in {town} and nearby.",
    intro: [
      {
        heading: "What celebration coverage feels like",
        paragraphs: [
          "Bar Mitzvahs, Bat Mitzvahs, upsherins, brises, celebrations big and small. I blend in, keep the energy fun, and capture every detail and real feeling so when you look back, it all comes rushing right back.",
          "I live in Skokie and photograph celebrations throughout Skokie, Lincolnwood, West Rogers Park, Evanston and the North Shore. I know the rhythm of a Shabbat morning service, when photography is welcome and when it is not, and how to work quietly in a sanctuary and joyfully at a kiddush.",
        ],
      },
      {
        heading: "How coverage usually works",
        paragraphs: [
          "Most families ask for one of three things: a portrait session before the big day at the synagogue or a favorite spot, coverage of a weekday ceremony where photography is permitted, or coverage of the party. Many combine a pre-day portrait session with party coverage when Shabbat rules mean no photos during the service itself.",
          "Every event is different, so coverage is quoted per event. Tell me the date, the venue and the schedule and I will send a clear quote.",
        ],
      },
    ],
    includes: {
      heading: "What you get",
      items: [
        { label: "Pre-event portraits", text: "the honoree and the family at the synagogue, at home or outdoors" },
        { label: "Ceremony coverage", text: "where and when photography is permitted" },
        { label: "Celebration coverage", text: "candle lighting, hora, speeches, the dance floor and the details" },
        { label: "Family groupings", text: "a planned list so nobody is missed" },
        { label: "Professionally edited images", text: "delivered in a private online gallery" },
        { label: "Full print rights", text: "for albums, prints and sharing" },
      ],
    },
    why: {
      heading: "What makes Bar and Bat Mitzvah photos work",
      items: [
        {
          title: "Shabbat changes the plan, and that is expected.",
          body: "When the service is on Shabbat, I photograph a portrait session earlier in the week and the celebration afterward. Some synagogues allow a short, quiet rehearsal photo session on the bimah. I will ask.",
        },
        {
          title: "Family groupings need a list.",
          body: "Grandparents, out-of-town cousins, the honoree's friends. We build a short list in advance and get those frames early, before the party pulls everyone away.",
        },
        {
          title: "Synagogue light is dim and mixed.",
          body: "Sanctuaries and social halls are often lit warm and low. I work with it rather than against it, without flash during anything sacred.",
        },
        {
          title: "The honoree is a nervous kid, not a model.",
          body: "I give them space, keep direction simple, and photograph the real moments: the tallit going on, the last look at the parsha, the exhale afterward.",
        },
      ],
    },
    pricing: {
      heading: "Event pricing",
      text: "Celebrations are quoted per event based on the hours of coverage and the schedule. Pre-event portrait sessions use the standard session packages, starting at $300. Send me the date and the plan and I will reply with a quote.",
    },
    faqs: [
      {
        question: "How much does a Bar Mitzvah photographer cost in Chicago?",
        answer:
          "I quote each event on the hours of coverage and the schedule. Published Chicago guides put typical Bar and Bat Mitzvah photography between roughly $900 for a short ceremony-and-portraits package and $2,500 or more for a full day, so a clear plan is the best way to get an accurate number.",
      },
      {
        question: "Can you photograph the service on Shabbat?",
        answer:
          "That depends on your synagogue. Many do not allow photography during a Shabbat service. In that case we do a portrait session on a weekday, sometimes on the bimah with the rabbi's permission, and I cover the celebration afterward.",
      },
      {
        question: "Do you photograph upsherins and brises?",
        answer:
          "Yes. I have photographed an upsherin and third birthday and love these smaller family ceremonies. They are usually a Classic or Full session rather than a full event quote.",
      },
      {
        question: "How far in advance should we book?",
        answer:
          "As soon as you have the date and the venue, ideally three to six months ahead. Spring and fall weekends fill first.",
      },
      {
        question: "Where do you photograph celebrations?",
        answer:
          "Skokie, Lincolnwood, West Rogers Park, Evanston, Wilmette, Northbrook and throughout Chicago's North Shore.",
      },
    ],
    proof: [
      {
        title: "Bar Mitzvah at the synagogue",
        href: "/gallery/event/stolberg-bar-mitzvah-noam",
        blurb: "Noam's Bar Mitzvah, from the tallit to the celebration.",
      },
      {
        title: "Birthday party and first haircut celebration",
        href: "/gallery/milestone/shilo-3rd-birthday-upshirin",
        blurb: "Shilo's third birthday and upsherin.",
      },
      {
        title: "In-home newborn session in Skokie",
        href: "/gallery/newborn/cooper-family-welcome-baby-billie",
        blurb: "Family photography at home in Skokie.",
      },
    ],
    related: [
      { label: "View the Event Gallery", href: "/gallery/event" },
      { label: "Bar Mitzvah Photo Timeline", href: "/blog/bar-mitzvah-photo-timeline" },
      { label: "Milestone Photography", href: "/sessions/milestone-photography" },
      { label: "Birthday Party Photography", href: "/sessions/birthday-party-photography" },
      { label: "Family Celebration Photography", href: "/sessions/family-celebration-photography" },
      { label: "What Is an Upsherin?", href: "/blog/what-is-an-upsherin" },
      { label: "Planning a Hanukkah Photoshoot", href: "/blog/hanukkah-family-photoshoot" },
      { label: "Sessions and Pricing", href: "/sessions" },
    ],
    cta: {
      heading: "Planning a celebration?",
      text: "Send me the date, the venue and a rough schedule and I will reply with a quote and a plan for the photos.",
      button: "Request a Quote",
    },
    serviceType: "Event Photography",
  },
  "proposal-photography": {
    slug: "proposal-photography",
    shortName: "Proposal Photography",
    title: "Chicago Proposal Photographer, North Shore",
    description:
      "Proposal photographer for Chicago and the North Shore. I stay hidden at the spot you choose, then photograph relaxed portraits after the yes. From $300.",
    eyebrow: "Chicago and the North Shore",
    h1: "Proposal Photographer for Chicago and the North Shore",
    tagline: "The question, the answer, and the first minute of forever.",
    heroImage: "/photos/hero-engagement-lift.jpg",
    heroAlt: "Engaged couple embracing under hanging flower baskets at the Garfield Park Conservatory in Chicago",
    cardBlurb: "Surprise proposal coverage in Chicago or near {town}, hidden until the yes, with portraits right after.",
    intro: [
      {
        heading: "Looking for a proposal photographer in Chicago?",
        paragraphs: [
          "I am Gabi Tovy of Tovy Photography, a proposal photographer for Chicago and the North Shore based in Skokie: I stay out of sight at the spot you choose, photograph the question and the answer, then step out for relaxed portraits of the two of you. I have photographed proposals in the Lincoln Park area of Chicago and on a beach in Evanston. Proposal coverage uses my standard packages, from $300 for 30 minutes and 10+ edited images to $550 for 90 minutes and 40+ images, delivered in a private online gallery with full print rights.",
        ],
      },
      {
        heading: "How does a surprise proposal photo session work?",
        paragraphs: [
          "You tell me the spot, the plan and the timing. I arrive early, blend in with a long lens from a distance, and photograph the walk up, the kneel, the reaction and the first hug without anyone knowing I am there. Once the answer is yes, I step out, say congratulations, and we spend twenty or thirty minutes on relaxed portraits while you are both still glowing.",
          "I can photograph your proposal anywhere in Chicago and on the North Shore: the lakefront in Evanston and Wilmette, the Chicago Riverwalk and skyline spots, the Garfield Park Conservatory, quiet park corners in Skokie and Glenview, and the places that already mean something to the two of you.",
          "Proposal coverage uses the same packages as an engagement session, starting at $300, and every package includes edited images in a private gallery with full print rights.",
        ],
      },
      {
        heading: "What time of day is best for a proposal?",
        paragraphs: [
          "The last hour before sunset is the best time for an outdoor proposal, because the light is soft and warm on both of your faces and the lake and the skyline start to glow. Sunset comes early in a Chicago winter, so a December proposal often happens in the late afternoon, which is easier to explain to your partner anyway.",
          "Early morning is the other good choice. The light is gentle, the Riverwalk and the lakefront are quiet, and there are fewer people walking through the moment. Midday sun is the hardest light for faces, so if the plan has to happen at noon, an indoor spot like a conservatory is the better choice.",
        ],
      },
      {
        heading: "Where to propose in Chicago and the North Shore",
        paragraphs: [
          "The best proposal spots have three things: a clear place for you to stand, somewhere natural for me to be, and good light at the time you plan to arrive. A bench under a tree, the end of a pier, a garden path with a bend in it. Wide open lawns and crowded plazas make hiding harder and the photos busier.",
          "In the city, the Alfred Caldwell Lily Pool in Lincoln Park is a quiet stone and water garden that is open in the warmer months, and the Lincoln Park Conservancy takes permit bookings there for proposals and photography. The Chicago Riverwalk gives you the river and the skyline, with railings and stairs that make easy places for me to wait. For a cold or rainy day, the Garfield Park Conservatory and the Lincoln Park Conservatory keep the greenery indoors. I photographed an engagement session at the Garfield Park Conservatory, so I know how its glass houses fill a photo with soft, green light. I have also photographed proposals in the Lincoln Park area and on a beach in Evanston.",
          "On the North Shore, we can meet on the lakefront near the Grosse Point Lighthouse in Evanston, along the beach paths at Gillson Park in Wilmette, or in the gardens of the Chicago Botanic Garden in Glencoe, which requires a photography permit for posed sessions.",
          "If you want ideas, I keep a short list of favorite spots on the North Shore and in the city, and I will scout the exact location before the day.",
        ],
      },
    ],
    includes: {
      heading: "What you get",
      items: [
        { label: "A plan in advance", text: "a scouted spot, an exact mark for where to stand, a backup for weather, and a signal if the timing changes" },
        { label: "Hidden coverage", text: "the approach, the kneel, the reaction and the first embrace, photographed from a distance" },
        { label: "Portraits after the yes", text: "twenty to thirty minutes of relaxed photos of the two of you, ring included" },
        { label: "Fast sneak peek", text: "a few edited images within a couple of days so you can share the news" },
        { label: "Professionally edited images", text: "delivered in a private online gallery" },
        { label: "Full print rights", text: "for announcements, save-the-dates and prints" },
      ],
    },
    why: {
      heading: "What makes proposal photos work",
      items: [
        {
          title: "The biggest giveaway is a change in your routine.",
          body: "If you never take sunset walks and suddenly insist on one, your partner will wonder. Build the proposal into something you would plausibly do anyway: a dinner reservation nearby, a walk you take often, a visit to a place you both like.",
        },
        {
          title: "Too hidden is as bad as not hidden.",
          body: "A photographer buried behind a tree misses the kneel and the face. I stay concealed on the approach and then work in the open once you are down on one knee, because by then nobody is looking at me.",
        },
        {
          title: "Timing drifts, and that is planned for.",
          body: "I arrive early and expect you anywhere from ten minutes early to ten minutes late. We agree on a small signal, like a text or a hand in a pocket, so I know the moment is close.",
        },
        {
          title: "Chicago weather needs a plan B.",
          body: "For outdoor proposals I hold a covered backup nearby and a rain date. The Garfield Park Conservatory and the Lincoln Park Conservatory are good all-weather choices.",
        },
        {
          title: "Some places require a permit.",
          body: "The Chicago Botanic Garden, the conservatories and several Chicago Park District sites have photography rules. I check what applies before we lock the spot.",
        },
      ],
    },
    pricing: {
      heading: "How much does a proposal photographer cost in Chicago?",
      text: `A proposal photographer in Chicago costs $300 to $550 with me, because proposal coverage uses my standard packages. The $300 Mini is 30 minutes with 10+ edited images, enough for the wait, the moment and a few quick portraits of the two of you. The $425 Classic is 60 minutes with 25+ images and a pre-session planning call, and it is the usual choice because it covers the wait, the moment and the portraits without rushing any of them. The $550 Full is 90 minutes with 40+ images and location scouting, so we can check the spot together before the day and take a longer portrait session after the yes. A proposal that moves between more than one spot is a Tailored session, priced for your plan. ${pricingNote}`,
    },
    faqHeading: "Common questions about proposal photography in Chicago",
    faqs: [
      {
        question: "Which package is best for a proposal?",
        answer:
          "The $425 Classic is the usual choice: 60 minutes with 25+ images and a planning call, which covers the wait, the moment and the portraits. My proposal coverage runs from $300 to $550, with edited images in a private online gallery and full print rights included. The $300 Mini is 30 minutes with 10+ images, and the $550 Full is 90 minutes with 40+ images and location scouting.",
      },
      {
        question: "How do you stay hidden during a proposal?",
        answer:
          "I scout the spot in advance, arrive early, and photograph from a distance with a long lens while looking like anyone else in the park. Once you are on one knee I move closer, because at that point nobody is watching me.",
      },
      {
        question: "What if my partner arrives early or late?",
        answer:
          "That is expected. I plan for a window of about twenty minutes around the agreed time, and we set up a simple signal so I know when you are close.",
      },
      {
        question: "Can we do photos right after the proposal?",
        answer:
          "Yes, and I recommend it. A short portrait session right after the yes gives you relaxed, happy photos of the two of you and the ring while the moment is still real.",
      },
      {
        question: "Where are the best places to propose in Chicago and the North Shore?",
        answer:
          "The lakefront at sunset in Evanston or Wilmette, the Chicago Riverwalk, the Garfield Park Conservatory for an indoor option, and quiet garden paths or benches in North Shore parks. The best spot is one that already means something to you.",
      },
      {
        question: "What happens if it rains on the day of the proposal?",
        answer:
          "We plan for it from the start. For an outdoor proposal I hold a covered backup nearby and a rain date, and the Garfield Park Conservatory and the Lincoln Park Conservatory are good all-weather choices. If the forecast turns, I text you that morning and we pick the plan together.",
      },
      {
        question: "How far in advance should I book a proposal photographer?",
        answer:
          "Two to four weeks is usually enough. If the date is fixed to a trip or an anniversary, book as soon as you know it, and earlier for spring and fall weekends.",
      },
    ],
    proof: [
      {
        title: "Garfield Park Conservatory engagement session",
        href: "/gallery/milestone/garfield-park-conservatory-engagement",
        blurb: "The kind of greenery and soft light that works for a proposal in any season.",
      },
      {
        title: "Family session at Keay Nature Center in Wilmette",
        href: "/gallery/family/keay-nature-center-wilmette-family-session",
        blurb: "Wooded North Shore paths with natural places to wait unseen.",
      },
      {
        title: "Outdoor family session at the Skokie Public Library",
        href: "/gallery/family/glickman-family-skokie-library",
        blurb: "Relaxed, walking-style direction after the big moment.",
      },
    ],
    related: [
      { label: "The Best Places to Propose in Chicago", href: "/blog/best-places-to-propose-in-chicago" },
      { label: "Engagement Photography", href: "/sessions/engagement-photography" },
      { label: "Engagement Photoshoot Cost in Chicago", href: "/blog/engagement-photoshoot-cost-chicago" },
      { label: "Best Engagement Photo Locations on the North Shore", href: "/blog/engagement-photo-locations-north-shore-chicago" },
      { label: "Garfield Park Conservatory Engagement Photos", href: "/blog/garfield-park-conservatory-engagement-photos-chicago" },
      { label: "Sessions and Pricing", href: "/sessions" },
    ],
    cta: {
      heading: "Planning a proposal?",
      text: "Tell me the date, the place you have in mind and how you picture it. I will suggest the exact spot, the timing and a package, and keep the secret.",
      button: "Plan It With Me",
    },
    serviceType: "Proposal Photography",
  },

  "extended-family-photography": {
    slug: "extended-family-photography",
    shortName: "Extended Family Sessions",
    title: "Extended Family Photographer, North Shore",
    description:
      "Extended family and large family photoshoots in Skokie and Chicago's North Shore. Grandparents, cousins and multigenerational groups, at a park or at home.",
    eyebrow: "Skokie and Chicago North Shore",
    h1: "Extended Family Photography",
    tagline: "Everyone in one frame, and then the small groups that matter just as much.",
    heroImage: "/photos/family-walking-playful.jpg",
    heroAlt: "Extended family photographer North Shore, multigenerational family walking together outdoors in natural light",
    cardBlurb: "Large family and multigenerational sessions near {town}, with everyone together and every smaller group covered.",
    intro: [
      {
        heading: "What an extended family session looks like",
        paragraphs: [
          "Extended family sessions are for the times everyone is in town: grandparents visiting, cousins together for a holiday, a reunion, a milestone birthday. We start with the whole group while everyone is fresh, then work through the smaller groupings that families actually frame: each household, the grandparents with every grandchild, the siblings, the cousins.",
          "I photograph large family groups outdoors at North Shore parks and beaches, in backyards, and inside homes when the group fits. Sessions are natural light and gently guided, so the photos look like your family on a good day rather than a line-up.",
          "Extended family sessions are the 90-minute Full session, $550, with 40+ edited images and full print rights included. Groups of six or fewer usually fit the 60-minute Classic.",
        ],
      },
      {
        heading: "Planning the groupings",
        paragraphs: [
          "Before the session we make a short list of the groups you want, from the whole family down to each pair of siblings. That list is the difference between a relaxed session and one where someone realizes on the drive home that there is no photo of grandma with the baby.",
          "Ten to twelve groupings fit comfortably in a Full session with time left for candid moments and for the kids to run.",
        ],
      },
    ],
    includes: {
      heading: "What you get",
      items: [
        { label: "A grouping list in advance", text: "so nobody is missed and nobody waits around" },
        { label: "The whole group first", text: "while toddlers and grandparents are both at their best" },
        { label: "Every household on its own", text: "each family gets its own set of photos in the same gallery" },
        { label: "Candid time", text: "kids running, cousins piling on, the moments that only happen when everyone is together" },
        { label: "Wardrobe guidance", text: "a simple palette so twelve people look coordinated without matching" },
        { label: "Professionally edited images", text: "30 in a private online gallery with full print rights" },
      ],
    },
    why: {
      heading: "What makes large family photos work",
      items: [
        {
          title: "The whole-group photo has about ten good minutes.",
          body: "Toddlers, teenagers and grandparents all have limited patience, so the full group is photographed first, at the best light and before anyone is tired.",
        },
        {
          title: "Big groups need open shade and even light.",
          body: "Twelve people across a frame means the light has to be even from end to end. I pick tree lines and golden hour rather than dappled light or midday sun.",
        },
        {
          title: "A palette beats matching shirts.",
          body: "Two or three coordinated colors in soft, warm tones look like one family. Identical outfits flatten everyone. I send a palette in advance.",
        },
        {
          title: "Location matters more when mobility varies.",
          body: "A short walk from parking, a place to sit, and no stairs make a big difference for grandparents and for parents with a baby. I plan for the least mobile person first.",
        },
        {
          title: "Home is often the best studio.",
          body: "For a holiday or a visit, the living room, the porch and the backyard are where the real photos are. In-home extended family sessions work when the space has one bright room.",
        },
      ],
    },
    pricing: {
      heading: "Extended family session pricing",
      text: `Most extended family and multigenerational sessions are the $550 Full session: 90 minutes, one location and 40+ edited images. Smaller groups of six or fewer usually fit the $425 Classic. ${pricingNote}`,
    },
    faqs: [
      {
        question: "How much does an extended family photoshoot cost?",
        answer:
          "My extended family sessions are $550 for the 90-minute Full session with 40+ edited images and full print rights. Published 2026 cost guides put typical professional family sessions in the United States between about $300 and $750, and large groups with multiple households usually sit toward the top of that.",
      },
      {
        question: "How many people can be in an extended family session?",
        answer:
          "There is no hard limit. Groups of ten to twenty are common. The Full session gives enough time for the whole group plus ten to twelve smaller groupings.",
      },
      {
        question: "What should a large family wear for photos?",
        answer:
          "Pick a palette of two or three soft, warm colors and let each household choose within it. Avoid logos, neon and everyone in white. I send wardrobe guidance before the session.",
      },
      {
        question: "Where do you photograph extended family sessions?",
        answer:
          "At parks and beaches in Skokie, Evanston, Wilmette, Glenview, Northbrook and across the North Shore, or at a family home.",
      },
      {
        question: "Can each family get their own photos from the session?",
        answer:
          "Yes. Every household gets its own grouping in the session, and the whole gallery is shared so each family can download and print what they want.",
      },
    ],
    proof: [
      {
        title: "Outdoor family session at the Skokie Public Library",
        href: "/gallery/family/glickman-family-skokie-library",
        blurb: "Relaxed outdoor direction in the heart of Skokie.",
      },
      {
        title: "Family session at Keay Nature Center in Wilmette",
        href: "/gallery/family/keay-nature-center-wilmette-family-session",
        blurb: "Wooded paths and even light, the kind of spot that works for big groups.",
      },
      {
        title: "In-home family session in West Rogers Park",
        href: "/gallery/family/west-rogers-park-9-month-family-session",
        blurb: "What an at-home session looks like when the family gathers.",
      },
    ],
    related: [
      { label: "Family Photography", href: "/sessions/family-photography" },
      { label: "Family Celebration Photography", href: "/sessions/family-celebration-photography" },
      { label: "What to Wear for Family Photos", href: "/blog/what-to-wear-family-photo-session" },
      { label: "Best Family Photo Locations in Skokie", href: "/blog/best-family-photo-locations-skokie-north-shore" },
      { label: "Sessions and Pricing", href: "/sessions" },
    ],
    cta: {
      heading: "Is everyone going to be in town?",
      text: "Tell me the dates, roughly how many people, and whether grandparents or a new baby are part of the group. I will suggest a location, a start time and the grouping list.",
      button: "Plan the Session",
    },
    serviceType: "Family Photography",
  },

  "maternity-and-newborn-photography": {
    slug: "maternity-and-newborn-photography",
    shortName: "Maternity + Newborn",
    title: "Maternity and Newborn Photography, Skokie",
    description:
      "Book maternity and newborn photography together in Skokie and Chicago's North Shore. One photographer, natural light, one story from bump to baby. From $300.",
    eyebrow: "Skokie and Chicago North Shore",
    h1: "Maternity and Newborn Photography",
    tagline: "The waiting and the arrival, photographed as one story.",
    heroImage: "/photos/parents-newborn-window.jpg",
    heroAlt: "Maternity and newborn photography Skokie, parents holding their newborn by the window at home",
    cardBlurb: "Pair a maternity session with an in-home newborn session near {town} so both galleries belong together.",
    intro: [
      {
        heading: "Why book maternity and newborn photos together",
        paragraphs: [
          "Booking maternity and newborn photography together means one photographer, one style, and two galleries that belong to each other: you in your third trimester, and then your baby in the same home a few weeks later. It also means your newborn date is held before the baby arrives, which is the part most parents forget until it is too late.",
          "The maternity session happens between 28 and 34 weeks, outdoors at golden hour or at home. The newborn session happens at home when your baby is about 5 to 14 days old. Both are natural light, both are gently guided, and both include your partner and any older kids.",
          "There is no separate bundle price. Each session uses the standard packages starting at $300, so you choose the length that fits each stage, and I hold both dates when you book the first.",
        ],
      },
      {
        heading: "How the two sessions fit together",
        paragraphs: [
          "For most families it looks like this: reach out around 20 weeks, photograph the maternity session around 30 to 32 weeks, and hold a tentative newborn date around your due date. When the baby arrives, we confirm the real date within a day or two.",
          "Photographing both in your home, by the same window, makes the two galleries read as chapters of one story. Many families come back at six months and one year for the same reason.",
        ],
      },
    ],
    includes: {
      heading: "What you get",
      items: [
        { label: "Two sessions, one photographer", text: "the same calm approach and the same editing style across both galleries" },
        { label: "Your newborn date held early", text: "a tentative date around your due date, confirmed once the baby is here" },
        { label: "Outdoor or in-home maternity", text: "a North Shore park at golden hour, or the quiet of your own home" },
        { label: "In-home newborn session", text: "window light, baby-led timing, siblings and family included" },
        { label: "Wardrobe guidance", text: "for Classic and Full sessions at both stages" },
        { label: "Professionally edited images", text: "in private online galleries with full print rights" },
      ],
    },
    why: {
      heading: "What makes a maternity and newborn pairing work",
      items: [
        {
          title: "The newborn window is the part that gets missed.",
          body: "Parents book the maternity session and mean to book the newborn one later. Then the baby comes early, or the first two weeks vanish. Holding the date at the maternity booking solves it.",
        },
        {
          title: "Same light, same home, same story.",
          body: "A maternity portrait by the nursery window and a newborn portrait by the same window a month later belong on the same wall. I plan the maternity session with the newborn session in mind.",
        },
        {
          title: "Due dates move, and so does the plan.",
          body: "If the baby arrives early or late, the newborn date shifts with it. There is no penalty and no scramble.",
        },
        {
          title: "Older siblings need a role in both.",
          body: "A toddler kissing the belly in October and holding the baby in November is the pair of photos families frame first. I plan both sessions around that.",
        },
      ],
    },
    pricing: {
      heading: "Maternity and newborn pricing",
      text: `Each session uses the standard packages: $300 for a 30-minute mini, $425 for a 60-minute Classic, and $550 for a 90-minute Full session. Most families choose the Classic for maternity and the Classic or Full for the newborn session. ${pricingNote}`,
    },
    faqs: [
      {
        question: "Do you offer a maternity and newborn package?",
        answer:
          "I book the two sessions together with the same packages rather than a separate bundle price. The value is in holding your newborn date early and having one photographer and one style across both galleries. Ask when you reach out and I will plan both.",
      },
      {
        question: "When should I book maternity and newborn photos?",
        answer:
          "Reach out around 20 weeks. The maternity session happens between 28 and 34 weeks, and I hold a tentative newborn date around your due date that we confirm once the baby arrives.",
      },
      {
        question: "How much do maternity and newborn sessions cost together?",
        answer:
          "Each session runs from $300 to $550 depending on length, so two Classic sessions are $850 and a Classic maternity with a Full newborn session is $975. Edited images and print rights are included in every package.",
      },
      {
        question: "Can both sessions happen at home?",
        answer:
          "Yes. An in-home maternity session by a big window followed by a newborn session at the same window is one of my favorite pairings, especially in late fall and winter when golden hour is short.",
      },
      {
        question: "Where do you photograph maternity and newborn sessions?",
        answer:
          "Throughout Skokie, Evanston, Wilmette, Lincolnwood, Glenview, Northbrook and Chicago's North Shore.",
      },
    ],
    proof: [
      {
        title: "In-home newborn session in Skokie",
        href: "/gallery/newborn/cooper-family-welcome-baby-billie",
        blurb: "Baby Billie at home by the window light.",
      },
      {
        title: "Downtown Chicago newborn session",
        href: "/gallery/newborn/nemsick-family-welcome-baby-henry",
        blurb: "Baby Henry at home in the city, sibling included.",
      },
      {
        title: "In-home newborn lifestyle session",
        href: "/gallery/newborn/hoffman-family-welcome-baby-ava",
        blurb: "Baby Ava's first days at home.",
      },
    ],
    related: [
      { label: "Maternity Photography", href: "/sessions/maternity-photography" },
      { label: "Newborn Photography", href: "/sessions/newborn-photography" },
      { label: "When to Take Maternity Photos", href: "/blog/maternity-photos-when-to-book-what-to-wear" },
      { label: "When to Book Newborn Photos", href: "/blog/when-to-book-newborn-photos-what-to-expect" },
      { label: "Baby's First Year Photo Plan", href: "/blog/babys-first-year-photo-plan" },
    ],
    cta: {
      heading: "Expecting?",
      text: "Tell me your due date and the season you have in mind. I will suggest maternity timing, hold a newborn date, and plan both sessions in one note.",
      button: "Hold Both Dates",
    },
    serviceType: "Maternity Photography",
  },

  "birthday-party-photography": {
    slug: "birthday-party-photography",
    shortName: "Birthday Parties",
    title: "Skokie Birthday Party Photographer, North Shore",
    description:
      "Birthday party photographer in Skokie and Chicago's North Shore. Kids parties and milestone birthdays, at home or at a venue. Quoted per event.",
    eyebrow: "Skokie and Chicago North Shore",
    h1: "Birthday Party Photography",
    tagline: "The candles, the grandparents, the frosting. All of it, while you get to be at the party.",
    heroImage: "/photos/shilo-upshirin-birthday/10-farm-cake-candles.jpg",
    heroAlt: "Birthday party photographer, little girl looking at the lit candles on her farm-themed birthday cake",
    cardBlurb: "Kids parties and milestone birthdays photographed in {town}, at home or at a venue.",
    intro: [
      {
        heading: "What does a birthday party photographer do?",
        paragraphs: [
          "A birthday party photographer covers the whole celebration so you can actually be in it: guests arriving, the decorations you planned, the candles, the grandparents, and the small moments you miss while you are hosting. I am a birthday party photographer based in Skokie, and I photograph kids parties and milestone birthdays at home or at a venue across Evanston, Lincolnwood, Wilmette and Chicago's North Shore.",
          "I photographed Shilo's third birthday, a farm-themed party with her upsherin, her first haircut, in the middle of it. The gallery has the cake and candles, her father cutting the first lock of hair, and her grandmother kissing a frosting-covered cheek. That mix of party and family is what I look for at every birthday.",
        ],
      },
      {
        heading: "Do you photograph birthday parties at home or at a venue?",
        paragraphs: [
          "Both. A party at home is often easiest for little kids, because naps, favorite toys and a quiet room to reset are all close by. A party room, a park pavilion or a restaurant works too. I ask about the space ahead of time so I know where the light is and where the cake table will be.",
          "Adult milestone birthdays are planned the same way: the room, the people who came, the toast, and a few planned groupings so the photos include everyone who matters.",
        ],
      },
      {
        heading: "Do I need party coverage or a birthday portrait session?",
        paragraphs: [
          "If you want the party itself, the guests and the candles, you want party coverage, which I quote per event. If you mostly want beautiful photos of the birthday child and the family, a short portrait session before or after the party is simpler and uses the standard session packages.",
          "Some families do both: a few relaxed portraits while everyone is still clean and dressed, then coverage once the guests arrive.",
        ],
      },
    ],
    includes: {
      heading: "What you get",
      items: [
        { label: "Party coverage", text: "arrivals, decorations, games, the cake and the candles" },
        { label: "Family groupings", text: "a short list planned in advance so grandparents and cousins are not missed" },
        { label: "Traditions in the middle of the party", text: "an upsherin, a blessing, a toast, given their own quiet moment" },
        { label: "Optional portraits", text: "the birthday child and family before or after the guests arrive" },
        { label: "Professionally edited images", text: "delivered in a private online gallery" },
        { label: "Full print rights", text: "for albums, thank-you cards and prints" },
      ],
    },
    why: {
      heading: "What makes birthday party photos work",
      items: [
        {
          title: "The cake is the moment, so we plan around it.",
          body: "Tell me when the candles will happen, and ask whoever is carrying the cake to wait for a nod from me. I want to be in front of the birthday child, not behind the crowd, when the singing starts.",
        },
        {
          title: "Family photos go first.",
          body: "Grandparents, siblings and the whole family together are easiest early, before sugar and friends pull everyone in different directions. We build the list ahead of time and get those frames in the first part of the party.",
        },
        {
          title: "Little kids run the schedule.",
          body: "For a toddler's party, plan it around nap time if you can. I follow the birthday child rather than pose them, and a meltdown in the corner is part of the day, not the end of the photos.",
        },
        {
          title: "Party rooms are often dim.",
          body: "Basements, halls and restaurants tend to be lit warm and low. I ask about the room in advance, and if there is a window, the cake table goes near it.",
        },
        {
          title: "Traditions inside a party deserve their own plan.",
          body: "At Shilo's party the first haircut happened in the middle of the celebration. When a tradition is part of the day, it helps to know ahead who will hold the scissors or say the blessing and where the family will gather, so I can be in the right place for it.",
        },
      ],
    },
    pricing: {
      heading: "How much does a birthday party photographer cost?",
      text: `Birthday party coverage is quoted per event as a Tailored session, based on how many hours you want covered and the party schedule. Portraits before or after the party use the standard packages: $300 for a 30-minute mini with 10+ edited images, $425 for a 60-minute Classic with 25+, and $550 for a 90-minute Full session with 40+. ${pricingNote}`,
    },
    faqs: [
      {
        question: "How much does a birthday party photographer cost?",
        answer:
          "I quote party coverage per event, based on the hours and the schedule, so send me the date and the plan and I will reply with a number. If you only want portraits of the birthday child and family, those use my standard sessions from $300 to $550.",
      },
      {
        question: "Do you photograph kids birthday parties?",
        answer:
          "Yes. I photographed Shilo's farm-themed third birthday and upsherin, from the first haircut to the cake. I follow the kids rather than pose them, and plan the family photos early, before the party gets busy.",
      },
      {
        question: "Do you photograph adult birthday parties?",
        answer:
          "Yes. Adult milestone birthdays are planned like any celebration: a short list of family and friend groupings, the toast or the cake, and the room itself. Coverage is quoted per event.",
      },
      {
        question: "Can you photograph a birthday party at home?",
        answer:
          "Yes, and for young kids I often recommend it. Home keeps naps and routines close, and I only need to know where the best window light is and where the cake will be.",
      },
      {
        question: "Where do you photograph birthday parties?",
        answer:
          "If you are looking for a birthday photographer near Skokie, I cover Skokie, Evanston, Lincolnwood, Wilmette and throughout Chicago's North Shore, at home or at a venue.",
      },
    ],
    proof: [
      {
        title: "Birthday party and first haircut celebration",
        href: "/gallery/milestone/shilo-3rd-birthday-upshirin",
        blurb: "Shilo's farm-themed third birthday and upsherin.",
      },
      {
        title: "In-home family session in West Rogers Park",
        href: "/gallery/family/west-rogers-park-9-month-family-session",
        blurb: "A nine-month milestone celebrated at home.",
      },
      {
        title: "Bar Mitzvah at the synagogue",
        href: "/gallery/event/stolberg-bar-mitzvah-noam",
        blurb: "Full celebration coverage, from the ceremony to the party details.",
      },
    ],
    related: [
      { label: "Milestone Photography", href: "/sessions/milestone-photography" },
      { label: "First Birthday Photoshoot", href: "/sessions/first-birthday-photography" },
      { label: "Cake Smash Photography", href: "/sessions/cake-smash-photography" },
      { label: "Bar and Bat Mitzvahs", href: "/sessions/bar-mitzvah-photography" },
      { label: "Family Celebration Photography", href: "/sessions/family-celebration-photography" },
      { label: "What Is an Upsherin?", href: "/blog/what-is-an-upsherin" },
      { label: "View the Milestone Gallery", href: "/gallery/milestone" },
      { label: "Sessions and Pricing", href: "/sessions" },
    ],
    cta: {
      heading: "Planning a birthday?",
      text: "Send me the date, the place and a rough schedule for the party, and I will reply with a quote and a plan for the photos.",
      button: "Request a Quote",
    },
    serviceType: "Birthday Party Photography",
  },

  "first-birthday-photography": {
    slug: "first-birthday-photography",
    shortName: "First Birthday Sessions",
    title: "Skokie First Birthday Photographer, North Shore",
    description:
      "A first birthday photoshoot at home or outdoors in Skokie and Chicago's North Shore. Portraits, family photos and an optional cake smash. From $300.",
    eyebrow: "Skokie and Chicago North Shore",
    h1: "First Birthday Photography",
    tagline: "One whole year of them. A first birthday photoshoot that looks like your baby, at home or outdoors.",
    heroImage: "/photos/west-rogers-park-9-month-family/15.jpg",
    heroAlt: "Parents laughing and lifting their baby boy above the couch during an in-home session in West Rogers Park",
    featureImage: {
      src: "/photos/west-rogers-park-9-month-family/11.jpg",
      alt: "Smiling baby boy in a knit sweater sitting on a cream blanket held up by his parents at home",
      width: 1440,
      height: 2048,
    },
    cardBlurb: "A first birthday photoshoot at home in {town} or at a park nearby, with the family and an optional cake smash.",
    intro: [
      {
        heading: "What is a first birthday photoshoot?",
        paragraphs: [
          "A first birthday photoshoot is a short, relaxed session around your baby's first birthday: portraits of your one-year-old, photos with parents and siblings, and, if you want it, a cake at the end. I photograph first birthday sessions at home or at a park in Skokie, Evanston, Lincolnwood, Wilmette and Chicago's North Shore, and they start at $300.",
          "It is not a studio set with a backdrop and a shot list. We work in the room your baby already knows, by the brightest window, and follow whatever they feel like doing that day: crawling, cruising along the couch, pulling every book off the shelf. The photos end up looking like your baby at one, which is the whole point.",
          "I photographed a nine-month milestone session for a family at home in West Rogers Park: cuddles on the couch, peekaboo through the crib, a blanket held up behind him like a little backdrop. A first birthday session is planned the same way, just a few months older and usually a lot faster.",
        ],
      },
      {
        heading: "Do you do cake smash photos?",
        paragraphs: [
          "Yes, a cake smash can be part of any first birthday session. We do the clean portraits and family photos first, while the outfit is still clean, then bring out the cake for the last part of the session. You bring the cake, I bring a drop cloth, and a bath right afterward is part of the plan.",
          "Your baby might dive in with both hands, or poke it once and look at you like you have lost your mind. Either one will make a great photo, so there is nothing to get right.",
        ],
      },
      {
        heading: "Should the first birthday photoshoot be at home or outdoors?",
        paragraphs: [
          "Home is usually easiest for a one-year-old: naps stay on schedule, favorite toys are close, and there is a floor to crawl on. Outdoors works beautifully in spring, summer and early fall, at a quiet park with shade and soft grass. We can meet at a park near you, or I will suggest one when we plan.",
          "If you are also having a party, the session can happen a few days before, so the photos are ready to share and nobody is trying to pose a tired baby in the middle of the celebration. If you want the party itself photographed, that is party coverage, which I plan separately.",
        ],
      },
    ],
    includes: {
      heading: "What you get",
      items: [
        { label: "At home or outdoors", text: "your living room, your backyard, or a park nearby" },
        { label: "Baby-led timing", text: "booked around naps and feeds, not the other way around" },
        { label: "Family frames", text: "parents, siblings and grandparents if they are around" },
        { label: "Optional cake smash", text: "saved for the end, after the clean portraits" },
        { label: "Professionally edited images", text: "delivered in a private online gallery" },
        { label: "Full print rights", text: "for announcements, thank-you cards and the first birthday album" },
      ],
    },
    why: {
      heading: "What makes first birthday photos work",
      items: [
        {
          title: "The best hour is after a nap and a feed.",
          body: "A one-year-old who just woke up happy is worth more than any prop. Tell me their schedule and I will book the session around it.",
        },
        {
          title: "Clean first, cake last.",
          body: "Frosting goes everywhere, fast. Portraits and family photos happen first, then the cake, then the bath.",
        },
        {
          title: "Simple outfits photograph best.",
          body: "Soft neutral colors and knit textures keep the attention on your baby's face. Skip big logos and anything that needs constant fixing.",
        },
        {
          title: "Walkers move faster than you think.",
          body: "If your baby has just started walking, we work in one room or a small corner of a park and let them come back to you. A parent nearby to catch and redirect is part of the plan.",
        },
        {
          title: "Same home, same light, one whole year.",
          body: "If we photographed your newborn session at home, we can come back to the same window. A newborn photo and a first birthday photo taken in the same spot belong next to each other.",
        },
      ],
    },
    pricing: {
      heading: "How much does a first birthday photoshoot cost?",
      text: `First birthday sessions use the standard packages: $300 for a 30-minute mini with 10+ edited images, $425 for a 60-minute Classic with 25+, and $550 for a 90-minute Full session with 40+. A first birthday with a cake smash and family frames usually suits the Classic, because it leaves time for portraits, the cake and a break in between. ${pricingNote}`,
    },
    faqs: [
      {
        question: "How much does a first birthday photoshoot cost?",
        answer:
          "My first birthday sessions run from $300 for a 30-minute mini to $550 for a 90-minute Full session, with edited images and full print rights included. Most families with a cake smash choose the $425 Classic, which gives time for portraits, family photos and the cake.",
      },
      {
        question: "When should we take first birthday photos?",
        answer:
          "Any time in the weeks around the birthday works, and a few days before the party is often the easiest. I book the session for the time of day your baby is happiest, usually right after a nap and a feed.",
      },
      {
        question: "Can a first birthday photoshoot be done at home?",
        answer:
          "Yes, and I usually recommend it. Home keeps naps on schedule and toys within reach, and I only need one room with a good window.",
      },
      {
        question: "Do you do cake smash photos?",
        answer:
          "Yes. A cake smash can be added to any first birthday session. We do the clean portraits and family photos first, then the cake, and you bring the cake while I bring a drop cloth.",
      },
      {
        question: "What should my baby wear for first birthday photos?",
        answer:
          "Soft, simple clothes in neutral or warm colors, like a knit sweater or a plain romper. If you are doing a cake smash, bring a second outfit or plan on just a diaper cover for the cake part.",
      },
      {
        question: "Where do you photograph first birthday sessions?",
        answer:
          "At homes and parks in Skokie, Evanston, Lincolnwood, Wilmette, West Rogers Park and Chicago's North Shore.",
      },
    ],
    proof: [
      {
        title: "In-home family session in West Rogers Park",
        href: "/gallery/family/west-rogers-park-9-month-family-session",
        blurb: "A nine-month milestone at home: couch cuddles, crib peekaboo and a lot of laughing.",
      },
      {
        title: "Birthday party and first haircut celebration",
        href: "/gallery/milestone/shilo-3rd-birthday-upshirin",
        blurb: "Shilo's third birthday and upsherin, from the candles to a frosting-covered kiss from grandma.",
      },
      {
        title: "In-home newborn session in Skokie",
        href: "/gallery/newborn/cooper-family-welcome-baby-billie",
        blurb: "Where the first year starts: baby Billie at home by the window light.",
      },
    ],
    related: [
      { label: "Milestone Photography", href: "/sessions/milestone-photography" },
      { label: "Newborn Photography", href: "/sessions/newborn-photography" },
      { label: "Birthday Party Photography", href: "/sessions/birthday-party-photography" },
      { label: "Cake Smash Photography", href: "/sessions/cake-smash-photography" },
      { label: "Baby's First Year Photo Plan", href: "/blog/babys-first-year-photo-plan" },
      { label: "Sessions and Pricing", href: "/sessions" },
    ],
    cta: {
      heading: "Is a first birthday coming up?",
      text: "Tell me your baby's birthday, whether you want a cake smash, and whether home or a park feels right. I will suggest a time and a package.",
      button: "Plan the Session",
    },
    serviceType: "Milestone Photography",
  },

  "cake-smash-photography": {
    slug: "cake-smash-photography",
    shortName: "Cake Smash Sessions",
    title: "Cake Smash Photographer in Skokie and the North Shore",
    description:
      "Cake smash photographer for Skokie, Evanston, Wilmette and Chicago's North Shore. Sessions at home or outdoors in natural light, from $300.",
    eyebrow: "Skokie and Chicago North Shore",
    h1: "Cake Smash Photography",
    tagline: "A few clean portraits, one cake, and whatever your baby decides to do with it.",
    heroImage: "/photos/shilo-upshirin-birthday/05-grandma-kiss-cake.jpg",
    heroAlt: "Grandmother kissing her granddaughter's cheek while the little girl still has frosting on her face after birthday cake",
    cardBlurb: "A cake smash session at home in {town} or at a park nearby, with clean portraits first and the cake at the end.",
    intro: [
      {
        heading: "Looking for a cake smash photographer near me?",
        paragraphs: [
          "I am a cake smash photographer for families in Skokie, Evanston, Lincolnwood, Wilmette and across Chicago's North Shore, and I come to you: your home or a park nearby, in natural light, with no studio. Cake smash sessions use my regular packages, starting at $300 for a 30-minute mini session.",
          "A cake smash photoshoot is a short session around your baby's first birthday where they meet a cake of their very own, usually for the first time. Some babies dive in with both hands. Some poke it once and look at you for help. Either way, the photos end up looking like your baby at one.",
        ],
      },
      {
        heading: "How does a cake smash session work?",
        paragraphs: [
          "A cake smash session runs in three parts: a few clean portraits first, then the cake, then a bath or cleanup moment if your family wants it. Starting clean means you get photos of your baby's face and outfit before the frosting arrives, plus a few with parents and siblings while everyone is still presentable.",
          "Then the cake comes out, and I follow your baby's lead. I stay low and close, and nobody needs to direct anything. If you want the bath at the end, those bubbly, frosting-streaked photos are often the sweetest of the whole session.",
        ],
      },
      {
        heading: "What is the best age for a cake smash photoshoot?",
        paragraphs: [
          "The best time for a cake smash is around the first birthday, when your baby can sit up steadily, grab with both hands and is curious about everything in front of them. A few weeks before or after the birthday works just as well, and a session before the party means the photos can be ready to share.",
          "Timing within the day matters even more than the date. A baby who just woke up from a nap and had a little something to eat is the happiest version of themselves, so we plan the session around naps instead of the other way around.",
        ],
      },
      {
        heading: "Can we do a cake smash at home or outdoors?",
        paragraphs: [
          "Yes, a cake smash can happen at home or outdoors. At home we work near your brightest window, on a floor or spot you do not mind getting messy, with the bath just down the hall. Outdoors works well in warmer months at a backyard or a quiet park with shade, where a little frosting on the grass is no big deal.",
          "We will talk through the spot, the cake and the outfit before the day, so the session itself can be easy.",
        ],
      },
    ],
    includes: {
      heading: "What you get",
      items: [
        { label: "At home or outdoors", text: "your living room, your backyard, or a park nearby" },
        { label: "Clean portraits first", text: "your baby and family before the frosting arrives" },
        { label: "The cake smash itself", text: "every grab, taste and surprised face" },
        { label: "Optional bath or cleanup photos", text: "if your family wants that part too" },
        { label: "Professionally edited images", text: "delivered in a private online gallery" },
        { label: "Full print rights", text: "for the first birthday album, cards and the wall" },
      ],
    },
    why: {
      heading: "What makes cake smash photos work",
      items: [
        {
          title: "Plan around the nap, not the clock.",
          body: "A rested, fed baby is curious about the cake. A tired one is not. Tell me your baby's schedule and we will pick the time that fits it.",
        },
        {
          title: "Clean first, cake last.",
          body: "Once the frosting starts, there is no going back. Portraits and family photos come first, so you have both versions of the day.",
        },
        {
          title: "A simple cake photographs best.",
          body: "Soft colors and a plain shape keep the attention on your baby's face, not on the decorations.",
        },
        {
          title: "There is no wrong reaction.",
          body: "Some babies smash, some taste politely, some cry for a minute and then laugh. Every one of those is a real photo of your baby at one.",
        },
        {
          title: "Expect a mess, and plan where it goes.",
          body: "We choose a spot you do not mind getting sticky, and keep the bath or cleanup close by.",
        },
      ],
    },
    pricing: {
      heading: "How much does a cake smash photographer cost?",
      text: `Cake smash sessions use my standard packages: $300 for a 30-minute mini with 10+ edited images, $425 for a 60-minute Classic with 25+, and $550 for a 90-minute Full session with 40+. There is no separate cake smash price. The Classic usually fits best, because it leaves time for clean portraits, the cake and the cleanup without rushing your baby. ${pricingNote}`,
    },
    faqs: [
      {
        question: "How much does a cake smash photoshoot cost?",
        answer:
          "My cake smash sessions use the standard packages, from $300 for a 30-minute mini to $550 for a 90-minute Full session, with edited images and full print rights included. The $425 Classic usually fits best, with time for portraits, the cake and the cleanup.",
      },
      {
        question: "Can a cake smash be done at home or outdoors?",
        answer:
          "Yes, both work. At home we set up near your brightest window with the bath close by, and outdoors a backyard or a quiet park with shade works well in warmer months. I do not use a studio.",
      },
      {
        question: "How messy does a cake smash get?",
        answer:
          "Usually very messy, and that is part of the fun. We do the clean portraits first, pick a spot you do not mind getting sticky, and keep the bath or cleanup close by.",
      },
      {
        question: "How long is a cake smash session?",
        answer:
          "A cake smash can fit a 30-minute mini, but most families choose the 60-minute Classic. It leaves time for clean portraits first, the cake, and a bath or cleanup without rushing your baby.",
      },
      {
        question: "When should I book a cake smash session?",
        answer:
          "Reach out a few weeks before your baby's first birthday so we can find a date and a time that fits their naps. A session before the party means your photos can be ready to share.",
      },
      {
        question: "What is the best age for cake smash photos?",
        answer:
          "Around the first birthday, when your baby sits steadily, grabs with both hands and is curious about everything. A few weeks either side of the birthday works just as well.",
      },
    ],
    faqHeading: "Common questions about cake smash photography",
    proof: [
      {
        title: "Birthday party and first haircut celebration",
        href: "/gallery/milestone/shilo-3rd-birthday-upshirin",
        blurb: "Shilo's third birthday and upsherin, from the farm cake and candles to a frosting-covered kiss from grandma.",
      },
      {
        title: "In-home family session in West Rogers Park",
        href: "/gallery/family/west-rogers-park-9-month-family-session",
        blurb: "A nine-month milestone at home: couch cuddles, crib peekaboo and a lot of laughing.",
      },
      {
        title: "In-home newborn session in Skokie",
        href: "/gallery/newborn/cooper-family-welcome-baby-billie",
        blurb: "Where the first year starts: baby Billie at home by the window light.",
      },
    ],
    related: [
      { label: "First Birthday Photoshoot", href: "/sessions/first-birthday-photography" },
      { label: "Birthday Party Photography", href: "/sessions/birthday-party-photography" },
      { label: "Milestone Photography", href: "/sessions/milestone-photography" },
      { label: "Sessions and Pricing", href: "/sessions" },
    ],
    cta: {
      heading: "Planning a cake smash?",
      text: "Tell me your baby's birthday, their nap schedule, and whether home or a park feels right. I will suggest a time and a package.",
      button: "Plan the Session",
    },
    serviceType: "Cake Smash Photography",
  },

  "christmas-mini-sessions": {
    slug: "christmas-mini-sessions",
    shortName: "Christmas Mini Sessions",
    title: "Christmas Mini Sessions in Skokie and the North Shore",
    description:
      "Christmas mini sessions in Skokie, Evanston, Wilmette and Chicago's North Shore: 30 minutes at home by the tree or at a park, 10+ edited images, $300.",
    eyebrow: "Skokie and Chicago North Shore",
    h1: "Christmas Mini Sessions",
    tagline: "Thirty minutes by your tree or at a park nearby, and a photo for this year's card.",
    heroImage: "/photos/family-bed-portrait.jpg",
    heroAlt: "Parents with a newborn and two young daughters in soft sweaters smiling together on a bed at home",
    featureImage: {
      src: "/photos/west-rogers-park-9-month-family/18.jpg",
      alt: "Mom kissing her smiling baby's cheek while dad laughs and holds him in a knit sweater at home",
      width: 1415,
      height: 2048,
    },
    cardBlurb: "A 30-minute Christmas or holiday session at home in {town} by the tree, or at a park nearby. Timed for holiday cards.",
    intro: [
      {
        heading: "Where can I book Christmas mini sessions near me?",
        paragraphs: [
          "I offer Christmas mini sessions for families in Skokie, Evanston, Wilmette, Lincolnwood and across Chicago's North Shore: 30 minutes at your home by the tree or at a park near you, with 10+ edited images for $300. We pick a date that works for your family, so there is no set mini day to squeeze into.",
          "A Christmas mini session is my regular Mini Session, planned around the holidays. It is the same natural light and gentle direction I bring to every family session, just shorter, and timed so your gallery arrives before your holiday cards need to go out. If you want more time or more images, the Classic and Full sessions work for Christmas photos too.",
        ],
      },
      {
        heading: "Should we do Christmas photos at home or outdoors?",
        paragraphs: [
          "At home is the coziest choice for most families. We turn the tree lights on, turn the overhead lights off, and work with daylight from your brightest window, so faces stay soft and natural while the tree glows behind you. The kids can be in socks, nobody is cold, and the room does not need to be spotless. I need one bright window and a little clear space near the tree.",
          "If you would rather be outside, a park near your home in November or early December gives you bare branches, warm dry grass and soft, low light. Outdoor minis in winter stay short and simple, so little ones stay happy, and we can move the date if the weather turns.",
        ],
      },
      {
        heading: "When should I book Christmas mini sessions for holiday cards?",
        paragraphs: [
          "Book at least three weeks before your card print deadline. Galleries are delivered within 2 to 3 weeks, and you will want a few days to choose a favorite and design the card. If you have a firm deadline, tell me when you book and I will plan the session date around it.",
          "For more on timing, setups and ideas for the whole season, my guide to planning Christmas family photos is linked at the bottom of this page.",
        ],
      },
      {
        heading: "Do you do Hanukkah family photos too?",
        paragraphs: [
          "Yes. A holiday mini works just as well around the menorah as around a tree, and some families do both. My guide to planning a Hanukkah photoshoot, linked below, covers candlelight, timing and what to wear.",
        ],
      },
    ],
    includes: {
      heading: "What a Christmas mini session includes",
      items: [
        { label: "30-minute session", text: "at your home by the tree or at a park near you" },
        { label: "10+ edited digital images", text: "in a private online gallery" },
        { label: "Full print rights", text: "for holiday cards, prints and gifts for grandparents" },
        { label: "A date that works for you", text: "we pick it together, no set mini day" },
        { label: "Gallery in 2 to 3 weeks", text: "planned around your card deadline" },
      ],
    },
    why: {
      heading: "What makes Christmas mini sessions work",
      items: [
        {
          title: "Get the card photo first.",
          body: "We start with one frame where everyone looks at the camera. Once the card is covered, everyone can relax, and the rest of the session is cuddles, tickles and real moments.",
        },
        {
          title: "Tree lights on, overhead lights off.",
          body: "Daylight from a window keeps skin tones true, and the tree turns into a warm glow behind you instead of a bright spot.",
        },
        {
          title: "Coordinate, do not match.",
          body: "Two or three colors like cream, forest green, burgundy and navy, in soft knits, look like the holidays without a single reindeer. Matching pajamas are fun for the last few frames.",
        },
        {
          title: "Thirty minutes suits an immediate family.",
          body: "For grandparents and cousins, a new baby, or a toddler who needs time to warm up, the Classic or Full session gives everyone room. I will tell you honestly which one fits.",
        },
      ],
    },
    pricing: {
      heading: "How much is a Christmas mini session?",
      text: `A Christmas mini session is $300 for 30 minutes at one location with 10+ edited images. For a bigger family or a slower pace, the Classic is $425 for 60 minutes and 25+ images, and the Full is $550 for 90 minutes and 40+ images. ${pricingNote}`,
    },
    faqs: [
      {
        question: "What is included in a Christmas mini session?",
        answer:
          "A Christmas mini session is 30 minutes at one location, at your home by the tree or at a park near you, with 10+ edited digital images in a private online gallery and full print rights. We pick the date together.",
      },
      {
        question: "How much are Christmas mini sessions?",
        answer:
          "My Christmas mini sessions are $300 for 30 minutes and 10+ edited images. If you want more time, the Classic is $425 for 60 minutes and 25+ images, and the Full is $550 for 90 minutes and 40+ images. A $50 travel fee may apply. If you're curious, just ask!",
      },
      {
        question: "Can we do Christmas mini session photos at home?",
        answer:
          "Yes, and it is my favorite setup for the holidays. We turn the tree lights on and the overhead lights off and work by your brightest window, so the tree glows softly behind you.",
      },
      {
        question: "When should I book Christmas photos for holiday cards?",
        answer:
          "Book at least three weeks before your card print deadline, because galleries are delivered within 2 to 3 weeks. If your deadline is firm, tell me when you book and I will plan the date around it.",
      },
      {
        question: "What should we wear for Christmas mini session photos?",
        answer:
          "Pick two or three colors like cream, forest green, burgundy and navy, and let everyone wear them in different pieces. Soft knits photograph beautifully, and big logos and novelty prints are best left for another day.",
      },
      {
        question: "Is a mini session long enough for Christmas photos?",
        answer:
          "For an immediate family, yes. Thirty minutes gives you a card photo and a few extras to frame, while extended family, a new baby or a shy toddler usually do better with a 60 or 90-minute session.",
      },
    ],
    proof: [
      {
        title: "In-home family session in West Rogers Park",
        href: "/gallery/family/west-rogers-park-9-month-family-session",
        blurb: "Not a holiday session, but the same idea at home: window light, the couch and a lot of laughing.",
      },
      {
        title: "Outdoor family session at the Skokie Public Library",
        href: "/gallery/family/glickman-family-skokie-library",
        blurb: "Short, relaxed and full of movement, close to home in Skokie.",
      },
      {
        title: "Family session at Keay Nature Center in Wilmette",
        href: "/gallery/family/keay-nature-center-wilmette-family-session",
        blurb: "Wooded paths and soft light at a North Shore park.",
      },
    ],
    related: [
      { label: "Mini Sessions", href: "/sessions/mini-sessions" },
      { label: "Planning Christmas Family Photos", href: "/blog/christmas-holiday-family-photos" },
      { label: "What to Wear for Family Photos", href: "/blog/what-to-wear-family-photo-session" },
      { label: "Planning a Hanukkah Photoshoot", href: "/blog/hanukkah-family-photoshoot" },
      { label: "Sessions and Pricing", href: "/sessions" },
    ],
    cta: {
      heading: "Want photos for this year's card?",
      text: "Tell me when your cards need to go out and whether you are picturing the tree at home or a walk in the park. I will suggest a date and a package.",
      button: "Plan a Christmas Mini",
    },
    serviceType: "Family Photography",
  },
  "family-celebration-photography": {
    slug: "family-celebration-photography",
    shortName: "Family Celebrations",
    title: "Skokie Event Photographer for Family Celebrations",
    description:
      "Event photographer in Skokie and Chicago's North Shore for reunions, baby namings, anniversaries, milestone birthdays and holidays. Quoted per event.",
    eyebrow: "Skokie and Chicago North Shore",
    h1: "Family Celebration and Event Photography",
    tagline: "Everyone you love in one room, and photos of it that you get to be in too.",
    heroImage: "/photos/stolberg-bar-mitzvah/04-men-carrying-noam.jpg",
    heroAlt: "Five smiling men in front of a Torah ark holding the Bar Mitzvah boy in their arms at a family celebration",
    featureImage: {
      src: "/photos/stolberg-bar-mitzvah/02-family-portrait-ark.jpg",
      alt: "Parents with their son and two daughters, all dressed in navy, in front of the Torah ark at his Bar Mitzvah",
      width: 1333,
      height: 2000,
    },
    cardBlurb: "Reunions, baby namings, anniversaries and holiday gatherings photographed in {town} and nearby.",
    intro: [
      {
        heading: "Looking for an event photographer near me in Skokie or the North Shore?",
        paragraphs: [
          "I am Gabi, an event photographer in Skokie, and I offer coverage of family celebrations at homes, synagogues, restaurants and party rooms in Skokie, Evanston, Wilmette and Chicago's North Shore. Coverage is quoted per event, based on the hours you want and the plan for the day.",
          "If you typed \"event photographer near me\" because your family is finally getting together, this page is for you: a reunion, a baby naming, an anniversary, a parent's big birthday, a holiday with everyone at the table. I photograph families, so I look at a party the way a family does. Who came the farthest. Who always ends up in the kitchen together. Which cousin the little ones follow around.",
        ],
      },
      {
        heading: "What kinds of family celebrations do you photograph?",
        paragraphs: [
          "I offer coverage for family reunions, baby namings, anniversary parties, adult milestone birthdays and holiday gatherings. Families are the heart of my work, and that is true of the events I take on too.",
          "You can see two celebrations in my galleries. Noam's Bar Mitzvah has the family portraits at the ark, a group of men holding him up in their arms, and the small details of the party, down to the monogrammed napkins. Shilo's third birthday has an upsherin, a first haircut, in the middle of the party, with a grandmother holding the lock of hair. Those are the photos I would look for at your celebration too.",
          "Bar and Bat Mitzvahs and birthday parties each have their own page, because they run on their own schedule. Both are linked at the bottom of this one.",
        ],
      },
      {
        heading: "How does photography work at a baby naming, reunion or anniversary?",
        paragraphs: [
          "A baby naming is short, so I ask ahead who will hold the baby, who will speak and where everyone will stand. If it is part of a Shabbat service, ask your synagogue whether photography is allowed. When it is not, we can take the family portraits on another day.",
          "A reunion needs the whole group early, before people drift toward the food. After that come the smaller groups, the grandparents with the grandchildren, and plenty of time for the conversations that go on around them.",
          "At an anniversary party, I start with a few quiet photos of the couple before the guests arrive. Then I watch for the toast, and for the faces of the people listening to it.",
          "At a holiday gathering, I come for the part of the day you most want to remember, whether that is the cooking, the candles or the table once everyone sits down. If your family does not use cameras on the holiday itself, we can choose a different day while everyone is still in town.",
        ],
      },
      {
        heading: "Do we need event coverage or a family session?",
        paragraphs: [
          "Choose event coverage if you want the party itself: the guests, the speeches, the food, the hugs at the door. Choose a family session if what you really want is one good photo of everybody, plus each household on its own.",
          "If the group photo is the goal, my extended family session is the simpler choice, and it uses my standard packages. If you want both, tell me, and I will plan portraits at the start of the celebration.",
        ],
      },
    ],
    includes: {
      heading: "What you get",
      items: [
        { label: "A plan before the day", text: "the schedule, the room, and the moments you do not want missed" },
        { label: "A list of family groupings", text: "so grandparents, siblings and out-of-town cousins are all in the photos" },
        { label: "Coverage of the celebration", text: "arrivals, toasts, traditions, and the quiet conversations in between" },
        { label: "The details", text: "the table, the cake, the old photographs someone brought to pass around" },
        { label: "Professionally edited images", text: "delivered in a private online gallery you can share with the whole family" },
        { label: "Full print rights", text: "for albums, prints and gifts" },
      ],
    },
    why: {
      heading: "What makes family celebration photos work",
      items: [
        {
          title: "Give me one person who knows everyone.",
          body: "An aunt or a cousin who can call people over by name makes the group photos go quickly, and you can stay with your guests.",
        },
        {
          title: "Grandparents come first.",
          body: "I photograph the oldest and the youngest in the family early, while they are comfortable and rested. I bring the group to their chair if that is easier than asking them to stand.",
        },
        {
          title: "Tell me about the toast before it starts.",
          body: "I want to be in place before the first word, with a clear view of the person speaking and the person they are speaking about.",
        },
        {
          title: "Turn on the lights you would turn on for company.",
          body: "Restaurants and living rooms get dim in the evening. Tell me about the room ahead of time, and we can choose a bright corner or a window for the family photos.",
        },
        {
          title: "Let me know what is tender.",
          body: "Someone may be missing this year, or two relatives may be better off in separate photos. A quiet word before the day helps me be thoughtful about it.",
        },
      ],
    },
    pricing: {
      heading: "How much does an event photographer cost?",
      text: `I quote family celebrations per event as a Tailored session, based on the hours of coverage, the schedule and the number of locations. If you only want portraits before or after the party, those use my standard packages, starting at $300. ${pricingNote}`,
    },
    faqHeading: "Common questions about event photography",
    faqs: [
      {
        question: "How do I find an event photographer near me for a family party?",
        answer:
          "Look for someone whose galleries show real families at real celebrations, then ask how they handle the group photos and the light in your space. I am based in Skokie and available for family celebrations there and in Evanston, Wilmette, Lincolnwood and across Chicago's North Shore.",
      },
      {
        question: "How much does an event photographer cost for a family celebration?",
        answer:
          "I quote each celebration on the hours of coverage, the schedule and the number of locations. Send me the date, the place and a rough plan and I will reply with a quote. Portraits before or after the party use my standard packages, starting at $300.",
      },
      {
        question: "Do you photograph baby namings?",
        answer:
          "Yes, I offer baby naming photography at home, at a synagogue or at a restaurant. If the naming is part of a Shabbat service, check with your synagogue about photography first. If it is not allowed, we can plan family portraits for another day.",
      },
      {
        question: "Can you photograph a family reunion?",
        answer:
          "Yes, I offer reunion coverage. The plan is the whole group early, then the smaller family groups, and then the day as it happens. If you only want the group portraits and not the party, an extended family session is the better fit.",
      },
      {
        question: "Do you photograph anniversary parties and adult milestone birthdays?",
        answer:
          "Yes. I plan both around a few portraits before the guests arrive, a short list of family and friend groupings, and the toast. Coverage is quoted per event.",
      },
      {
        question: "Can you photograph a small family gathering at home?",
        answer:
          "Yes, a celebration does not have to be big to be worth photographing. For a small gathering, a standard session may be all you need, and I will tell you if I think so when you send me the plan.",
      },
    ],
    proof: [
      {
        title: "Bar Mitzvah at the synagogue",
        href: "/gallery/event/stolberg-bar-mitzvah-noam",
        blurb: "Noam's Bar Mitzvah, with the family at the ark and the details of the celebration.",
      },
      {
        title: "Birthday party and first haircut celebration",
        href: "/gallery/milestone/shilo-3rd-birthday-upshirin",
        blurb: "Shilo's farm-themed third birthday, with an upsherin in the middle of the party.",
      },
      {
        title: "In-home family session in West Rogers Park",
        href: "/gallery/family/west-rogers-park-9-month-family-session",
        blurb: "A family session at home, for a baby's nine-month milestone.",
      },
    ],
    related: [
      { label: "Bar and Bat Mitzvah Photography", href: "/sessions/bar-mitzvah-photography" },
      { label: "Birthday Party Photography", href: "/sessions/birthday-party-photography" },
      { label: "Extended Family Photography", href: "/sessions/extended-family-photography" },
      { label: "View the Event Gallery", href: "/gallery/event" },
      { label: "Sessions and Pricing", href: "/sessions" },
    ],
    cta: {
      heading: "Is your family getting together?",
      text: "Send me the date, the place and a rough plan for the day, and tell me who is coming. I will reply with a quote and some ideas for the photos.",
      button: "Request a Quote",
    },
    serviceType: "Event Photography",
  },
};

export const serviceSlugs = Object.keys(services);
// Slugs rendered by the dynamic /sessions/[service] route.
export const dynamicServiceSlugs = serviceSlugs.filter((s) => !services[s].hasOwnPage);

export function getService(slug: string): ServicePage | undefined {
  return services[slug];
}
