import { site, type Faq } from "./site";
import { legacyLocationData } from "./locations-legacy";

export interface ProofItem {
  title: string;
  href: string;
  blurb: string;
}

export interface LocationPage {
  slug: string;
  updated: string; // YYYY-MM-DD of the last real content change; the sitemap's lastmod
  name: string;
  title: string; // 60 chars or less, brand added by the layout template
  description: string; // 155 chars or less
  h1: string;
  heroLabel: string;
  intro: string[]; // two citable sentences: who, what, where
  content: string[]; // body paragraphs
  // Optional H2 subsections shown after `content`, e.g. "Newborn photos in Evanston".
  // They give the newborn and maternity searches in a town a heading of their own.
  sections?: { heading: string; paragraphs: string[] }[];
  landmarks: string[];
  why: { title: string; body: string }[]; // what makes sessions here work
  faqs: Faq[];
  proof: ProofItem[];
  nearby: string[]; // slugs
  driveNote: string;
}

const proofSkokieLibrary: ProofItem = {
  title: "Outdoor family session at the Skokie Public Library",
  href: "/gallery/family/glickman-family-skokie-library",
  blurb: "A relaxed outdoor family session in the heart of Skokie, all natural light.",
};
const proofSkokieNewborn: ProofItem = {
  title: "In-home newborn session in Skokie",
  href: "/gallery/newborn/cooper-family-welcome-baby-billie",
  blurb: "Baby Billie at home with her family, photographed by the window light in their own space.",
};
const proofHoffmanNewborn: ProofItem = {
  title: "In-home newborn lifestyle session",
  href: "/gallery/newborn/hoffman-family-welcome-baby-ava",
  blurb: "Baby Ava's first days at home, all window light.",
};
const proofWilmetteKeay: ProofItem = {
  title: "Family session at Keay Nature Center in Wilmette",
  href: "/gallery/family/keay-nature-center-wilmette-family-session",
  blurb: "Wooded paths, soft light, and a family that let the kids lead the way.",
};
const proofWestRogersPark: ProofItem = {
  title: "In-home family session in West Rogers Park",
  href: "/gallery/family/west-rogers-park-9-month-family-session",
  blurb: "A nine-month milestone photographed at home, right where the everyday happens.",
};
const proofSweetBabyGirl: ProofItem = {
  title: "Newborn session in Skokie",
  href: "/gallery/newborn/sweet-baby-girl-newborn-skokie",
  blurb: "A sweet baby girl at home with her parents, with quiet nursery portraits and a few family moments outside.",
};
const proofDowntownNewborn: ProofItem = {
  title: "Downtown Chicago newborn session",
  href: "/gallery/newborn/nemsick-family-welcome-baby-henry",
  blurb: "Baby Henry at home in the city, sibling included.",
};
const proofGarfield: ProofItem = {
  title: "Garfield Park Conservatory engagement session",
  href: "/gallery/milestone/garfield-park-conservatory-engagement",
  blurb: "Greenery and soft indoor light, a favorite for couples in any season.",
};
const proofBarMitzvah: ProofItem = {
  title: "Bar Mitzvah at the synagogue",
  href: "/gallery/event/stolberg-bar-mitzvah-noam",
  blurb: "Noam's Bar Mitzvah, from putting on the tallit to the celebration afterward.",
};

// FAQ builders keep answers consistent across towns while staying specific.
const faqCost = (town: string): Faq => ({
  question: `How much does a family photographer in ${town} cost?`,
  answer: `My sessions start at $300 for a 30-minute mini session and go up to $550 for a 90-minute full session. Every package includes professionally edited images in a private online gallery with full print rights. A $50 travel fee may apply. If you're curious, just ask!`,
});
const faqInHome = (town: string): Faq => ({
  question: `Do you photograph in-home sessions in ${town}?`,
  answer: `Yes. I come to your ${town} home for newborn sessions and for family sessions whenever you would rather stay in your own space. I only need one or two spots with good window light. Your home does not need to be tidy or styled.`,
});
const faqNewbornTiming: Faq = {
  question: "When should I book newborn photos?",
  answer:
    "Reach out during your third trimester, ideally around 30 to 34 weeks, so we can hold a tentative date. The best window for newborn photos is 5 to 14 days after birth, but older newborns photograph beautifully too.",
};
const faqBestTime = (spot: string): Faq => ({
  question: `What is the best time of day for outdoor family photos in ${spot}?`,
  answer: `The last 60 to 90 minutes before sunset. The light is soft and warm, and it flatters everyone. For families with young kids I sometimes suggest the first hour after sunrise instead, when the parks are quiet and moods are fresh.`,
});
const faqBookAhead: Faq = {
  question: "How far in advance should I book?",
  answer:
    "Two to three weeks ahead works for most of the year. Fall sessions fill fastest, so for September and October dates I recommend booking in August. Holiday card sessions should be booked by early October.",
};
const faqKids: Faq = {
  question: "What if my kids will not cooperate?",
  answer:
    "That is completely normal and it is planned for. I gently guide instead of posing, we take breaks when someone needs one, and the wiggly, silly, in-between moments are usually the photos families end up framing.",
};

export const locationPages: Record<string, LocationPage> = {
  skokie: {
    slug: "skokie",
    updated: "2026-12-14",
    name: "Skokie",
    title: "Skokie Family and Newborn Photographer",
    description:
      "Family, newborn and maternity photo sessions in Skokie, IL, at home, at Emily Oaks, the Sculpture Park or the library. Sessions from $300.",
    h1: "Skokie Family Photographer",
    heroLabel: legacyLocationData.skokie.heroLabel,
    intro: [
      "Tovy Photography is a photographer in Skokie, IL for families, newborns and expecting parents, with newborn sessions in your own Skokie home and family and maternity sessions in natural light at Emily Oaks Nature Center, the Skokie Northshore Sculpture Park, Laramie Park or the Skokie Public Library.",
      `Skokie is where I live, so sessions here mean familiar parks and a photographer who knows which corner of Emily Oaks glows at 6 pm. Packages start at $${site.pricing.mini}, and my [sessions and pricing page](/sessions) has the full list.`,
    ],
    // Gabi's legacy paragraphs, word for word (em dashes replaced per the brand rule), with the
    // Skokie Public Library session and the homepage link added between them.
    content: [
      "As a Skokie-based family and newborn photographer, I'm deeply rooted in this community. Skokie is home. It's where I raise my family, where I know every park's best golden hour spot, and where I've built relationships with families who trust me to capture their most meaningful moments.",
      "Skokie offers some of the most beautiful locations for family photography sessions. From the lush green spaces of Emily Oaks Nature Center to the vibrant gardens at the Skokie Northshore Sculpture Park, there's no shortage of stunning natural backdrops right in our neighborhood. I love shooting at Laramie Park during golden hour, where the light filters through the trees in the most magical way.",
      "One Skokie family session I photographed happened at the Skokie Public Library on Oakton Street. We started inside the stacks, with three kids peeking out from between the books, and finished outside on the brick plaza by the sculpture. The library is also my rainy day plan for Skokie families, because its big windows give soft, even light in any weather.",
      "For families who prefer the comfort and authenticity of home, I specialize in in-home lifestyle sessions throughout Skokie. There's something irreplaceable about capturing your family in your own space, the nursery where you rock your baby to sleep, the kitchen where Saturday morning pancakes happen, the backyard where your kids run wild. These are the real moments that make your family uniquely yours.",
      "Whether you're a new family in Skokie welcoming a baby, celebrating a milestone birthday, or simply wanting to freeze time with your growing kids, I bring the same calm, playful energy to every session. My approach is naturally guided, meaning I'll gently direct without over-posing, letting the real interactions shine through. The result? Photos that feel like your family, not a staged version of it.",
      "Sessions are available throughout Skokie and surrounding areas including downtown Skokie, Old Orchard, and the residential neighborhoods that make this village so special. I'm proud to serve the diverse, vibrant community of Skokie with photography that truly sees the good in every family's story.",
      "This page is about the places and the real sessions in Skokie. For who I am and how I work as a [family photographer in Skokie](/), my homepage is the place to start.",
    ],
    sections: [
      {
        heading: "Newborn photos in Skokie",
        paragraphs: [
          "Newborn sessions in Skokie happen in your home, in whichever room has the brightest window. I photographed baby Billie's session in a Skokie home where her big sisters met her on their parents' bed, held her in front of their playhouse and then went back to jumping on the bed. All of it belongs in the gallery, because that is what the first weeks with a new baby and two big sisters look like.",
          "Another Skokie newborn session moved from the nursery glider to a spot by the window and then outside, for a few family photos under a tree in summer light. The baby sets the pace either way, and nothing in your home needs to be styled. My newborn page has the details on timing and what to expect from a [newborn photographer in Skokie](/sessions/newborn-photography).",
        ],
      },
      {
        heading: "Maternity photos in Skokie",
        paragraphs: [
          "For maternity photos in Skokie, we can meet at Emily Oaks Nature Center, where the paths through the trees and prairie grass give soft, sheltered light late in the day. The Skokie Northshore Sculpture Park is the more open choice. It runs along the east side of McCormick Boulevard between Dempster Street and Touhy Avenue, beside the channel, with long paths, a wide sky and sculptures that add a little color behind you.",
          "A maternity session at home works in every season. We can photograph you in the nursery you are getting ready, by your brightest window, with your partner and kids if you want them there. My [maternity photography page](/sessions/maternity-photography) explains how those sessions run.",
        ],
      },
    ],
    landmarks: [...legacyLocationData.skokie.landmarks, "Skokie Public Library (indoors, a rainy day backup)"],
    why: [
      {
        title: "Emily Oaks fills up on weekend evenings.",
        body: "It is the most popular spot in the village for good reason, and on a nice Saturday the boardwalk and meadow are busy. I schedule weekday evenings or the first hour after sunrise when we can, and I know the quieter paths on the west side when we cannot.",
      },
      {
        title: "Midday light on open lawns is unflattering.",
        body: "Laramie Park and the Sculpture Park are wide open, which is beautiful at golden hour and harsh at noon. I plan the session around the light, not the other way around.",
      },
      {
        title: "Many Skokie homes have deep rooms and smaller windows.",
        body: "That is fine. For in-home newborn sessions I work close to the brightest window, turn off the overhead lights, and sometimes move a chair or a crib a few feet. Condos, bungalows and split-levels all work.",
      },
      {
        title: "Fall in Skokie is short and booked early.",
        body: "Peak color on the Sculpture Park and the residential streets runs about two to three weeks in October. If you want fall photos, book in August.",
      },
      {
        title: "Emily Oaks does not allow pets.",
        body: "It is a nature center with its own rules, and pets are on the list. If the family dog is part of the photos, we choose a different park, and my guide to [family photos with a dog](/blog/family-photos-with-dog) covers how to plan that session.",
      },
      {
        title: "The Skokie Park District has a permit for photo shoots.",
        body: "The district has a media permit for still photography in its parks. I check what applies to the park and the kind of session we are planning before we book, so the day itself stays simple.",
      },
    ],
    faqs: [
      faqCost("Skokie"),
      {
        question: "Do you photograph newborns at home in Skokie?",
        answer:
          "Yes. Newborn sessions in Skokie happen in your own home, in the room with the best window light, and the baby sets the pace. I come to Skokie homes for family sessions too, and your home does not need to be tidy or styled.",
      },
      {
        question: "Where can we take maternity photos in Skokie?",
        answer:
          "Emily Oaks Nature Center is my first suggestion, for paths through trees and prairie grass and soft light late in the day. The Skokie Northshore Sculpture Park along McCormick Boulevard is a more open choice, and your home or nursery works in any season.",
      },
      {
        question: "Where are the best places for family photos in Skokie?",
        answer:
          "Emily Oaks Nature Center for woods and prairie, the Skokie Northshore Sculpture Park for open space along the canal, Laramie Park for golden hour under mature trees, and your own backyard or living room for photos that feel like your real life. On a rainy day, the Skokie Public Library is my indoor backup.",
      },
      faqBestTime("Skokie"),
      {
        question: "Do I need a permit for family photos in a Skokie park?",
        answer:
          "Sometimes. The Skokie Park District has a media permit for photo shoots in its parks, so I check what applies to the park and the session we are planning before we book. Photos in your own home or backyard do not need one.",
      },
      faqNewbornTiming,
      faqBookAhead,
    ],
    proof: [
      {
        ...proofSkokieLibrary,
        title: "Family session at the Skokie Public Library",
        blurb: "Photographed in Skokie: inside the stacks and out on the library plaza, an afternoon of giggles between the books.",
      },
      {
        ...proofSkokieNewborn,
        blurb: "Photographed in a Skokie home: baby Billie with her parents and big sisters, all in window light.",
      },
      proofSweetBabyGirl,
    ],
    nearby: ["lincolnwood", "evanston", "morton-grove", "niles", "west-rogers-park"],
    driveNote: "Based in Skokie.",
  },

  evanston: {
    slug: "evanston",
    updated: "2026-11-15",
    name: "Evanston",
    title: "Evanston Family and Newborn Photographer",
    description:
      "Family photographer in Evanston, IL for family, newborn and maternity sessions at home, Ladd Arboretum or the lakefront. Ten minutes from Skokie. From $300.",
    h1: "Evanston Family Photographer",
    heroLabel: legacyLocationData.evanston.heroLabel,
    intro: [
      "Tovy Photography is a family photographer in Evanston, IL for families, newborns and expecting parents, with newborn sessions in your own Evanston home and family and maternity sessions in natural light at Ladd Arboretum, the Merrick Rose Garden, the Shakespeare Garden or the lakefront.",
      `I am based in neighboring Skokie, about ten minutes away, and packages start at $${site.pricing.mini}.`,
    ],
    content: [
      "Evanston is one of my favorite places to photograph families. With its beautiful lakefront, tree-lined streets, and charming neighborhoods, this North Shore gem provides endless inspiration for natural, authentic family photography sessions.",
      "Lighthouse Beach and the Evanston lakefront offer some of the most dramatic photography backdrops on the North Shore. The combination of water, sky, and sand creates a timeless setting for family portraits, especially during the golden hour when the light over Lake Michigan is absolutely breathtaking.",
      "Beyond the lakefront, Evanston's beautiful parks and green spaces provide lush, natural settings for family sessions. The Shakespeare Garden at Northwestern University is a hidden gem for intimate portraits, while the sprawling grounds of Centennial Park offer room for playful, active family sessions. During fall, the Maple Avenue corridor transforms into a canopy of warm golds and reds, perfect for cozy autumn family photos.",
      "I serve families throughout Evanston's diverse neighborhoods, from the bustling downtown area near Davis Street to the quiet, tree-lined blocks of South Evanston, and the stately homes along Sheridan Road. Each neighborhood has its own character, and I love incorporating these authentic backdrops into your family's story.",
      "For a family session in summer, when the city keeps photo shoots off the beach, Ladd Arboretum is where I would start. It runs along the canal on McCormick Boulevard with trees, open grass and the International Friendship Garden, and there is room for toddlers to wander. The Merrick Rose Garden, at Oak Avenue and Lake Street near downtown, is smaller and blooms from May into October, which suits a short mini session.",
    ],
    sections: [
      {
        heading: "Newborn photos in Evanston",
        paragraphs: [
          "Newborn sessions in Evanston happen at home. We stay in whichever room has the softest daylight, the baby eats, sleeps and wakes on their own schedule, and I photograph the family around them as the morning unfolds. Nothing gets set up and nothing needs styling. A condo near downtown, an older apartment in South Evanston or a house a few blocks from the lake all work, because one good window is enough.",
        ],
      },
      {
        heading: "Maternity photos in Evanston",
        paragraphs: [
          "For maternity photos in Evanston, the gardens are my first suggestion. The Shakespeare Garden's hedges and the roses at Merrick give soft, sheltered light from late spring into fall, and a long dress moves beautifully on the garden paths. In spring and fall, Lighthouse Beach adds the lake and a wide open sky. A maternity session at home, in the nursery you are getting ready, is always an option too.",
        ],
      },
    ],
    landmarks: [
      "Lighthouse Beach",
      "Centennial Park",
      "Shakespeare Garden at Northwestern",
      "Clark Street Beach",
      "Ladd Arboretum",
      "Merrick Rose Garden",
      "Dawes Park",
    ],
    why: [
      {
        title: "Lake Michigan wind changes everything.",
        body: "Lighthouse Beach and Clark Street Beach are stunning, but an onshore breeze turns hair, dresses and toddler moods unpredictable. I check the wind before we commit to the beach and keep the Merrick Rose Garden or Ladd Arboretum as a sheltered backup.",
      },
      {
        title: "The lakefront is off limits for photo shoots all summer.",
        body: "The City of Evanston does not allow productions of any kind on the beach or along the lakefront from Memorial Day through Labor Day, and it asks for a photo shoot application at least 15 days ahead. I check what applies to our session before we book, and summer sessions move inland or into your home.",
      },
      {
        title: "The lakefront light is strongest at sunset.",
        body: "Because the lake is to the east, late evening light comes from behind the trees and skims across the sand. That is the look most families want from an Evanston session, and it only lasts about an hour.",
      },
      {
        title: "Northwestern's campus has its own rhythm.",
        body: "The Shakespeare Garden and the lakefill are lovely, but move-in, graduation and game days bring crowds. I steer around the campus calendar when we pick a date.",
      },
    ],
    faqs: [
      faqCost("Evanston"),
      {
        question: "Do you photograph newborns at home in Evanston?",
        answer:
          "Yes. Every newborn session in Evanston happens in your own home, in the room with the best window light, and the baby sets the pace. Your home does not need to be tidy or styled.",
      },
      {
        question: "Where can we take maternity photos in Evanston?",
        answer:
          "The Shakespeare Garden at Northwestern and the Merrick Rose Garden are my first suggestions, for flowers and soft, sheltered light from late spring into fall. Lighthouse Beach works in spring and fall, and your home or nursery is a lovely choice in any season.",
      },
      {
        question: "Where are the best places for family photos in Evanston?",
        answer:
          "Lighthouse Beach for the lake and dunes, Dawes Park and the Clark Street Beach path for lakefront with shade, Ladd Arboretum for woods and a canal, and the Shakespeare Garden at Northwestern for a small, intimate garden setting. In summer, Ladd Arboretum, the Merrick Rose Garden and your home are the places to plan around.",
      },
      {
        question: "Can we take family photos on the beach in Evanston in summer?",
        answer:
          "Not between Memorial Day and Labor Day. The City of Evanston does not allow productions of any kind on the beach or along the lakefront in that window, so summer sessions go to Ladd Arboretum, the Merrick Rose Garden or your home, and beach sessions happen in spring and fall.",
      },
      {
        question: "What is the best time of day for family photos in Evanston?",
        answer:
          "For parks and gardens, the last hour or so before sunset, when the light is soft and warm. On the lakefront, sunrise is worth considering too, because the sun comes up over Lake Michigan and the beach is quiet.",
      },
      faqNewbornTiming,
    ],
    proof: [
      {
        ...proofWilmetteKeay,
        blurb: "Shot in neighboring Wilmette, my closest family gallery to Evanston: wooded paths, soft light, and kids who set the pace.",
      },
      proofSweetBabyGirl,
      proofWestRogersPark,
    ],
    nearby: ["skokie", "wilmette", "lincolnwood", "west-rogers-park"],
    driveNote: "About ten minutes from Skokie.",
  },

  lincolnwood: {
    slug: "lincolnwood",
    updated: "2026-10-28",
    name: "Lincolnwood",
    title: "Lincolnwood Family and Newborn Photographer",
    description:
      "Lincolnwood family, newborn and milestone photographer. In-home and park sessions in natural light, next door to Skokie. Sessions from $300.",
    h1: "Lincolnwood Family Photographer",
    heroLabel: legacyLocationData.lincolnwood.heroLabel,
    intro: [
      "Tovy Photography is a family, newborn and milestone photographer serving Lincolnwood, IL, working in natural light at your home or at Lincolnwood's parks.",
      "Lincolnwood borders Skokie, so I am usually less than ten minutes from your door.",
    ],
    content: legacyLocationData.lincolnwood.content,
    landmarks: legacyLocationData.lincolnwood.landmarks,
    why: [
      {
        title: "Lincolnwood parks are small, so timing matters more.",
        body: "Proesel Park and Centennial Park are neighborhood parks rather than big preserves. They are beautiful at golden hour and busy during ball games and pool season. I pick quiet corners and quiet hours.",
      },
      {
        title: "Many families here want photos at home.",
        body: "Lincolnwood's ranches and split-levels often have big living-room windows, which is exactly what in-home newborn and family sessions need. I bring nothing but the camera and work with the light your house already has.",
      },
      {
        title: "The Valley Line Trail is an underused backdrop.",
        body: "The trail that runs through Lincolnwood has long tree-lined stretches that photograph like a forest preserve without the drive. It is a good choice for families who want a walk-and-talk style session.",
      },
    ],
    faqs: [
      faqCost("Lincolnwood"),
      faqInHome("Lincolnwood"),
      {
        question: "Where are the best places for family photos in Lincolnwood?",
        answer:
          "Proesel Park for open lawns and mature trees, Centennial Park for paths and a pond, the Valley Line Trail for a wooded feel, and your own home or backyard for newborn and everyday family photos.",
      },
      faqBestTime("Lincolnwood"),
      faqNewbornTiming,
      faqBookAhead,
      faqKids,
    ],
    proof: [proofSkokieNewborn, proofWestRogersPark, proofSkokieLibrary],
    nearby: ["skokie", "west-rogers-park", "evanston", "morton-grove"],
    driveNote: "Next door to Skokie.",
  },

  wilmette: {
    slug: "wilmette",
    updated: "2026-10-28",
    name: "Wilmette",
    title: "Wilmette Family and Newborn Photographer",
    description:
      "Wilmette family, newborn and maternity photographer. Gillson Beach, Keay Nature Center and in-home sessions in natural light. Sessions from $300.",
    h1: "Wilmette Family Photographer",
    heroLabel: legacyLocationData.wilmette.heroLabel,
    intro: [
      "Tovy Photography photographs families, newborns and expecting parents in Wilmette, IL, at Gillson Beach, the Keay Nature Center, and in Wilmette homes.",
      "I am based in Skokie, about fifteen minutes from Wilmette.",
    ],
    content: legacyLocationData.wilmette.content,
    landmarks: legacyLocationData.wilmette.landmarks,
    why: [
      {
        title: "Gillson Beach is the North Shore's most photographed park, and it shows.",
        body: "Summer weekends bring beachgoers, sailing lessons and other photographers. I book Gillson for sunrise or for weekday evenings, and I know the dune grass and the harbor wall spots that stay quiet.",
      },
      {
        title: "Some Wilmette parks require a photography permit.",
        body: "The Wilmette Park District has rules for professional photography at its lakefront parks. I confirm what is required before we book so there are no surprises on the day.",
      },
      {
        title: "Keay Nature Center gives you woods without the crowds.",
        body: "I have photographed families on its wooded paths, and the dappled light there is gentle even in the middle of the afternoon. It is my first suggestion for families with toddlers who need room to wander.",
      },
      {
        title: "Lakefront wind and cold come early in the fall.",
        body: "October at the beach can be beautiful or brutal. For fall sessions I usually suggest Mallinckrodt Park or the Green Bay Trail, where the color is just as good and the wind is not.",
      },
    ],
    faqs: [
      faqCost("Wilmette"),
      faqInHome("Wilmette"),
      {
        question: "Where are the best places for family photos in Wilmette?",
        answer:
          "Gillson Beach for the lake and dunes, Keay Nature Center for woods, Mallinckrodt Park and the Green Bay Trail for fall color, and the gardens around the Baha'i House of Worship for a formal garden feel.",
      },
      faqBestTime("Wilmette"),
      faqNewbornTiming,
      faqBookAhead,
      faqKids,
    ],
    proof: [proofWilmetteKeay, proofSkokieNewborn, proofSkokieLibrary],
    nearby: ["evanston", "winnetka", "glenview", "skokie"],
    driveNote: "About fifteen minutes from Skokie.",
  },

  "morton-grove": {
    slug: "morton-grove",
    updated: "2026-10-28",
    name: "Morton Grove",
    title: "Morton Grove Family and Newborn Photographer",
    description:
      "Morton Grove family, newborn and milestone photographer. Forest preserve, park and in-home sessions in natural light, minutes from Skokie. From $300.",
    h1: "Morton Grove Family Photographer",
    heroLabel: "Morton Grove Hero Photo",
    intro: [
      "Tovy Photography is a family, newborn and milestone photographer serving Morton Grove, IL, in natural light at your home, at village parks, or in the forest preserves along the North Branch.",
      "Morton Grove sits right next to Skokie, so I am about ten minutes away.",
    ],
    content: [
      "Morton Grove is one of the easiest places on the North Shore to photograph a family, because the forest preserves run right through the village. St. Paul Woods, Linne Woods and Miami Woods give you tall trees, a river, open meadows and quiet trails within a few minutes of each other, and none of them feel like a backdrop. They feel like a Sunday walk.",
      "For families who would rather stay close to home, Harrer Park and Prairie View Park have the open lawns and mature trees that make golden hour glow, and the residential streets north of Dempster are lined with the kind of big old trees that turn gold in October.",
      "In-home sessions are just as popular here. Many Morton Grove homes have bright front rooms and back patios, which is all I need for a newborn session or a relaxed family morning at home. You stay comfortable, the baby stays on schedule, and the photos look like your actual life.",
    ],
    landmarks: ["St. Paul Woods", "Linne Woods", "Harrer Park", "Prairie View Park", "Miami Woods"],
    why: [
      {
        title: "Forest preserve sessions may need a permit.",
        body: "The Forest Preserves of Cook County have their own rules for professional photography. I check what applies to the specific grove before we book, so the session day is simple.",
      },
      {
        title: "Woods are darker than they look.",
        body: "Under a full summer canopy the light drops fast after 7 pm. For forest preserve sessions I start a little earlier than a beach session would, and I pick the meadow edges where light still reaches.",
      },
      {
        title: "Mosquitoes are real near the river in July and August.",
        body: "For late summer I suggest Harrer Park or an in-home session, or an early morning in the woods before the bugs wake up. I will tell you honestly which weeks to avoid.",
      },
    ],
    faqs: [
      faqCost("Morton Grove"),
      faqInHome("Morton Grove"),
      {
        question: "Where are the best places for family photos in Morton Grove?",
        answer:
          "St. Paul Woods and Linne Woods for trees and trails, Harrer Park and Prairie View Park for open lawns at golden hour, and your own home or backyard for newborn and everyday family sessions.",
      },
      faqBestTime("Morton Grove"),
      faqNewbornTiming,
      faqBookAhead,
      faqKids,
    ],
    proof: [proofSkokieLibrary, proofSkokieNewborn, proofWilmetteKeay],
    nearby: ["skokie", "niles", "glenview", "lincolnwood"],
    driveNote: "About ten minutes from Skokie.",
  },

  glenview: {
    slug: "glenview",
    updated: "2026-10-28",
    name: "Glenview",
    title: "Glenview Family and Newborn Photographer",
    description:
      "Glenview family, newborn and maternity photographer. The Grove, Gallery Park and in-home sessions in natural light, a short drive from Skokie. From $300.",
    h1: "Glenview Family Photographer",
    heroLabel: "Glenview Hero Photo",
    intro: [
      "Tovy Photography photographs families, newborns and expecting parents in Glenview, IL, in natural light at your home or at Glenview's parks and prairies.",
      "I am based in Skokie, roughly fifteen minutes from most of Glenview.",
    ],
    content: [
      "Glenview has more variety in one village than almost anywhere on the North Shore. The Grove is a historic woodland with a pond and log buildings that feels like a different century. Gallery Park in The Glen has a lake, a boardwalk and long open lawns. Wagner Farm gives you fields and a working farm feel, and the Air Station Prairie is tall grass and big sky in late summer.",
      "That variety means a Glenview family session can be tailored to your family. Toddlers who need to run get the lawns at Gallery Park. Families who want a quiet, storybook feel get The Grove. Fall sessions get the maples along the older residential streets near the downtown.",
      "For newborn sessions and cozy family mornings, I come to your Glenview home. Many homes here have large windows and open floor plans, and that soft indoor light is exactly what a newborn session needs.",
    ],
    landmarks: ["The Grove", "Gallery Park", "Wagner Farm", "Air Station Prairie", "Flick Park"],
    why: [
      {
        title: "The Grove is popular with photographers, so it needs a plan.",
        body: "Fall weekends there are busy. I aim for weekday evenings or early mornings, and I know the spots along the pond and the back trails that stay quiet.",
      },
      {
        title: "Gallery Park is wide open and bright.",
        body: "Great at golden hour, harsh at midday. For families who can only do a midday slot, I use the tree line and the boardwalk shade rather than the open lawn.",
      },
      {
        title: "Some sites in Glenview have their own photography rules.",
        body: "Wagner Farm and The Grove are run by the Glenview Park District and may require a photography permit or a fee for professional sessions. I confirm the details before we book.",
      },
    ],
    faqs: [
      faqCost("Glenview"),
      faqInHome("Glenview"),
      {
        question: "Where are the best places for family photos in Glenview?",
        answer:
          "The Grove for woods and a pond, Gallery Park for lawns, a lake and a boardwalk, Wagner Farm for fields and barns, the Air Station Prairie for tall grass in late summer, and your own home for newborn sessions.",
      },
      faqBestTime("Glenview"),
      faqNewbornTiming,
      faqBookAhead,
      faqKids,
    ],
    proof: [proofWilmetteKeay, proofSkokieNewborn, proofSkokieLibrary],
    nearby: ["northbrook", "wilmette", "morton-grove", "skokie"],
    driveNote: "About fifteen minutes from Skokie.",
  },

  niles: {
    slug: "niles",
    updated: "2026-10-28",
    name: "Niles",
    title: "Niles Family and Newborn Photographer",
    description:
      "Niles, IL family, newborn and milestone photographer. Park, forest preserve and in-home sessions in natural light, minutes from Skokie. From $300.",
    h1: "Niles Family Photographer",
    heroLabel: "Niles Hero Photo",
    intro: [
      "Tovy Photography is a family, newborn and milestone photographer serving Niles, IL, working in natural light at your home, at Niles parks, or in the forest preserves along the North Branch.",
      "Niles is about ten minutes from my home base in Skokie.",
    ],
    content: [
      "Niles is easy to overlook for family photos, and that is part of what makes it work. The forest preserves that run along the river on the village's edge, Bunker Hill and the groves near Caldwell Avenue, are quieter than the better-known North Shore spots and just as green. Jozwiak Park and Oakton Manor Park give you open lawns and playgrounds for families who want a park session close to home.",
      "In-home sessions are a favorite for Niles families welcoming a baby. I only need a window with good light and a little floor space. Everything else, from feeding breaks to a big sibling who needs a snack, is expected and built into how I work.",
      "If you want something a little playful, the Leaning Tower of Niles and the plaza around it make for a fun set of photos, especially for kids who have grown up driving past it.",
    ],
    landmarks: ["Bunker Hill Forest Preserve", "Jozwiak Park", "Oakton Manor Park", "Leaning Tower of Niles", "Tam O'Shanter area"],
    why: [
      {
        title: "Forest preserve sessions may need a permit.",
        body: "The Forest Preserves of Cook County have rules for professional photography. I confirm what applies before we book a session at Bunker Hill or the groves along Caldwell.",
      },
      {
        title: "Neighborhood parks are busiest after school and on weekend mornings.",
        body: "I schedule around sports practices and playground rush hour so we get the lawns and the light to ourselves.",
      },
      {
        title: "Small living rooms photograph beautifully.",
        body: "Many Niles homes are compact, and families sometimes worry there is not enough room. There is. A small condo works as well as a big house when we stay close to one bright window.",
      },
    ],
    faqs: [
      faqCost("Niles"),
      faqInHome("Niles"),
      {
        question: "Where are the best places for family photos in Niles?",
        answer:
          "Bunker Hill Forest Preserve and the groves along the river for trees and trails, Jozwiak Park and Oakton Manor Park for open lawns, and your own home or backyard for newborn and everyday family sessions.",
      },
      faqBestTime("Niles"),
      faqNewbornTiming,
      faqBookAhead,
      faqKids,
    ],
    proof: [proofSkokieNewborn, proofSkokieLibrary, proofWestRogersPark],
    nearby: ["skokie", "morton-grove", "park-ridge", "lincolnwood"],
    driveNote: "About ten minutes from Skokie.",
  },

  northbrook: {
    slug: "northbrook",
    updated: "2026-12-21",
    name: "Northbrook",
    title: "Northbrook Family, Newborn and Maternity Photographer",
    description:
      "Newborn, family and maternity photographer for Northbrook, IL on Chicago's North Shore. In-home newborn sessions and park sessions. From $300.",
    h1: "Northbrook Family Photographer",
    heroLabel: "Northbrook Hero Photo",
    intro: [
      "Tovy Photography is a newborn, family and maternity photographer serving Northbrook, IL and Chicago's North Shore, with newborn sessions in your own Northbrook home and family and maternity sessions in natural light at Northbrook's parks, prairies and gardens.",
      `I am based in Skokie, about thirty minutes from Northbrook. Packages start at $${site.pricing.mini}, and my [sessions and pricing page](/sessions) has the full list. A $50 travel fee may apply. If you're curious, just ask!`,
    ],
    content: [
      "Northbrook gives families a lot of choices. Wood Oaks Green Park and Meadowhill Park have the open lawns and mature trees that make golden hour easy. Techny Prairie Park and Fields has tall grass and long sightlines in late summer, and the Village Green in the downtown has a classic small-town feel with a gazebo and old trees.",
      "Which one fits depends on your kids. Toddlers do well at the Village Green, at Shermer Road and Meadow Road, where the playground and shaded paths give them somewhere to go between photos. Kids who need to run get the hill and the open grass at Wood Oaks Green Park, which also has a small lake, Lake Shermerville. For a wilder look, Somme Prairie Grove off Dundee Road is a forest preserve savanna with narrow dirt footpaths, a better fit for school-age kids than for a stroller. My [family photography page](/sessions/family-photography) explains how a family session runs from start to finish.",
      "The Chicago Botanic Garden is just up the road in Glencoe, and many Northbrook families ask about it. It is a beautiful place for maternity and family photos, and it requires a portrait photography permit for professional sessions. If that is the location you want, we build the permit into the plan.",
    ],
    sections: [
      {
        heading: "Newborn photos in Northbrook",
        paragraphs: [
          "For newborn sessions and quiet family mornings, I come to your Northbrook home. Bright family rooms and nurseries are all the studio a newborn session needs.",
          "As a newborn photographer for Northbrook families, I work the way I do at home in Skokie. I find the brightest window, turn off the overhead lights and let the baby set the pace, with breaks for feeding and settling whenever they are needed. I have not photographed a newborn session in Northbrook yet, so the newborn galleries further down this page were photographed in a Skokie home and in downtown Chicago. My [newborn photography page](/sessions/newborn-photography) covers timing and what to expect.",
        ],
      },
      {
        heading: "Maternity photos in Northbrook",
        paragraphs: [
          "For maternity photos in Northbrook, we can meet at Techny Prairie Park and Fields in late summer or early fall, when the grass is tall and the evening light sits low. In spring, the Village Green is the gentler choice, with shaded paths, old trees and the gazebo. If you have your heart set on flowers, the Chicago Botanic Garden in Glencoe is the garden option, and we plan its permit ahead of time.",
          "If you would rather stay in, we can do the whole session at your Northbrook home, in the nursery you are getting ready or beside a bright window, and your partner and older kids are welcome in the photos. My [maternity photography page](/sessions/maternity-photography) explains how those sessions run.",
        ],
      },
    ],
    landmarks: [
      "Wood Oaks Green Park",
      "Meadowhill Park",
      "Techny Prairie Park and Fields",
      "Village Green",
      "Somme Prairie Grove (forest preserve off Dundee Road)",
      "Chicago Botanic Garden (nearby, permit required)",
    ],
    why: [
      {
        title: "The Botanic Garden requires a permit for portrait sessions.",
        body: "It is worth it for the right family, but it adds cost and scheduling steps. I will tell you plainly whether a Northbrook park would give you a similar look without the paperwork.",
      },
      {
        title: "Prairie sessions are a late summer and early fall thing.",
        body: "Techny Prairie looks its best from August into October when the grasses are tall and gold. In spring it is mostly green stubble, so I steer spring sessions toward the parks with trees.",
      },
      {
        title: "Big lawns need a plan for shade.",
        body: "Wood Oaks and Meadowhill are wide open. At golden hour that is perfect. Earlier in the day I keep the family near the tree lines so nobody is squinting.",
      },
      {
        title: "Northbrook parks have a rule for commercial photography.",
        body: "The Northbrook Park District's conduct ordinance has a section on commercial photography, and Somme Prairie Grove belongs to the Forest Preserves of Cook County, which has its own rules. I check what applies to the place and the session we are planning before we book.",
      },
    ],
    faqs: [
      faqCost("Northbrook"),
      {
        question: "Do you photograph newborns at home in Northbrook?",
        answer:
          "Yes. Newborn sessions for Northbrook families happen in your own home, beside the brightest window, and the baby sets the pace. I come to Northbrook homes for family sessions too, and nothing needs to be tidied or styled first.",
      },
      {
        question: "Where can we take maternity photos in Northbrook?",
        answer:
          "Techny Prairie Park and Fields is my first suggestion for late summer and early fall, when the grass is tall. The Village Green downtown suits spring, the Chicago Botanic Garden nearby works with a permit, and your Northbrook home or nursery is a good choice in any season.",
      },
      {
        question: "Where are the best places for family photos in Northbrook?",
        answer:
          "Wood Oaks Green Park and Meadowhill Park for lawns and trees, Techny Prairie for tall grass in late summer, the Village Green downtown for a classic feel, and the Chicago Botanic Garden nearby if you want gardens and are happy to arrange a permit.",
      },
      {
        question: "Can we take family photos at the Chicago Botanic Garden?",
        answer:
          "Yes, with a portrait photography permit from the Garden for professional sessions. I will walk you through what it costs and how to reserve it, and I will suggest a Northbrook park alternative if you would rather skip the permit.",
      },
      {
        question: "Do I need a permit for family photos in a Northbrook park?",
        answer:
          "It depends on the park and the session. The Northbrook Park District's conduct ordinance has a section on commercial photography, so I check what applies before we book. Photos in your own home or backyard do not need a permit.",
      },
      faqBestTime("Northbrook"),
      faqNewbornTiming,
    ],
    proof: [
      {
        ...proofWilmetteKeay,
        blurb: "Photographed in Wilmette, my closest family gallery to Northbrook: wooded trails, golden light and a family that came to have fun.",
      },
      {
        ...proofSkokieNewborn,
        blurb: "Photographed in a Skokie home: baby Billie with her parents and big sisters, in the light from their own windows.",
      },
      {
        ...proofDowntownNewborn,
        blurb: "Photographed at home in downtown Chicago: baby Henry at one month old, sibling included.",
      },
    ],
    nearby: ["glenview", "winnetka", "highland-park", "wilmette"],
    driveNote: "About thirty minutes from Skokie.",
  },

  "park-ridge": {
    slug: "park-ridge",
    updated: "2026-10-28",
    name: "Park Ridge",
    title: "Park Ridge Family and Newborn Photographer",
    description:
      "Park Ridge family, newborn and milestone photographer. Park, uptown and in-home sessions in natural light, a short drive from Skokie. Sessions from $300.",
    h1: "Park Ridge Family Photographer",
    heroLabel: "Park Ridge Hero Photo",
    intro: [
      "Tovy Photography is a family, newborn and milestone photographer serving Park Ridge, IL, in natural light at your home, at Park Ridge parks, or in Uptown.",
      "Park Ridge is about fifteen minutes from my home base in Skokie.",
    ],
    content: [
      "Park Ridge has a small-town feel that photographs beautifully. Hinkley Park and Northwest Park have big lawns and mature trees, Hodges Park sits right next to the historic Uptown blocks, and the streets around the Pickwick Theatre give you brick, awnings and a classic downtown backdrop for families who want something a little different from a park.",
      "Fall is the season Park Ridge families book most. The older neighborhoods have the kind of tall oaks and maples that turn all at once, and the light on those streets in the last hour of the day is warm and even.",
      "For newborn sessions and cozy family mornings, I come to you. Park Ridge homes tend to have bright front rooms and sunrooms, which is all I need. You stay in your pajamas if you want to. The baby stays on schedule.",
    ],
    landmarks: ["Hinkley Park", "Northwest Park", "Hodges Park", "Uptown Park Ridge", "Maine Park"],
    why: [
      {
        title: "Uptown sessions work best early on weekend mornings.",
        body: "The blocks around the Pickwick Theatre are quiet before the shops open, and the low morning light along Prospect Avenue is soft. By late morning the sidewalks are busy.",
      },
      {
        title: "Fall dates fill in August.",
        body: "Park Ridge families book fall sessions early, and the peak color window is only a couple of weeks. If October matters to you, reach out in August.",
      },
      {
        title: "Big lawns mean planning for shade.",
        body: "Hinkley and Northwest Park are wide open. That is perfect at golden hour. Earlier in the day I keep the family along the tree lines so the light stays gentle.",
      },
    ],
    faqs: [
      faqCost("Park Ridge"),
      faqInHome("Park Ridge"),
      {
        question: "Where are the best places for family photos in Park Ridge?",
        answer:
          "Hinkley Park and Northwest Park for lawns and mature trees, Hodges Park and the Uptown blocks near the Pickwick Theatre for a downtown feel, and your own home or backyard for newborn and everyday family sessions.",
      },
      faqBestTime("Park Ridge"),
      faqNewbornTiming,
      faqBookAhead,
      faqKids,
    ],
    proof: [proofSkokieLibrary, proofSkokieNewborn, proofWestRogersPark],
    nearby: ["niles", "morton-grove", "skokie", "glenview"],
    driveNote: "About fifteen minutes from Skokie.",
  },

  winnetka: {
    slug: "winnetka",
    updated: "2026-12-24",
    name: "Winnetka",
    title: "Winnetka Family, Newborn and Maternity Photographer",
    description: `Newborn, family and maternity photographer for Winnetka, IL on Chicago's North Shore. In-home newborn sessions, lakefront and Lagoons photos. From $${site.pricing.mini}.`,
    h1: "Winnetka Family Photographer",
    heroLabel: "Winnetka Hero Photo",
    intro: [
      "Tovy Photography is a newborn photographer for Winnetka, IL and Chicago's North Shore, with newborn sessions in your own Winnetka home and family and maternity sessions in natural light at the lakefront, at the Skokie Lagoons, or at home.",
      `I am based in Skokie, about twenty minutes from Winnetka. Packages start at $${site.pricing.mini}, and my [sessions and pricing page](/sessions) has the full list.`,
    ],
    content: [
      "Winnetka has two very different looks, and both are wonderful. The lakefront at Tower Road Beach and Elder Lane Beach gives you bluffs, water and big sky. The Skokie Lagoons and Crow Island Woods on the west side of the village give you still water, tall trees and quiet trails.",
      "In between, the residential streets around Hubbard Woods and the Village Green are lined with the kind of old trees and brick that photograph beautifully in fall, and Lloyd Park has open lawn by the lake for families with kids who need to run.",
      "For a family session on the lakefront, I usually start in the park at the top of the bluff, where the lawn catches the evening light, and save the sand for the last few minutes. My guide to [outdoor family photo locations on the North Shore](/blog/outdoor-family-photo-locations-north-shore-chicago) covers the summer parking rules at the Winnetka beaches, and my [family photography page](/sessions/family-photography) explains how a session runs from start to finish.",
    ],
    sections: [
      {
        heading: "Newborn photos in Winnetka",
        paragraphs: [
          "For newborn sessions, I come to your Winnetka home. Big windows and bright nurseries make in-home sessions here easy, and staying home means the baby stays comfortable and the older kids stay themselves.",
          "A newborn session in Winnetka starts wherever the daylight is softest, often the nursery or a family room, and follows the baby from there. I bring only my camera, keep the overhead lights off and wait out every feed and diaper change, so big siblings can wander in and out of the photos without being posed. I have not photographed a newborn in Winnetka yet, so the newborn galleries further down this page come from other families' homes, one of them in Skokie. My [newborn photography page](/sessions/newborn-photography) covers timing and what to expect.",
        ],
      },
      {
        heading: "Maternity photos in Winnetka",
        paragraphs: [
          "For maternity photos in Winnetka, we can meet at Lloyd Park, where the open lawn by the lake gives a long dress room to move in the evening breeze. The Skokie Lagoons are the quieter choice, with still water and tall trees on the west side of the village. Tower Road Beach is reached by a long stairway, so late in pregnancy I suggest staying in the park above the bluff rather than walking down to the sand.",
          "In the colder months, a maternity session at home is the easy choice. We can photograph you in the nursery you are getting ready or beside your brightest window, with your partner and kids if you want them there. My [maternity photography page](/sessions/maternity-photography) explains how those sessions run.",
        ],
      },
    ],
    landmarks: [
      "Tower Road Beach (a long stairway down the bluff)",
      "Elder Lane Beach (listed as closed for the 2026 season)",
      "Skokie Lagoons (Forest Preserves of Cook County rules apply)",
      "Crow Island Woods",
      "Lloyd Park",
      "Village Green",
    ],
    why: [
      {
        title: "Winnetka beaches have their own access rules.",
        body: "The Winnetka Park District manages lakefront access, and rules differ by season. I check what applies to the beach and date we choose so there are no surprises.",
      },
      {
        title: "The bluffs mean stairs.",
        body: "Tower Road Beach is reached by a long stairway. Beautiful for a family with school-age kids, harder with a newborn or grandparents. For those sessions I suggest Lloyd Park or the Lagoons.",
      },
      {
        title: "The Lagoons are a forest preserve.",
        body: "The Skokie Lagoons are part of the Forest Preserves of Cook County, which has rules for professional photography. I confirm what is needed before we book.",
      },
      {
        title: "Elder Lane Beach has been closed for repairs.",
        body: "The Winnetka Park District listed Elder Lane Beach as closed for the 2026 season. I check its status before we plan a session there, and Lloyd Park or Tower Road give us the lake in the meantime.",
      },
    ],
    faqs: [
      faqCost("Winnetka"),
      {
        question: "Do you photograph newborns at home in Winnetka?",
        answer:
          "Yes. Newborn sessions for Winnetka families happen in your own home, in the room with the softest window light, and the baby sets the pace. I bring only my camera, and your home does not need to be tidy or styled.",
      },
      {
        question: "Where can we take maternity photos in Winnetka?",
        answer:
          "Lloyd Park is my first suggestion, for open lawn by the lake and evening light. The Skokie Lagoons are quieter, with still water and tall trees, and your Winnetka home or nursery works in any season.",
      },
      {
        question: "Where are the best places for family photos in Winnetka?",
        answer:
          "Tower Road Beach and Elder Lane Beach for the lake and bluffs, the Skokie Lagoons and Crow Island Woods for water and trees, Lloyd Park for lawn by the lake, and the streets around Hubbard Woods for fall color.",
      },
      {
        question: "Do I need a permit for photos at the Skokie Lagoons or a Winnetka beach?",
        answer:
          "It depends on the place. The Skokie Lagoons belong to the Forest Preserves of Cook County, which has rules for professional photography, and the Winnetka Park District sets the rules for its beaches and lakefront parks. I check what applies to the place and date we choose before we book, and a session in your own home needs no permit.",
      },
      faqBestTime("Winnetka"),
      faqNewbornTiming,
    ],
    proof: [
      {
        ...proofWilmetteKeay,
        blurb: "Photographed at Keay Nature Center in Wilmette, my closest family gallery to Winnetka: tall prairie grass, a pond and a wooden bridge, with the kids leading the way.",
      },
      {
        ...proofHoffmanNewborn,
        blurb: "Baby Ava at two weeks old, at home by the window with her parents and her big brother and sister.",
      },
      proofSweetBabyGirl,
    ],
    nearby: ["wilmette", "northbrook", "highland-park", "glenview"],
    driveNote: "About twenty minutes from Skokie.",
  },

  "highland-park": {
    slug: "highland-park",
    updated: "2026-11-02",
    name: "Highland Park",
    title: "Highland Park Family, Newborn and Maternity Photographer",
    description:
      "Family photographer in Highland Park, IL for family, newborn and maternity sessions at Rosewood Beach, the ravines or at home. Sessions from $300.",
    h1: "Highland Park Family Photographer",
    heroLabel: "Highland Park Hero Photo",
    intro: [
      "Tovy Photography photographs families, newborns and expecting parents in Highland Park, IL, in natural light at the lakefront, in the ravines and woods, or at home.",
      "I am based in Skokie, about twenty-five minutes from Highland Park.",
    ],
    content: [
      "Highland Park is the North Shore at its most dramatic. Rosewood Beach has a long boardwalk, dunes and a wide stretch of sand. The ravines and woods at Heller Nature Center and Millard Park feel like a forest, and Sunset Woods Park sits right in the middle of town with lawns and old trees for a classic golden hour session.",
      "The Ravinia district and the blocks around Port Clinton Square give you brick, storefronts and a small-town downtown for families who want something other than a park.",
      "Just north of town, Fort Sheridan has wooded paths, open grass and a quiet stretch of beach without a polished garden look. It is a good fit for families who want the session to feel like an evening walk.",
      "For newborn sessions and quiet family mornings, I come to your Highland Park home. Bright family rooms and nurseries are all the space a newborn session needs, and staying home keeps the baby on schedule.",
      "An in-home newborn session in Highland Park works the way my Skokie newborn sessions do. I find the brightest window, turn off the overhead lights, and let the baby set the pace. Feeding breaks, a big sibling who wants to help and a nap in the middle are all part of it. Nothing gets set up, so the drive is the only real difference.",
      "For maternity photos in Highland Park, Rosewood Beach is where I would start. The boardwalk along the bluff and the beach grass give you open, soft light and a long view of the lake, and a flowing dress moves beautifully there at golden hour. If the wind is up, Sunset Woods Park has old trees and a gazebo that feel calmer, and a maternity session at home, in the nursery you are getting ready, is always an option too.",
    ],
    landmarks: ["Rosewood Beach", "Heller Nature Center", "Sunset Woods Park", "Millard Park", "Ravinia district", "Fort Sheridan (just north of town)"],
    why: [
      {
        title: "Rosewood Beach has a season and a permit process.",
        body: "The Park District of Highland Park manages the beach and has rules for professional photography. I confirm what is required for the date we choose.",
      },
      {
        title: "Ravine trails are steep in places.",
        body: "Heller and Millard are beautiful, but the paths down to the water are not stroller friendly. For families with a newborn or a grandparent along, Sunset Woods is the easier choice.",
      },
      {
        title: "Golden hour has to end by sunset in the parks.",
        body: "The Park District's photography permit covers its parks, including Rosewood Beach and Sunset Woods Park, and park use before sunrise or after sunset needs special permission. I plan evening sessions so we finish as the sun goes down. Fort Sheridan is a Lake County forest preserve, and I check its rules separately.",
      },
    ],
    faqs: [
      {
        question: "How much does a family photographer in Highland Park cost?",
        answer:
          "My sessions start at $300 for a 30-minute mini session and go up to $550 for a 90-minute full session. Every package includes edited images in a private online gallery with full print rights. A $50 travel fee may apply. If you're curious, just ask!",
      },
      {
        question: "Where are the best places for family photos in Highland Park?",
        answer:
          "Rosewood Beach for the lake, boardwalk and dunes, Heller Nature Center and Millard Park for ravines and woods, Sunset Woods Park for a classic lawn and trees session, and the Ravinia district for a downtown feel.",
      },
      {
        question: "Do you photograph newborns at home in Highland Park?",
        answer:
          "Yes. Newborn sessions in Highland Park happen in your own home, by the brightest window, with the baby setting the pace. Your home does not need to be tidy or styled, and feeding breaks are built in.",
      },
      {
        question: "Where can we take maternity photos in Highland Park?",
        answer:
          "Rosewood Beach is my first suggestion, for the boardwalk, beach grass and open view of the lake. Sunset Woods Park is a calmer choice with old trees when the lakefront is windy, and your home or nursery works beautifully too.",
      },
      {
        question: "Do I need a permit for photos at Rosewood Beach in Highland Park?",
        answer:
          "Yes. The Park District of Highland Park has a photography permit for its parks, including Rosewood Beach and Sunset Woods Park. I confirm what is required for our date before we book, and I plan the session to finish by sunset.",
      },
      faqBestTime("Highland Park"),
      faqNewbornTiming,
      faqKids,
    ],
    proof: [
      {
        ...proofWilmetteKeay,
        blurb: "My closest gallery to Highland Park so far: wooded paths, soft light, and a family that let the kids lead the way.",
      },
      proofSweetBabyGirl,
      proofSkokieNewborn,
    ],
    nearby: ["winnetka", "northbrook", "wilmette", "glenview"],
    driveNote: "About twenty-five minutes from Skokie.",
  },

  "west-rogers-park": {
    slug: "west-rogers-park",
    updated: "2026-10-28",
    name: "West Rogers Park",
    title: "West Rogers Park Family Photographer",
    description:
      "West Rogers Park and West Ridge family, newborn and milestone photographer. In-home and park sessions in natural light, minutes from Skokie. From $300.",
    h1: "West Rogers Park Family Photographer",
    heroLabel: "West Rogers Park Hero Photo",
    intro: [
      "Tovy Photography is a family, newborn and milestone photographer serving West Rogers Park and West Ridge on Chicago's far north side, in natural light at your home or at neighborhood parks.",
      "West Rogers Park borders Skokie and Lincolnwood, so I am usually less than ten minutes away.",
    ],
    content: [
      "West Rogers Park is right next door to Skokie, and in-home sessions are the heart of it. Two-flats, courtyard buildings, bungalows and condos all photograph beautifully when you work with the window light. Staying home means the baby naps on schedule, the toddler has their toys, and the photos look like your real life.",
      "For outdoor sessions, Indian Boundary Park has a lagoon, old trees and a castle-style fieldhouse that kids love. Warren Park has open lawns and a hill that is perfect for a running-and-tumbling family session. Lerner Park and the quieter residential blocks west of California give you tree-lined streets for fall color.",
      "Milestone sessions are popular here too. I photographed a nine-month session in a West Rogers Park home that is one of my favorites, and I photograph first birthdays, upsherins and family gatherings too.",
    ],
    landmarks: ["Indian Boundary Park", "Warren Park", "Lerner Park", "Devon Avenue", "Loyola Beach (nearby)"],
    why: [
      {
        title: "Chicago Park District parks have their own rules.",
        body: "Chicago parks can require a permit for professional photography depending on the park and the setup. I keep sessions simple, one camera and no equipment, and I confirm what applies to the park we choose.",
      },
      {
        title: "Courtyard and garden apartments have one great window.",
        body: "That is enough. I find the brightest spot in your home, turn off the overhead lights, and build the session around it. Small spaces make for close, cozy photos.",
      },
      {
        title: "Indian Boundary Park is busiest on weekend afternoons.",
        body: "The playground and the lagoon draw families all day. Weekday evenings and early weekend mornings give us the trees and the light without the crowd.",
      },
    ],
    faqs: [
      faqCost("West Rogers Park"),
      faqInHome("West Rogers Park"),
      {
        question: "Where are the best places for family photos in West Rogers Park?",
        answer:
          "Indian Boundary Park for the lagoon, old trees and the fieldhouse, Warren Park for open lawns and a hill, Lerner Park and the quieter residential streets for fall color, and your own home for newborn and everyday family sessions.",
      },
      faqBestTime("West Rogers Park"),
      faqNewbornTiming,
      faqBookAhead,
      faqKids,
    ],
    proof: [proofWestRogersPark, proofSkokieNewborn, proofDowntownNewborn],
    nearby: ["skokie", "lincolnwood", "evanston", "chicago"],
    driveNote: "Borders Skokie and Lincolnwood.",
  },

  chicago: {
    slug: "chicago",
    updated: "2026-11-19",
    name: "Chicago",
    title: "Chicago Family Photographer, Newborn and Maternity",
    description:
      "Chicago family photographer for family, newborn and maternity sessions on the North Side, at home or in a city park, next door to Skokie. From $300.",
    h1: "Chicago Family Photographer, Newborns and Maternity",
    heroLabel: "Chicago Hero Photo",
    intro: [
      "Tovy Photography is a family photographer in Chicago for families, newborns and expecting parents on the city's North Side, with in-home newborn and family sessions and outdoor sessions in natural light at neighborhood parks and along the lakefront.",
      `I am based in Skokie, right on the city's northern edge, and packages start at $${site.pricing.mini} for a 30-minute session with 10+ edited images in a private online gallery with full print rights.`,
    ],
    content: [
      "Most of the Chicago families I photograph live on the North Side, in the neighborhoods closest to my home in Skokie: West Ridge and West Rogers Park, Rogers Park, Edgewater, North Park, Albany Park, Lincoln Square and the blocks around them. Two-flats, courtyard buildings, condos and bungalows all work for an in-home family session. I find the brightest window, turn off the overhead lights, and let the morning go the way it usually does.",
      "I photographed a nine-month family session in a West Rogers Park home that shows what this looks like in the city: a couch, a play mat, a laughing baby lifted up over their parents' heads, and soft light from one big window. Nothing was staged, and the photos look like that family's real life.",
      "For outdoor family photos in Chicago, we can meet at Loyola Park in Rogers Park, where a walking path runs along Loyola Beach and the lake and sky open up behind you. Legion Park follows the North Branch of the Chicago River and the North Shore Channel Trail, with trees, a riverside path and a prairie natural area that feels far from the city. Indian Boundary Park in West Ridge has a lagoon and old trees, and the West Rogers Park page has more about that corner of the city.",
      "In the colder months, the Lincoln Park Conservatory and the Garfield Park Conservatory keep the greenery going indoors. I photographed an engagement session at the Garfield Park Conservatory, and the soft light under the glass suits a small family just as well. Both conservatories require a Chicago Park District photography permit for portrait sessions, and Lincoln Park also asks for an entry reservation, so we plan that part ahead.",
    ],
    sections: [
      {
        heading: "Newborn photos in Chicago",
        paragraphs: [
          "Newborn sessions in Chicago happen in your home. A high-rise downtown, a condo in Edgewater or a two-flat in West Ridge all work, because one good window is enough. The baby eats, sleeps and wakes on their own schedule, a big sibling is welcome to help, and nothing needs to be styled or set up. My downtown Chicago newborn gallery shows how that window light can look, with the city right behind the family.",
          "The sweetest window for newborn photos is 5 to 14 days after birth, so I suggest reaching out in your third trimester to hold a tentative date. Older newborns photograph beautifully too, and the session simply follows the baby.",
        ],
      },
      {
        heading: "Maternity photos in Chicago",
        paragraphs: [
          "For maternity photos in Chicago, the lakefront is where I would start. At Loyola Beach in the last hour before sunset, a long dress, the sand and a wide open sky are all a maternity session needs. When the wind off Lake Michigan is strong, the riverside trail at Legion Park is calmer and greener, and in the colder months the conservatories give you plants and warmth instead of a coat.",
          "A maternity session at home works in every season. We can photograph you in the nursery you are getting ready, by your brightest window, with your partner and kids if you want them there, and plan your newborn session at the same time.",
        ],
      },
    ],
    landmarks: [
      "Loyola Park and Loyola Beach",
      "Legion Park and the North Shore Channel Trail",
      "Indian Boundary Park",
      "Lincoln Park Conservatory (reservation and permit required)",
      "Garfield Park Conservatory (permit required)",
    ],
    why: [
      {
        title: "Chicago Park District parks have their own photography rules.",
        body: "The Park District issues photography permits, and the conservatories require one for every portrait session. I keep sessions simple, one camera and no equipment, and I check what applies to the park we pick before we book.",
      },
      {
        title: "Lakefront wind changes the plan.",
        body: "Loyola Beach is beautiful, but a breeze off the lake turns hair, dresses and toddler moods unpredictable. I check the forecast the day before and keep Legion Park or your home as the backup.",
      },
      {
        title: "City apartments have more light than you think.",
        body: "One tall window in a condo or a courtyard building is enough for a newborn or family session. Small rooms make for close, cozy photos, and nobody needs to move furniture across the room.",
      },
      {
        title: "Warm weekends on the lakefront are busy.",
        body: "Beaches and lakefront paths fill up on sunny Saturday afternoons. Weekday evenings and early weekend mornings give us the light and the space without the crowd.",
      },
    ],
    faqs: [
      faqCost("Chicago"),
      {
        question: "Do you photograph newborns at home in Chicago?",
        answer:
          "Yes. Newborn sessions in Chicago happen in your own home, whether that is a high-rise downtown or a two-flat on the North Side, in the room with the best window light. The baby sets the pace, and your home does not need to be tidy or styled.",
      },
      {
        question: "Where can we take maternity photos in Chicago?",
        answer:
          "Loyola Beach in Rogers Park is my first suggestion, for sand, water and open sky in the last hour before sunset. Legion Park's riverside trail is calmer when the lake is windy, the Lincoln Park and Garfield Park conservatories work in the colder months with a permit, and your home or nursery is lovely in any season.",
      },
      {
        question: "Where are the best places for family photos in Chicago?",
        answer:
          "On the North Side, Loyola Park and Loyola Beach for the lakefront, Legion Park and the North Shore Channel Trail for trees and the river, and Indian Boundary Park for a lagoon and old trees. In winter the Lincoln Park and Garfield Park conservatories keep things green, and your own home is the best spot for newborns and everyday family photos.",
      },
      {
        question: "Do I need a permit for family photos in a Chicago park?",
        answer:
          "Often, yes. The Chicago Park District issues photography permits, and the Lincoln Park and Garfield Park conservatories require one for portrait sessions, with an entry reservation at Lincoln Park too. I check the rules for the park we choose before we book.",
      },
      {
        question: "Which parts of Chicago do you photograph?",
        answer:
          "Mostly the North Side, closest to my home in Skokie: West Ridge and West Rogers Park, Rogers Park, Edgewater, North Park, Albany Park and Lincoln Square, plus in-home newborn sessions downtown. If you live somewhere else in the city, just ask and I will tell you honestly whether it works.",
      },
      faqNewbornTiming,
    ],
    proof: [
      {
        ...proofWestRogersPark,
        blurb: "Shot in a home on Chicago's North Side: a nine-month milestone with cuddles, play and window light.",
      },
      proofDowntownNewborn,
      {
        ...proofGarfield,
        blurb: "An engagement session under the glass at the Garfield Park Conservatory, soft indoor light in any season.",
      },
    ],
    nearby: ["west-rogers-park", "skokie", "evanston", "lincolnwood"],
    driveNote: "Skokie borders Chicago's North Side.",
  },
};

export const locationSlugs = Object.keys(locationPages);

export function getLocation(slug: string): LocationPage | undefined {
  return locationPages[slug];
}

export const chicagoProof = { proofDowntownNewborn, proofGarfield, proofBarMitzvah };
