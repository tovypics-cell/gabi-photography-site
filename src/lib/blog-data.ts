export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // YYYY-MM-DD
  updated?: string; // YYYY-MM-DD, set when the post is rewritten; drives sitemap lastmod
  category: string;
  image: string | null; // path to featured image, null for placeholder
  imageAlt?: string; // what the featured image shows (alt text for the card and the post hero)
  imagePosition?: string; // CSS object-position for cover crop (e.g. "center bottom")
  imagePortrait?: boolean; // tall photo: the post hero shows it uncropped and narrower instead of 4:3
  showsPrices?: boolean; // quotes package prices: shows "Prices current as of" from site.pricing.updated
  content: string; // HTML content
  seoTitle?: string;
  seoDescription?: string;
  faqs?: { question: string; answer: string }[];
  // Guide layout (the fuller article format): author strip, quick answer, key takeaways, contents
  // list, a booking block with the Google rating partway down, a client review, and Gabi's bio.
  layout?: "guide";
  topic?: "engagement" | "maternity" | "newborn" | "mitzvah"; // words the booking invitations; leave out for family photos
  answer?: string; // the quick answer shown under the author strip
  takeaways?: string[]; // 3 to 5 short points
  bookingBefore?: string; // exact text of the <h2> the booking block sits above (default: the middle one)
  // A client's own words from src/lib/testimonials.ts: `name` picks the review, `excerpt` must be
  // an exact part of that review's quote.
  review?: { name: string; excerpt: string };
}

import { seoBlogPosts } from "./blog-posts-seo";

export const blogPosts: BlogPost[] = [
  ...seoBlogPosts,
  {
    slug: "garfield-park-conservatory-engagement-photos-chicago",
    title: "Garfield Park Conservatory Engagement Photos in Chicago",
    excerpt: "How an engagement session at Garfield Park Conservatory works: the park district permit and what it costs, the entry reservation, the light under a glass roof, and what we did in the session I photographed there.",
    date: "2026-04-13",
    updated: "2026-12-13",
    category: "Locations",
    image: "/photos/garfield-park-conservatory-engagement/cover-bench.jpg",
    imageAlt: "Engaged couple relaxing on a wooden bench surrounded by ferns at Garfield Park Conservatory in Chicago",
    showsPrices: true,
    seoTitle: "Garfield Park Conservatory Engagement Photos | Tovy Photography",
    seoDescription: "Garfield Park Conservatory engagement photos: why the lush indoor setting works so well, what to wear, and how a conservatory session feels.",
    layout: "guide",
    topic: "engagement",
    answer: "Garfield Park Conservatory works for engagement photos in any weather, but it takes planning. You need a Chicago Park District photo permit, which is a $45 application fee plus $45 per hour, and an entry reservation for everyone in the group. Reservations open 30 days ahead, and the conservatory closes at 5 pm on most days.",
    takeaways: [
      "Engagement photos at Garfield Park Conservatory need a Chicago Park District photo permit, and permits are not issued on site.",
      "The non-commercial photo permit is a $45 application fee plus $45 per location, per hour, so one hour comes to $90 before any additional indoor fee.",
      "Everyone in the group also needs an entry reservation, which opens 30 days ahead, and admission is free for Chicago residents and $10 for adults from outside the city.",
      "The conservatory closes at 5 pm except on Wednesdays, when it closes at 8 pm, and it is closed on Tuesdays, so plan for afternoon light and not for sunset.",
      "Wear shoes with grip and dress in layers, and skip green clothing, which blends into the plants.",
    ],
    bookingBefore: "What Makes the Photos Feel So Romantic Here",
    faqs: [
      {
        question: "Do you need a permit for engagement photos at Garfield Park Conservatory?",
        answer: "Yes. The conservatory requires a Chicago Park District photo permit for engagement photos and does not issue permits on site, so it has to be reserved before the day.",
      },
      {
        question: "How much is the photo permit for Garfield Park Conservatory?",
        answer: "The Chicago Park District lists non-commercial photography, which includes engagement photos, at a $45 application fee plus $45 per location, per hour. It also notes that additional fees may apply for indoor locations, so we confirm the total when the permit is reserved.",
      },
      {
        question: "Do we need a reservation as well as a permit?",
        answer: "Yes. Everyone in the group needs an entry reservation in addition to the permit, and both are shown at the door. Reservations open 30 days ahead, and one reservation covers up to 10 people. Admission is free for Chicago residents and $10 for adults from outside the city.",
      },
      {
        question: "What is the best time for engagement photos at Garfield Park Conservatory?",
        answer: "A weekday is quieter than a weekend, which the conservatory says is its busiest time. For light, a bright overcast day is the easiest. The building closes at 5 pm on most days and at 8 pm on Wednesdays, so I plan around midday and afternoon light, not sunset.",
      },
      {
        question: "Can we bring our dog or props to the conservatory?",
        answer: "Only service animals are allowed. Balloons, confetti and drones are not permitted, and tripods are fine as long as they do not block a path. The couple in the session I photographed there carried a bouquet.",
      },
      {
        question: "Is Garfield Park Conservatory good for engagement photos in winter?",
        answer: "Yes. It is indoors, so cold, wind and rain do not matter. Dress in layers, because the conservatory says temperatures vary from room to room. In mid-December the sun sets at about 4:20 pm, so I would book early afternoon.",
      },
      {
        question: "How much does an engagement session at the conservatory cost?",
        answer: "My sessions are $300 for a 30-minute Mini Session with 10+ edited images, $425 for a 60-minute Classic Session with 25+ images, and $550 for a 90-minute Full Session with 40+ images. The park district permit and any admission are separate.",
      },
    ],
    content: `
<p>Garfield Park Conservatory engagement photos take two pieces of paperwork and very little else: a Chicago Park District photo permit, and an entry reservation for everyone who is coming. With those in hand you get two acres of gardens under glass, in any weather, and a free parking lot. I'm Gabi, a photographer in Skokie. I photographed an engagement session at the conservatory, and my <a href="/sessions/engagement-photography">engagement sessions</a> start at $300.</p>

<p>You can <a href="/gallery/milestone/garfield-park-conservatory-engagement">view the full Garfield Park Conservatory engagement gallery here</a>. This page is the planning side of it: what the conservatory and the park district ask for, what the permit costs, how light behaves under a glass roof, and what we did in that session.</p>

<h2>Why Garfield Park Conservatory Works So Well for Engagement Photos</h2>

<p>The conservatory puts several very different rooms a few steps apart. Its <a href="https://garfieldconservatory.org/gardens/indoor-gardens/">indoor gardens</a> cover two acres in eight display houses. The Palm House is the largest, 65 feet high, with more than 70 palms. The Fern Room has rock outcroppings and an indoor lagoon. The Desert House is cacti and succulents. A couple can go from jungle to desert without putting a coat on.</p>

<p>It also takes Chicago weather out of the plan. An outdoor session in March or November needs a backup date. This one does not.</p>

<p>The practical side is easy too. The <a href="https://garfieldconservatory.org/accessibility/">visitor lot is free and about 400 feet from the lobby</a>, the Green Line stops half a block away, and there are benches all through the gardens. <a href="https://garfieldconservatory.org/visit/">Admission</a> is free for Chicago residents and $10 for adults who live outside the city.</p>

<p>What it does not give you is privacy. It is a public museum with a living collection, and the conservatory says weekends are its busiest days. We wait for other visitors to pass. We do not ask them to move. If you want a place to yourselves, this is the wrong one, and I would say so before you paid for a permit.</p>

<h2>Do You Need a Permit for Engagement Photos at Garfield Park Conservatory?</h2>

<p>Yes. The <a href="https://garfieldconservatory.org/visit/photography-at-the-conservatory/">conservatory's photography page</a> lists engagement photos by name among the kinds of photography that need a Chicago Park District photo permit, and it says twice that permits are not issued on site.</p>

<table>
<caption>What to arrange before a conservatory engagement session</caption>
<thead><tr><th scope="col">What</th><th scope="col">The rule</th></tr></thead>
<tbody>
<tr><th scope="row">Photo permit</th><td>Issued by the Chicago Park District, in advance. Engagement photos count as non-commercial photography.</td></tr>
<tr><th scope="row">Permit cost</th><td>A $45 application fee plus $45 per location, per hour. The park district notes that additional fees may apply for indoor locations.</td></tr>
<tr><th scope="row">Entry reservation</th><td>Required for every person in the group, in addition to the permit. Reservations open 30 days ahead. You show both at the door.</td></tr>
<tr><th scope="row">Group size</th><td>One reservation covers up to 10 people.</td></tr>
<tr><th scope="row">Admission</th><td>Free for Chicago residents with proof of address. $10 for adults from outside the city.</td></tr>
<tr><th scope="row">Hours</th><td>Wednesday 10 am to 8 pm. Thursday to Monday 10 am to 5 pm. Closed Tuesday. Last entry is before closing.</td></tr>
<tr><th scope="row">Not allowed</th><td>Drones, balloons, confetti, pets, blocking a path, stepping off the walkways.</td></tr>
<tr><th scope="row">Allowed</th><td>Tripods, as long as they do not block a path.</td></tr>
</tbody>
</table>

<p>These rules come from the conservatory's photography, visit and FAQ pages and from the Chicago Park District's <a href="https://www.chicagoparkdistrict.com/filming-photography-permits">filming and photography permits page</a>, read on December 13, 2026. I check them again before every booking.</p>

<p>Here is what that adds up to. A 60-minute Classic Session is $425 with 25+ edited images. A one-hour permit for it is $90: the $45 application fee and $45 for the hour. Admission is another $20 when you both live outside Chicago. The 30-minute Mini Session, at $300, fits inside the same one-hour permit. The 90-minute Full Session, at $550, runs past one hour, so plan on a second hour of permit time. The permit and admission are paid to the park district and the conservatory, not to me, and because indoor locations can carry additional fees, we confirm the total when the permit is reserved.</p>

<h2>What This Session Felt Like</h2>

<p>The session I photographed here moved between a handful of spots. There is a bench surrounded by tropical plants. There is a stretch of greenery the two of them walked through, and a spot under the vines where they danced. There is an embrace under hanging flowers, and a wide frame from across the indoor pond where they are small and the plants take over.</p>

<figure class="portrait"><img src="/photos/garfield-park-conservatory-engagement/07.jpg" alt="Wide engagement portrait of a couple standing by the indoor pond at Garfield Park Conservatory in Chicago, framed by ferns" loading="lazy" /><figcaption>By the indoor pond, from the engagement session I photographed at Garfield Park Conservatory.</figcaption></figure>

<p>If I were starting a session here tomorrow, I would start on a bench. Sitting gives a couple something to do with their hands and a few minutes to stop noticing me.</p>

<p>Then there is the close work. One frame has the ring held between their hands. Another has their hands reaching toward each other against a dark background. In a third the ring sits alone on a moss-covered stone. A bouquet came along too, and it shows up on the bench and on the conservatory steps. The ring photos needed no equipment, only a patch of shade and a few minutes each.</p>

<h2>How a Session at the Conservatory Works</h2>

<ol>
<li><strong>Pick the date and the hour.</strong> We choose them together, around the conservatory's hours and the light. More on the light below.</li>
<li><strong>Reserve entry, then the permit.</strong> The park district asks you to book entry for everyone in the group first, then the permit for the same time. Both can be done up to 30 days ahead.</li>
<li><strong>Arrive on time.</strong> The conservatory asks visitors to come about five minutes before their reservation and accepts arrivals within 30 minutes of it. Have the reservation code and the permit ready to show.</li>
<li><strong>Leave the coats.</strong> There are unattended coat racks near the Palm House entrance. Keep wallets and phones on you, because the conservatory takes no responsibility for what is left there.</li>
<li><strong>Walk a short loop.</strong> I plan three or four spots, the biggest room first while you are fresh, the ring and the close portraits last.</li>
<li><strong>Come dressed.</strong> The restrooms are by the entrance and nowhere else in the gardens, so I plan one outfit, with a layer you can add or take off.</li>
</ol>

<p>One more thing I plan for in winter. A camera carried in from a cold car fogs up in warm greenhouse air. I get there early and let it warm up before you arrive, so we are not standing in the lobby waiting on a lens.</p>

<h2>What Makes the Photos Feel So Romantic Here</h2>

<p>It is the light, and the light here is unusual. A glass roof with palms under it works like one very large shade tree. Brightness comes from above and gets filtered on the way down. On an overcast day it is even everywhere and we can stand almost anywhere. On a sunny day, hard patches of sun land on the paths and move, so I look for the edge of a shadow and put you just inside it.</p>

<p>The dark leaves do the rest. Behind you there is usually something deep green and out of focus, and skin and a diamond stand out against it. That is why the ring photos from my session have such a dark background. The same leaves can throw a green tint onto faces if you stand right under them, so I keep you a step out, turned toward the open glass.</p>

<figure><img src="/photos/garfield-park-conservatory-engagement/16.jpg" alt="Engagement ring resting on a moss-covered stone at Garfield Park Conservatory, with a dark background" loading="lazy" /><figcaption>The ring on a moss-covered stone, from the same session.</figcaption></figure>

<p>The catch is the clock. The conservatory closes at 5 pm most days, so low evening light is only possible on Wednesdays, when it stays open until 8, and only in the months when the sun sets before then. In mid-June the sun is still high at 5 and does not set until about 8:30. In mid-December it sets at about 4:20, so the last hour of the day is already dusk, and I would book early afternoon instead.</p>

<h2>What to Wear for a Conservatory Engagement Session</h2>

<p>The conservatory's own advice comes first. Its <a href="https://garfieldconservatory.org/visit/">visit page</a> says it is a working greenhouse where some walkways may be wet, and its <a href="https://garfieldconservatory.org/faq/">FAQ</a> says temperatures vary through the building. So wear shoes with some grip, and dress in layers.</p>

<p>For color, remember that nearly everything behind you is green. Green clothing disappears into it. Cream, soft blue, rust, black or a muted floral will separate you from the leaves. One of you a little dressier than the other looks better than matching. I would skip anything neon, because bright fabric throws its color onto your partner's face in the close portraits.</p>

<p>My <a href="/blog/what-to-wear-family-photo-session">what to wear guide</a> is written for families, but the advice on color carries over, and I am glad to look at outfit photos before the day.</p>

<h2>Thinking About Booking Engagement Photos at Garfield Park Conservatory?</h2>

<p>The conservatory is the place I would suggest if:</p>

<ul>
<li>your date falls between November and April, when an outdoor session is a gamble;</li>
<li>you want greenery and no wind;</li>
<li>one of you uses a wheelchair or would struggle on sand. The conservatory says every indoor room is accessible except the Fern Room, which has stairs and stepping stones.</li>
</ul>

<p>I would steer you somewhere else if:</p>

<ul>
<li>you want sunset light. That is a park or a beach, and my guide to <a href="/blog/engagement-photo-locations-north-shore-chicago">engagement photo locations in Chicago and the North Shore</a> has the ones I suggest;</li>
<li>you want your dog in the photos. Only service animals are allowed;</li>
<li>you want the place to yourselves.</li>
</ul>

<p>When you write, tell me three things: two or three dates that could work, whether you live in Chicago, and how many people are coming. Entry reservations open 30 days out, so a month ahead is the right time to start. You can <a href="/contact">reach out here</a>. If you are still comparing prices, I also wrote a guide to <a href="/blog/engagement-photoshoot-cost-chicago">engagement photoshoot cost in Chicago</a>.</p>
    `,
  },
  {
    slug: "when-to-book-newborn-photos-what-to-expect",
    title: "When to Take Newborn Photos (and When to Book Your Session)",
    excerpt: "When to take newborn photos (days 5 to 14), when to book (30 to 34 weeks), what changes if your baby is older, and what an in-home session looks like room by room, from four newborn sessions I photographed.",
    date: "2026-03-23",
    updated: "2026-12-13",
    category: "Newborn",
    image: "/photos/newborn-sleeping-headband.jpg",
    imageAlt: "Sleeping newborn baby girl in a gold headband, swaddled in a cream blanket",
    showsPrices: true,
    seoTitle: "When to Take Newborn Photos: 5 to 14 Days | Tovy Photography",
    seoDescription: "When to take newborn photos: the first 5 to 14 days after birth. When to book, how old baby should be, and what an in-home Skokie session is like.",
    layout: "guide",
    topic: "newborn",
    answer: "Take newborn photos in the first 5 to 14 days after birth, and book during your third trimester, around 30 to 34 weeks, so a date is held before the baby arrives. If that window has passed, book anyway: one of the newborn sessions in my gallery is a one-month-old. Sessions happen in your home and start at $300.",
    takeaways: [
      "I plan newborn sessions for days 5 to 14, because the American Academy of Pediatrics schedules the first checkup at 3 to 5 days old and the first days at home are already full.",
      "Send me your due date at 30 to 34 weeks; ACOG says only about 1 in 20 women give birth on their due date, so the date we set is a placeholder that moves with the baby.",
      "A baby who is three or six weeks old can still have a newborn session, and baby Henry in my gallery was one month old.",
      "You need one clear spot by your brightest window, and you don't need props, a spotless house or a hot thermostat.",
      "Older siblings are photographed first and then let go to play, and no child is made to hold the baby.",
    ],
    bookingBefore: "What to Expect During a Newborn Session",
    review: { name: "Dena N.", excerpt: "She came so well prepared and even brought snacks for the kids, which made a huge difference in keeping everyone happy and engaged throughout the shoot." },
    faqs: [
      {
        question: "When should you take newborn photos?",
        answer: "I plan newborn photos for the first 5 to 14 days after birth. The American Academy of Pediatrics says newborns sleep about 16 to 17 hours a day in short stretches, so one visit in those days can include sleeping photos and awake ones. If the window has passed, book anyway. I photographed baby Henry at one month old.",
      },
      {
        question: "When should I schedule newborn photos?",
        answer: "Reach out during your third trimester, around 30 to 34 weeks, so I can pencil in your due date. ACOG says only about 1 in 20 women give birth on their due date, so the date is a placeholder. When the baby arrives you text me and we set the real day.",
      },
      {
        question: "How old should a baby be for newborn photos?",
        answer: "For the sleepy newborn look, between 5 and 14 days old. Older babies still photograph well. In my gallery, Ava was two weeks old and Henry was one month old, and both sessions have photos of the baby asleep and awake.",
      },
      {
        question: "Can you take newborn photos if my baby is already a few weeks old?",
        answer: "Yes. If your baby is three weeks, six weeks or three months old, we plan the session around the baby you have. The CDC says that by 2 months most babies smile when you talk or smile at them, so an older baby's session has more eye contact and fewer sleeping photos.",
      },
      {
        question: "Where do your newborn sessions take place?",
        answer: "All of my newborn sessions are done in your home, for families in Skokie, Evanston, Lincolnwood, Wilmette and across Chicago's North Shore. I pause for feeds and changes whenever the baby needs one.",
      },
      {
        question: "How much does a newborn photo session cost?",
        answer: "My sessions start at $300 for a 30-minute Mini Session with 10+ edited images. The Classic Session is $425 for 60 minutes and 25+ images, and the Full Session is $550 for 90 minutes and 40+ images. You can see every package on my sessions and pricing page.",
      },
      {
        question: "Do you use props or pose the baby?",
        answer: "No props, no balancing and no stacked positions. Every position is one your baby can hold on their own, on a safe surface, with a parent within reach. Most photos are of the baby in your arms, on your lap or beside you on the bed while you are awake and next to them.",
      },
      {
        question: "What if my baby comes early or late?",
        answer: "Then the session moves with the baby. The date we set during pregnancy is only a placeholder around your due date. You text me once you are home, and we pick a day when the baby is about 5 to 14 days old.",
      },
    ],
    content: `
<p>The best time to take newborn photos is in the first 5 to 14 days after birth, and the best time to book them is during your third trimester, around 30 to 34 weeks. I'm Gabi, an in-home <a href="/sessions/newborn-photography">newborn photographer in Skokie</a> serving families across Chicago's North Shore, and my sessions start at $300.</p>

<p>That window is what I plan for. It is not a deadline. Two of the newborn sessions in my gallery show why: Ava was two weeks old, right at the end of the window, and Henry was a month old, well past it.</p>

<h2>When should you take newborn photos?</h2>

<p>Take newborn photos when your baby is 5 to 14 days old if you can. If that window has passed, take them anyway. This is what pediatric sources say about each stage, and how I plan around it.</p>

<table>
<caption>The first two months, and what each stage means for photos</caption>
<thead><tr><th scope="col">Baby's age</th><th scope="col">What the source says</th><th scope="col">What it means for photos</th></tr></thead>
<tbody>
<tr><th scope="row">Days 1 to 4</th><td>The American Academy of Pediatrics schedules the <a href="https://www.healthychildren.org/English/family-life/health-management/Pages/Well-Child-Care-A-Check-Up-for-Success.aspx">first checkup at 3 to 5 days old</a>.</td><td>You have just come home and there is a doctor's visit to get to. I plan for day 5 or later.</td></tr>
<tr><th scope="row">Days 5 to 14</th><td>The AAP says newborns <a href="https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/getting-your-baby-to-sleep.aspx">sleep about 16 to 17 hours a day</a>, often only 1 or 2 hours at a time.</td><td>The window I plan for. Sleep comes in short stretches between feeds, so I plan for sleeping photos and awake ones in the same visit.</td></tr>
<tr><th scope="row">Up to 3 weeks</th><td>The AAP says the <a href="https://www.healthychildren.org/English/ages-stages/baby/bathing-skin-care/Pages/Umbilical-Cord-Care.aspx">umbilical cord stump should dry and fall off by 3 weeks</a>.</td><td>It may still be attached at your session. A onesie or a swaddle covers it.</td></tr>
<tr><th scope="row">Weeks 2 to 4</th><td>Mayo Clinic says <a href="https://www.mayoclinic.org/diseases-conditions/baby-acne/symptoms-causes/syc-20369880">baby acne often shows up 2 to 4 weeks after birth</a> and clears up on its own.</td><td>Don't cancel over it. It is temporary, and window light is soft on skin.</td></tr>
<tr><th scope="row">Around 2 months</th><td>The CDC's list of what most babies do by 2 months includes <a href="https://www.cdc.gov/act-early/milestones/2-months.html">looking at your face and smiling when you talk or smile at them</a>.</td><td>A different session. More open eyes, maybe a first smile, fewer sleeping photos.</td></tr>
</tbody>
</table>

<p>The middle column comes from the American Academy of Pediatrics, Mayo Clinic and CDC pages linked in each row, read on December 13, 2026. They describe most babies, not yours in particular, and your pediatrician is the one to ask about your baby.</p>

<h3>When should you schedule newborn photos?</h3>

<p>Schedule newborn photos during your third trimester, around 30 to 34 weeks, then confirm the exact date once the baby arrives. The date we set before the birth is a placeholder. The American College of Obstetricians and Gynecologists says <a href="https://www.acog.org/womens-health/faqs/how-your-fetus-grows-during-pregnancy">only about 1 in 20 women give birth on their due date</a>, so I expect to move it.</p>

<p>Here is a made-up due date, worked through on the calendar.</p>

<table>
<caption>A March 15 due date, worked through</caption>
<thead><tr><th scope="col">Step</th><th scope="col">Dates</th><th scope="col">What happens</th></tr></thead>
<tbody>
<tr><th scope="row">Weeks 30 to 34</th><td>January 4 to February 1</td><td>You send me your due date and your town. I pencil you in around March 15.</td></tr>
<tr><th scope="row">The baby arrives</th><td>Say March 9, six days early</td><td>You text me once you are home. We pick a day and an hour that suit the baby.</td></tr>
<tr><th scope="row">Days 5 to 14</th><td>March 14 to March 23</td><td>The session. Had the baby come on March 15, this row would read March 20 to March 29.</td></tr>
</tbody>
</table>

<p>I don't take a deposit to pencil in a due date. A message with the date is enough.</p>

<h3>How old should a baby be for newborn photos?</h3>

<p>For the sleepy newborn look, your baby should be between 5 and 14 days old. Older babies still photograph well, and two sessions in my gallery show how little the cutoff matters.</p>

<p>Ava was two weeks old at <a href="/gallery/newborn/hoffman-family-welcome-baby-ava">her newborn session at home</a>. In one photo she is asleep, swaddled, in a gold headband. In another she is awake and looking up at the camera. Henry was one month old at <a href="/gallery/newborn/nemsick-family-welcome-baby-henry">his session in downtown Chicago</a>. He slept in his dad's arms, slept again in a blue knit outfit, and in one photo his parents are feeding him on the bed. The one-month-old gave us the same mix of asleep and awake as the two-week-old.</p>

<h2>When Should You Book a Newborn Photographer?</h2>

<p>Book in your third trimester if you are reading this while pregnant, and book today if the baby is already here. Both are fine.</p>

<p>Writing early has one practical benefit: the week after a birth is a hard week to research photographers. Babies can also come well ahead of the due date. ACOG counts a birth <a href="https://www.acog.org/womens-health/faqs/preterm-labor-and-birth">before 37 weeks as preterm</a>, so I would not leave this for week 38.</p>

<p>When you write, tell me four things: your due date, your town, the ages of any older children, and whether a C-section is planned. The last one changes how I plan your part of the photos. Mayo Clinic's C-section recovery advice is to <a href="https://www.mayoclinic.org/healthy-lifestyle/labor-and-delivery/in-depth/c-section-recovery/art-20047310">not lift anything heavier than 10 to 15 pounds for the first couple of weeks</a>, so nobody will ask you to pick up your toddler for a photo. You sit, and the children come to you.</p>

<h2>What If My Baby Is Already Here?</h2>

<p>Write to me now, whatever the age. If your baby is three weeks, six weeks or three months old, we plan the session around the baby you have.</p>

<p>What changes is the mix of photos. The CDC says that by 2 months most babies <a href="https://www.cdc.gov/act-early/milestones/2-months.html">smile when you talk or smile at them</a>, and that by 4 months most <a href="https://www.cdc.gov/act-early/milestones/4-months.html">hold their head steady without support and chuckle when you try to make them laugh</a>. So a session at six or eight weeks has more eye contact and fewer photos of a baby asleep in someone's hands. By three or four months it is closer to a milestone session, and my <a href="/blog/babys-first-year-photo-plan">first year photo plan</a> picks up from there.</p>

<p>The one thing I talk parents out of is skipping the photos because day 14 went by. Henry's gallery is a one-month-old, and nothing in it looks late.</p>

<h2>What to Expect During a Newborn Session</h2>

<p>All of my newborn sessions are done <strong>in your home.</strong> I bring what I need, and you don't set anything up. The first thing I do is find the window with the most daylight and turn off the overhead lights near it, so skin tones stay true.</p>

<p>From there the order is about the same each time:</p>

<ol>
<li><strong>Family and sibling photos first.</strong> Older children have the shortest patience. They go first, and then they are free to play.</li>
<li><strong>Parents with the baby, near the window.</strong> Standing, or sitting on the bed or the couch with the baby between you.</li>
<li><strong>The baby and the details.</strong> Feet, hands, the grip on your finger, the headband, the pacifier.</li>
<li><strong>The rooms.</strong> The nursery, the glider, the corner you spent months getting ready.</li>
</ol>

<p>Feeds and diaper changes happen in the middle of all of it. The AAP says a breastfed newborn should get <a href="https://www.healthychildren.org/English/ages-stages/baby/breastfeeding/Pages/How-Often-to-Breastfeed.aspx">8 to 12 feedings in every 24 hours</a>, which works out to one every two to three hours. A feed during the session is expected. I can photograph it or put the camera down, whichever you prefer.</p>

<figure class="portrait"><img src="/photos/nemsick-family/09-parents-feeding.jpg" alt="Parents sitting close together and smiling down at their newborn son while feeding him a bottle" loading="lazy" /><figcaption>A feed during Henry's newborn session in downtown Chicago. He was one month old.</figcaption></figure>

<p>A good part of any newborn session goes to giving the baby what they need.</p>

<h3>Which rooms do we use?</h3>

<p>Three or four spots, and one of them is always the brightest window. Here is what that came to at the four newborn sessions in my gallery.</p>

<ul>
<li><strong>Billie, in Skokie.</strong> The window, with her parents. The bed, with the whole family on it. The stairs, where dad walked a big sister down. And the girls' playhouse, where her two sisters held her. See <a href="/gallery/newborn/cooper-family-welcome-baby-billie">the in-home newborn session in Skokie</a>.</li>
<li><strong>A baby girl, also in Skokie.</strong> The nursery glider on a floral rug, one photo framed through a floral mirror, a few portraits in front of a plain white backdrop with window light behind it, and, because it was summer, outside under a tree and against a green hedge. See <a href="/gallery/newborn/sweet-baby-girl-newborn-skokie">the sweet baby girl newborn session in Skokie</a>.</li>
<li><strong>Henry, in downtown Chicago.</strong> The window with the skyline behind him, the bed, and his mom's lap.</li>
<li><strong>Ava.</strong> The window, the couch, a chair, and a blanket on the floor with her brother and sister.</li>
</ul>

<p>About those outdoor photos: the AAP says to <a href="https://www.healthychildren.org/English/safety-prevention/at-play/Pages/Sun-Safety.aspx">keep babies younger than 6 months out of direct sunlight</a> and to find shade. If we step outside with a newborn, it is under a tree.</p>

<h3>How do you keep the baby safe?</h3>

<p>I use no props, no balancing and no stacked positions. Every position is one your baby can hold on their own, on a safe surface, with a parent within reach. When the baby is on your bed for a photo, you are awake and right beside them, and I am a step away. A sleeping baby is never left alone on a bed or a couch.</p>

<p>A photo on a bed is a photo. It isn't where the baby sleeps afterward. For sleep, the AAP's <a href="https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/a-parents-guide-to-safe-sleep.aspx">safe sleep guidance</a> is on the back, on a firm, flat surface, in a crib or bassinet with nothing else in it.</p>

<h2>How to Prepare for Your Newborn Session</h2>

<p>Less than you think.</p>

<ul>
<li><strong>Clear one spot by your brightest window.</strong> I work within a few feet of it. The rest of the house can look however it looks. We all have a pile of laundry somewhere.</li>
<li><strong>Time a feed for shortly before I arrive, if it works out.</strong> If it doesn't, feed when the baby asks. The AAP calls <a href="https://www.healthychildren.org/English/ages-stages/baby/breastfeeding/Pages/How-Often-to-Breastfeed.aspx">crying a late sign of hunger</a>, and I would sooner wait ten minutes than photograph a hungry baby.</li>
<li><strong>Leave the thermostat alone.</strong> I photograph babies dressed or swaddled, so the house does not need to be hot. The AAP says a baby needs <a href="https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/a-parents-guide-to-safe-sleep.aspx">only one more layer than you are wearing</a>, and it warns against overheating.</li>
<li><strong>Pick one outfit for the baby and keep two spares close.</strong> Blowouts and spit-up happen. The babies in my galleries wear a white onesie, a floral romper, a blue knit outfit and a plain swaddle.</li>
<li><strong>Wear soft, plain colors yourselves.</strong> Whites, creams and light grays keep the eye on the baby. My <a href="/blog/what-to-wear-family-photo-session">what to wear guide</a> has more ideas.</li>
</ul>

<p>Two things I talk families out of: cleaning the whole house, and buying props, baskets or letter boards for the day. I use your rooms and your arms. A prop is one more thing to manage in a week when you are managing plenty.</p>

<h2>What About Siblings?</h2>

<p>If you have older kids, include them, and let me photograph them first.</p>

<p>At Billie's session in Skokie, her two big sisters held her together in front of their playhouse, and the toddler had her own photo meeting the baby. Two photos in that gallery have no baby in them at all: the sisters laughing on the bed, and the sisters jumping on it. I take those on purpose. The week belongs to the big kids too.</p>

<figure class="portrait"><img src="/photos/hoffman-family/03-siblings-holding-baby.jpg" alt="Big brother and big sister sitting on a blanket on the floor with their newborn sister lying across their laps" loading="lazy" /><figcaption>Ava at two weeks old with her big brother and sister, from her newborn session at home.</figcaption></figure>

<p>I never make a child hold the baby or smile for the camera. When a small child does hold the baby, they sit down first, on the floor or in a deep chair, and a parent stays within arm's reach. Ava's brother and sister held her sitting in a chair and sitting on the floor. If a child would rather touch the baby's head and run off, that is the photo.</p>

<p>If you want to know how I am with older kids, you can <a href="/testimonials">hear what other families have said</a>.</p>

<h2>When Will I Get My Photos?</h2>

<p>Your gallery of edited images is ready within 2 to 3 weeks of the session. It arrives as a private online gallery, with full rights to print and share. I edit for natural skin tones and the warmth of the window light.</p>

<h2>How Much Does a Newborn Session Cost?</h2>

<p>Newborn sessions use my three packages. The Mini is $300 for 30 minutes and 10+ edited images. The Classic is $425 for 60 minutes and 25+ images. The Full is $550 for 90 minutes and 40+ images, and it is the one I suggest when there are older siblings, because the family photos and the baby's photos each need unhurried time.</p>

<p>The full list is on my <a href="/sessions">sessions and pricing page</a>. If you are comparing photographers, I wrote up <a href="/blog/newborn-photography-cost-chicago-north-shore">what newborn photography costs in Chicago and the North Shore</a>. If you are deciding between me and a posed studio, read <a href="/blog/newborn-photos-at-home-vs-studio">newborn photos at home vs. a studio</a>.</p>

<p><a href="/contact">Send me your due date or your baby's birthday</a> and I will tell you which days are open.</p>
    `,
  },
  {
    slug: "what-to-wear-family-photo-session",
    title: "Family Photo Outfits: What to Wear for Family Photos, by Season",
    excerpt: "What to wear for family photos, built from what families wore in my own sessions: a table of real outfits and why they worked, the steps for building yours, and ideas for each season.",
    date: "2026-03-19",
    updated: "2026-12-13",
    category: "Tips",
    image: "/photos/family-bed-portrait.jpg",
    imageAlt: "Parents and three young children, including a newborn, in soft neutral outfits on a white bed",
    showsPrices: true,
    seoTitle: "Family Photo Outfits: What to Wear, by Season | Tovy Photography",
    seoDescription: "Family photo outfit ideas for fall, spring, summer, winter and holiday cards, plus what dad and the kids should wear. Coordinate, do not match.",
    layout: "guide",
    answer: "The best family photo outfits are coordinated, not matching: two or three colors shared across the family, plain fabrics with some texture, and clothes everyone can sit on the ground in. In a summer session I photographed at Keay Nature Center in Wilmette, four people wore only white and soft blue, and they stood out clearly against a green park.",
    takeaways: [
      "Pick two or three colors and give each person one of them in a different piece. A family of four at Keay Nature Center in Wilmette used only white and soft blue.",
      "Dress the hardest person first, pull two colors out of that outfit, and build everyone else around it.",
      "Keep it to one pattern, make it small, and put it on the smallest person.",
      "White works in shade and black works on one or two people. Skip plain bright white in open midday sun and black on everyone.",
      "Test each outfit by sitting on the floor and lifting your smallest child, and bring a spare in the same colors for anyone under five.",
    ],
    bookingBefore: "Think About Your Space",
    review: { name: "Tal Schultz", excerpt: "At one point, our baby had a full blowout and needed a complete outfit change. Gabi didn't miss a beat." },
    faqs: [
      {
        question: "What are the best family photo outfits?",
        answer: "Coordinated, not matching: two or three colors shared across the family, plain fabrics with some texture, and clothes everyone can move in. Cream, olive, rust, navy, mustard and soft blue are the colors I reach for. Skip big logos, neon, and black on every person.",
      },
      {
        question: "What should we wear for fall family photos?",
        answer: "Warm, layered colors such as rust, mustard, olive, cream and navy, with a light sweater or flannel for kids and a long dress or wide-leg pants for mom. I would skip bright orange, which competes with the leaves, and heavy coats, which hide everyone's shape.",
      },
      {
        question: "Should a family match for photos?",
        answer: "No. Pick two or three colors and let each person wear one in a different piece. In a session I photographed at Keay Nature Center in Wilmette, mom and dad wore white, the daughter wore a blue and white floral dress and the toddler wore a blue romper. Four different outfits, two colors.",
      },
      {
        question: "What should dad wear for family photos?",
        answer: "A solid henley, knit sweater, linen shirt or plain tee with chinos or dark jeans. No logo and nothing shiny. Give him one of the family's two or three colors, the same as everyone else.",
      },
      {
        question: "Can we wear white for family photos?",
        answer: "Yes, in shade. A white dress with texture, like eyelet, stays soft under trees or on an overcast day. In open sun at midday a plain white shirt becomes a bright blank shape, so for a beach or an open field I would choose cream instead.",
      },
      {
        question: "Can we wear black for family photos?",
        answer: "On one or two people, yes. In a winter session I photographed at the Skokie Public Library, both parents wore black and the three children wore cream knits, which drew the eye to the children. What I talk families out of is black on everyone.",
      },
      {
        question: "Do you help families choose outfits?",
        answer: "Yes. Wardrobe guidance and a planning call are included with my Classic session, $425 for 60 minutes and 25+ edited images, and my Full session, $550 for 90 minutes and 40+ images. Send photos of what you are considering and I will say what works and what to swap.",
      },
    ],
    content: `
<p>The best family photo outfits are coordinated, not matching: two or three colors shared across the family, plain fabrics with some texture, and clothes everyone can sit on the ground in. That is my answer to what to wear for family photos in any season. I'm Gabi, a family photographer in Skokie, and the quickest way I know to explain it is to show you what families wore in sessions I photographed, and why it worked.</p>

<h2>What families wore in my sessions</h2>

<p>Every row below is a session you can open in my <a href="/gallery">gallery</a>. Nobody wore anything unusual. Count how few colors each family used.</p>

<table>
<caption>Outfits from six sessions and why they worked</caption>
<thead><tr><th scope="col">Session</th><th scope="col">What they wore</th><th scope="col">Why it worked</th></tr></thead>
<tbody>
<tr><th scope="row">Keay Nature Center, Wilmette, in summer</th><td>Mom in a white eyelet dress, dad in a white tee, daughter in a blue and white floral dress, toddler in a blue romper.</td><td>Two colors for four people. White and soft blue stand apart from a park that is green in every direction.</td></tr>
<tr><th scope="row">Skokie Public Library, in winter</th><td>Both parents in black. All three children in cream knits.</td><td>The children are the lightest thing in every frame, so your eye lands on them first.</td></tr>
<tr><th scope="row">Newborn session at home in Skokie</th><td>Mom in a cream cardigan and jeans, dad in a gray sweater and jeans, the big sisters in dark dresses, the baby in white.</td><td>Jeans look right at home. Light tops on white bedding keep the photos calm.</td></tr>
<tr><th scope="row">Newborn session at home, baby Ava</th><td>Cream and oatmeal knits on dad and the older children, mom in brown, the baby in white with a pink bow.</td><td>One group of warm neutrals in different textures. The only color in the room is on the baby.</td></tr>
<tr><th scope="row">Newborn session in downtown Chicago</th><td>The baby in a blue knit outfit. His parents in pale blue and white.</td><td>The parents borrowed the baby's color, so nothing pulls attention from him.</td></tr>
<tr><th scope="row">Third birthday and first haircut party</th><td>The birthday child in a tractor sweatshirt at a farm-themed party. The parents in solid colors.</td><td>The theme sits on one person, the one the day is about.</td></tr>
</tbody>
</table>

<p>The galleries, in the same order: <a href="/gallery/family/keay-nature-center-wilmette-family-session">Keay Nature Center in Wilmette</a>, the <a href="/gallery/family/glickman-family-skokie-library">Skokie Public Library</a>, the <a href="/gallery/newborn/cooper-family-welcome-baby-billie">newborn session at home in Skokie</a>, <a href="/gallery/newborn/hoffman-family-welcome-baby-ava">baby Ava at two weeks</a>, the <a href="/gallery/newborn/nemsick-family-welcome-baby-henry">downtown Chicago newborn session</a>, and the <a href="/gallery/milestone/shilo-3rd-birthday-upshirin">birthday and first haircut party</a>.</p>

<figure><img src="/photos/keay-nature-center-wilmette-family-session/02.jpg" alt="Family of four cuddling on a white blanket in tall prairie grasses, mom in a white eyelet dress, dad in a white tee, the children in blue" loading="lazy" /><figcaption>White and soft blue against tall grass at Keay Nature Center in Wilmette, from a family session I photographed there.</figcaption></figure>

<p>Two rows in that table go against common outfit advice. The family at Keay wore white, and the parents at the library wore black. Both worked, and the reasons are worth knowing before you rule either color out.</p>

<p>White worked at Keay because the dress had texture and because that park gave us a tree canopy to stand under. In shade, white stays soft. In open sun at midday a plain white shirt turns into a bright blank shape, so for a beach or an open field I would pick cream, or white with some weave or embroidery in it.</p>

<p>Black worked at the library because only the adults wore it. The parents became a dark frame and three small cream sweaters became the subject. What I talk families out of is black on every person. Five dark outfits standing together read as one shape, and you lose where one person ends and the next begins.</p>

<figure class="portrait"><img src="/photos/glickman-family/04-family-sculpture.jpg" alt="Family of five framed by a sculpture outside the Skokie Public Library, the parents in black and the three children in cream knits" loading="lazy" /><figcaption>Black on the parents and cream on the children, from a winter family session I photographed at the Skokie Public Library.</figcaption></figure>

<h2>The Golden Rule: Let the People Shine</h2>

<p>Your clothes should be the second thing anyone sees in the photo. Faces come first. Here is the test I would use at home: lay every outfit on the bed, step back to the doorway and squint. Whatever you notice first is what the camera will notice first. If it is a neon stripe or a word across a chest, swap that piece.</p>

<h2>Coordinate, Don't Match</h2>

<h3>Should a family match for photos?</h3>

<p>No. Pick two or three colors and let each person wear them in a different piece. The Keay family did it with two. Mom's dress was white, dad's tee was white, the daughter's dress was a small blue and white floral, and the toddler's romper was plain blue. Four people, four different outfits, and one glance tells you they belong together.</p>

<p>If you are starting from an empty bed, this is the order I would go in.</p>

<ol>
<li><strong>Dress the hardest person first.</strong> That might be you, if you have one dress you feel good in. It might be the child who will only wear soft pants. Start there and stop arguing with it.</li>
<li><strong>Pull two colors out of that outfit.</strong> A cream dress with a rust print gives you cream and rust. A navy sweater gives you navy, and you add one lighter color next to it.</li>
<li><strong>Give everyone else one of those colors in a different piece.</strong> A sweater on one person, pants on another, a hair bow on the baby.</li>
<li><strong>Keep it to one pattern, and make it small.</strong> I would put it on the smallest person. A floral on a three-year-old is charming. The same floral on three people is a uniform.</li>
<li><strong>Take a phone photo of the pile.</strong> If one piece jumps out of the picture, that is the one to change.</li>
</ol>

<h2>Family photo outfit ideas by season</h2>

<p>The season changes the background, and the background changes which colors separate you from it. None of this is a rule. It is what I would reach for.</p>

<h3>What should we wear for fall family photos?</h3>

<p>Warm, layered colors: rust, mustard, olive, cream and deep navy. They sit easily next to turning leaves. A light sweater or a flannel for the kids, a long dress or wide-leg pants in a solid for mom, a henley or a knit over a collar for dad. I would skip bright orange, which competes with the trees, and heavy coats, which hide everyone's shape. My <a href="/blog/fall-family-photos-guide">fall family photoshoot guide</a> covers timing and locations.</p>

<h3>What should we wear for spring and summer family photos?</h3>

<p>Light fabrics that move: linen, cotton, a dress with some swing in it. The Keay session is my example here. White and soft blue, bare feet in the grass, and one small floral. In a green park I would stay away from green clothes, because a green shirt in front of green leaves disappears. Cream, white, soft blue, dusty rose and chambray all stand apart from it.</p>

<h3>What should we wear for winter or in-home family photos?</h3>

<p>Texture does the work in winter: chunky knits, corduroy, a wool dress. If we are going outside, plan the warm layer as the outfit. At the library session the children's cream knits and shirt jackets were what you see in the photos, indoors and out on the plaza. A puffy coat over a carefully chosen sweater means the coat is the outfit.</p>

<p>At home, think of a relaxed Sunday, one notch nicer. Jeans are fine. Socks or bare feet look better than shoes on a bed or a sofa.</p>

<h3>What should we wear for holiday card photos?</h3>

<p>Colors that say winter without a costume: cream, forest green, burgundy, navy. Matching pajamas are fun for a few frames at home, and I would not build the whole session on them. If a short session is all the card needs, see my <a href="/sessions/christmas-mini-sessions">Christmas mini sessions</a>. For timing and setup ideas, see my guide to <a href="/blog/christmas-holiday-family-photos">planning Christmas family photos</a>, or the one on a <a href="/blog/hanukkah-family-photoshoot">Hanukkah family photoshoot</a>.</p>

<h2>Think About Your Space</h2>

<p>For a session at home, look at the room before you look in the closet. What color is the bedding, the sofa, the wall behind it? In baby Ava's session the family sat on a dark gray couch, most of them in cream, and every person shows clearly against it. Put that same family in charcoal and they sink into the cushions.</p>

<p>Outdoors, ask me where we will be standing. Tall grass, a brick plaza, sand and a wooded path each want something different, and the hour matters too. My guide to <a href="/blog/outdoor-family-photo-locations-north-shore-chicago">outdoor family photo locations on the North Shore</a> describes what each place looks like.</p>

<h2>Comfort Over Everything</h2>

<p>A child who hates a collar will look like a child who hates a collar in every frame. The same goes for you in a dress you keep pulling up. Before the session, try each outfit against what we will do in it.</p>

<ul>
<li><strong>Sit on the floor.</strong> At Keay the whole family sat on a blanket in the grass. A short or stiff skirt makes that hard.</li>
<li><strong>Lift your smallest child over your head.</strong> If the shirt rides up or the neckline shifts, you will be fixing it all session.</li>
<li><strong>Let the kids run.</strong> Shoes they have worn before, or bare feet where the ground allows. New shoes give blisters.</li>
<li><strong>Empty the pockets and wrists.</strong> A phone in a back pocket, a hair elastic on a wrist and a smartwatch all show up in photos.</li>
</ul>

<p>Bring a spare outfit for anyone under five, in the same colors. Babies and grass both have opinions about clean clothes.</p>

<h2>What to Skip</h2>

<ul>
<li><strong>Neon and very bright colors.</strong> They bounce their color onto the skin next to them, and a chin lit green is hard to fix.</li>
<li><strong>Big logos, characters and words.</strong> People read text before they look at a face. The exception is a themed birthday, where the theme can go on the birthday child.</li>
<li><strong>Black on everyone.</strong> Black on one or two people is fine. See the library session above.</li>
<li><strong>Plain bright white in open midday sun.</strong> Go cream, or move the session into shade.</li>
<li><strong>The same outfit on every person.</strong> White shirts and jeans on five people photograph as a team, and nobody looks like themselves.</li>
<li><strong>Anything you are already tugging at.</strong> You will tug at it during the session too.</li>
</ul>

<h2>What to Wear for a Newborn Session</h2>

<p>Keep it light and plain, and let the baby be the lightest thing in the photo. In all three newborn sessions in the table the baby wore white or one pale color, and the parents wore quiet solids and soft knits: a cardigan, a plain sweater, jeans or a long skirt. You will be holding the baby against your chest in most frames, so your top is the baby's background. A busy print there is the one thing I would steer you away from.</p>

<p>Older siblings can go a shade darker than the baby, the way the big sisters did in the Skokie session. It separates them from the bundle they are holding. More on how these sessions run is on my <a href="/sessions/newborn-photography">newborn photography page</a>.</p>

<h2>What to Wear for a Milestone or Birthday Session</h2>

<p>The birthday child gets the outfit with personality, and everyone else steps back. At the farm-themed third birthday in my gallery, the child wore a sweatshirt with tractors on it. I would normally say no graphics. Here it was the right call, because the shirt matched the cake and the day.</p>

<p>So for a birthday or a <a href="/sessions/milestone-photography">milestone session</a>: one fun piece on the child, plain solids on the parents, and nothing on the adults that fights the party decorations.</p>

<h2>My Honest Advice</h2>

<p>Don't buy a whole new wardrobe for this. Start with what is already in your closets, because clothes you have worn before fit the way you expect them to. If one person has nothing that works, buy for that one person.</p>

<p>If you are stuck between two options, lay both out, take a phone photo and <a href="/contact">send it to me</a>. I will tell you which one I would pick and what to swap.</p>

<h2>Family photo outfits, answered</h2>

<h3>What colors look best in family photos?</h3>

<p>Muted colors with some warmth: cream, olive, rust, navy, mustard, dusty rose, camel, soft blue. They sit well next to skin and next to each other. That is my recommendation, not a law, and the right two or three depend on where we are and what your family already owns.</p>

<h3>What should dad wear for family photos?</h3>

<p>A solid henley, a knit sweater, a linen or chambray shirt, or a plain tee, with chinos or dark jeans. No logo and nothing shiny. In the sessions above the dads wore a white tee, a gray sweater, a cream cardigan and a plain black sweater.</p>

<h3>What should kids wear for family photos?</h3>

<p>Something they can run in and something they agreed to. Soft solids or one small pattern, shoes that are already broken in, no characters and no words. Let older kids choose between two options you are happy with.</p>

<h3>Do you help with outfits?</h3>

<p>Yes. Wardrobe guidance is included with my Classic session ($425 for 60 minutes and 25+ edited images) and my Full session ($550 for 90 minutes and 40+ images), along with a planning call before the session. Send me photos of what you are thinking and I will tell you what works and what to swap. The packages are on the <a href="/sessions/family-photography">family photography page</a>.</p>
    `,
  },
  {
    slug: "best-family-photo-locations-skokie-north-shore",
    title: "8 Beautiful Spring Family Photo Locations in Skokie & the North Shore",
    excerpt: "The eight places I suggest for spring family photos in and around Skokie, plus the Sculpture Park most lists skip. Chosen for a weeknight, with the light, the drive and the permit or parking rule for each.",
    date: "2026-03-20",
    updated: "2026-12-13",
    category: "Locations",
    image: "/photos/spring-blossoms.jpg",
    imageAlt: "Field of red, blue and white spring wildflowers in a park with tall trees behind",
    showsPrices: true,
    seoTitle: "Family Photo Locations in Skokie & North Shore | Tovy Photography",
    seoDescription: "Eight spring family photo locations in Skokie and Chicago's North Shore, with what makes each one work and when the light is best.",
    layout: "guide",
    answer: "For family photos in or near Skokie, start with the Skokie Northshore Sculpture Park or Emily Oaks Nature Center, both in town, and keep the Skokie Public Library or your own home as the rain plan. On a weeknight in mid-April the sun sets about 7:30 pm, so a 30-minute session starts around 6:45 and is over by 7:15.",
    takeaways: [
      "The Skokie Northshore Sculpture Park is free, open all year, has three parking areas and welcomes leashed dogs, which makes it the easiest weeknight location in Skokie.",
      "A 30-minute evening session starts about 45 minutes before sunset: around 6:10 pm in mid-March, 6:45 in mid-April and 7:20 in mid-May.",
      "Lake Michigan is to the east, so an evening session at Gillson Park gets warm light on the lawns and open shade on the beach, and sun on the water only at sunrise.",
      "The Skokie Public Library is open until 9 pm on weekdays, and commercial photography there needs authorization from library administration.",
      "Reserving the Shakespeare Garden for photos costs $250 through the Garden Club of Evanston, and Evanston's photo shoot permit for Ladd Arboretum must be filed 15 days ahead.",
    ],
    bookingBefore: "5. Ladd Arboretum, Evanston",
    review: { name: "Leah G.", excerpt: "With small kids, I expected it to feel a bit chaotic, but it was the complete opposite." },
    faqs: [
      {
        question: "Where can we take family photos in Skokie?",
        answer: "In Skokie itself I suggest the Skokie Northshore Sculpture Park along McCormick Boulevard, Emily Oaks Nature Center on Brummel Street and, with the library's permission, the Skokie Public Library on Oakton Street. I photographed a family session at the library, inside and outside. Your own home is the fourth option and the easiest one.",
      },
      {
        question: "Do you need a permit for family photos in Skokie and nearby parks?",
        answer: "It depends on who runs the place. The Skokie Public Library requires authorization from library administration for commercial photography. Wilmette Park District asks photographers for a Commercial Use Permit at Keay Nature Center and Gillson Park, and Evanston asks for a city photo shoot permit filed at least 15 days ahead. I check the rules for the place we choose and arrange what is needed.",
      },
      {
        question: "Can we do family photos on a weeknight after work?",
        answer: "Yes, and spring is a good season for it. In mid-April the sun sets around 7:30 pm here, so a 30-minute Mini Session starts about 6:45. By mid-May that start is closer to 7:20, so with young children I would move to an earlier session in the shade of a wooded park, or to a weekend morning.",
      },
      {
        question: "Where can we take family photos near Skokie if it rains?",
        answer: "At home, or at the Skokie Public Library if library administration has authorized the session. The library is open until 9 pm Monday to Friday. I photographed a family there among the shelves, by the windows and on the stairs.",
      },
      {
        question: "Can we bring our dog to a family photo session in Skokie?",
        answer: "At the Skokie Northshore Sculpture Park, yes, on a leash. Gillson Park in Wilmette also requires a leash. Emily Oaks Nature Center does not allow pets.",
      },
      {
        question: "Does the sun set over the lake at Gillson Park?",
        answer: "No. Lake Michigan is east of the North Shore, so the sun rises over the water and sets behind the park. In the evening the lawns get the warm light and the beach is in open shade. For sun low over the water, plan a sunrise session.",
      },
      {
        question: "How much does a family photo session in Skokie cost?",
        answer: "My sessions start at $300 for a 30-minute Mini Session with 10+ edited images. The Classic Session is $425 for 60 minutes and 25+ images, and the Full Session is $550 for 90 minutes and 40+ images.",
      },
    ],
    content: `
<p>The eight spring family photo locations in Skokie and the North Shore that I suggest are Keay Nature Center and Gillson Park in Wilmette, the Shakespeare Garden and Ladd Arboretum in Evanston, Emily Oaks Nature Center, Harms Woods, the Skokie Public Library and your own home. There is a ninth that most lists skip, the Skokie Northshore Sculpture Park. I'm Gabi, a Skokie <a href="/sessions/family-photography">family photographer</a>, and my sessions start at $300 for a 30-minute Mini Session.</p>

<p>Every place here is in Skokie or one town over. I picked them for a weeknight: after school or work, a short drive, home in time for bath. For the beaches and gardens farther north I wrote a separate guide to <a href="/blog/outdoor-family-photo-locations-north-shore-chicago">outdoor family photo locations on Chicago's North Shore</a>, which covers Glencoe, Highland Park and Winnetka. This one stays local. It also gives the rules I could confirm for each place, linked so you can check them yourself.</p>

<h2>Which Skokie-area locations work on a weeknight?</h2>

<p>A weeknight session has to fit between pickup and bedtime, so the drive counts as much as the backdrop. This is the short version of the whole list.</p>

<table>
<caption>Family photo locations in and around Skokie</caption>
<thead><tr><th scope="col">Location</th><th scope="col">Where it is</th><th scope="col">Know before you go</th></tr></thead>
<tbody>
<tr><th scope="row">Skokie Northshore Sculpture Park</th><td>East side of McCormick Boulevard, Dempster Street to Touhy Avenue, Skokie</td><td>Free and open all year. Three parking areas. Leashed dogs welcome.</td></tr>
<tr><th scope="row">Emily Oaks Nature Center</th><td>4650 Brummel Street, Skokie</td><td>Grounds close at sunset. No pets and no picnicking.</td></tr>
<tr><th scope="row">Skokie Public Library</th><td>5215 Oakton Street, Skokie</td><td>Open until 9 pm Monday to Friday. Commercial photography needs authorization from library administration.</td></tr>
<tr><th scope="row">Keay Nature Center</th><td>Skokie Boulevard and Hibbard Road, Wilmette</td><td>Wilmette Park District asks photographers for a Commercial Use Permit.</td></tr>
<tr><th scope="row">Gillson Park</th><td>Lake Avenue and Michigan Avenue, Wilmette</td><td>Same Wilmette permit. The main beach lot needs no parking pass from October 16 until the Friday before Memorial Day.</td></tr>
<tr><th scope="row">Ladd Arboretum</th><td>Along McCormick Boulevard, Evanston</td><td>Evanston asks for a city permit for photo shoots, filed 15 days ahead.</td></tr>
<tr><th scope="row">Shakespeare Garden</th><td>2121 Sheridan Road, on the Northwestern campus, Evanston</td><td>The Garden Club of Evanston asks a $250 fee to reserve it for photos. No restrooms in the garden.</td></tr>
<tr><th scope="row">Harms Woods</th><td>Skokie and Glenview border</td><td>A forest preserve with its own rules. I confirm them before we plan.</td></tr>
<tr><th scope="row">Your home</th><td>Wherever you live</td><td>No permit, no parking, no weather.</td></tr>
</tbody>
</table>

<p>These details come from each place's own website, read on December 13, 2026, and linked in the sections below. Hours and fees change, so I check them again when we book.</p>

<h3>When does a spring weeknight session start?</h3>

<p>I end an evening session about 15 minutes before sunset, so a 30-minute Mini Session starts 45 minutes before it. In spring that start time moves later by more than an hour and a half.</p>

<table>
<caption>Spring sunsets and weeknight start times</caption>
<thead><tr><th scope="col">Mid-month</th><th scope="col">Sunset</th><th scope="col">A 30-minute session starts about</th></tr></thead>
<tbody>
<tr><th scope="row">March</th><td>6:55 pm</td><td>6:10 pm</td></tr>
<tr><th scope="row">April</th><td>7:30 pm</td><td>6:45 pm</td></tr>
<tr><th scope="row">May</th><td>8:05 pm</td><td>7:20 pm</td></tr>
<tr><th scope="row">June</th><td>8:30 pm</td><td>7:45 pm</td></tr>
</tbody>
</table>

<p>Sunset times are calculated for Wilmette on the 15th of each month and rounded to five minutes.</p>

<p>Say pickup is at 3:30, dinner is at 5:30 and bedtime is 8:00. In March and April the evening light arrives right after dinner, and the session is over by 7:15. By the middle of May it does not start until 7:20, and a three-year-old will not thank anyone for that. From then on I would move a family with small children to 5:30 under the trees at Emily Oaks or Keay, where shade does the work the low sun would have done, or to a Saturday morning. My guide to <a href="/blog/best-time-of-day-outdoor-family-photos">the best time of day for outdoor family photos</a> covers summer in more detail.</p>

<h2>The one most lists skip: Skokie Northshore Sculpture Park</h2>

<p>If you live in <a href="/locations/skokie">Skokie</a> and want the least planning, this is my first suggestion. The <a href="https://sculpturepark.org/the-park/visit/">Skokie Northshore Sculpture Park</a> is two miles of walkways with grass, trees and more than 70 sculptures, running along the east side of McCormick Boulevard. It is free, open all year, fully accessible, and leashed dogs are welcome.</p>

<p>Two miles is far too much for a session, so I would pick one of the park's four half-mile sections and stay in it. There is parking in the middle of the Dempster to Main section, in the middle of the Howard to Touhy section, and at the rowing center off Oakton Street. To a child the sculptures are a row of things to run to, and that gives me movement without my asking for it. The park also welcomes bikes and joggers, so little ones stay on the grass side of the path. And I photograph children next to the sculptures, not on them.</p>

<p><strong>Best time to shoot:</strong> The last hour before sunset, or almost any hour on a bright overcast day.</p>

<h2>1. Keay Nature Learning Center, Wilmette</h2>

<p>Keay is a short drive north of Skokie, at the corner of Skokie Boulevard and Hibbard Road. I photographed a family of four here in summer light. We laid a white blanket down in the tall grasses, and the children had a pond, a wooden bridge and a split rail fence to move between, all close together. You can see the whole session in my <a href="/gallery/family/keay-nature-center-wilmette-family-session">family gallery from Keay Nature Center</a>.</p>

<figure><img src="/photos/keay-nature-center-wilmette-family-session/02.jpg" alt="Family of four cuddling on a white blanket in tall prairie grasses at Keay Nature Center in Wilmette" loading="lazy" /><figcaption>On a blanket in the tall grasses at Keay Nature Center, from a family session I photographed there.</figcaption></figure>

<p>One thing has changed at Keay. The Wilmette Park District says it has been <a href="https://wilmettepark.org/projects-planning/keay-nature-center-improvements/">clearing buckthorn and other invasive plants</a> from the woodland since the winter of 2024, so that more light reaches the ground. Expect the woods to look more open than they do in older photos of the park.</p>

<p>Wilmette asks <a href="https://wilmettepark.org/parties-rentals-and-permits/">photographers running paid sessions to get a Commercial Use Permit</a> before the shoot. I arrange it.</p>

<p><strong>Best time to shoot:</strong> Late afternoon. Under trees the hour matters less than your children's mood, which is why I suggest it first for families with toddlers.</p>

<h2>2. Gillson Park &amp; Beach, Wilmette</h2>

<p><a href="https://wilmettepark.org/lakefront-gillson-park/">Gillson Park</a> is 60 acres of Wilmette lakefront with two swimming beaches, lawns and picnic areas. It gives a bright, open look that a wooded trail cannot.</p>

<p>Know the light before you choose it. Lake Michigan is to the east, so the sun comes up over the water and goes down behind the park. In the evening the beach sits in open shade and the warm light is up on the lawns. An evening session here starts on the grass and ends on the sand under a pale sky. If the photo in your head has the sun low over the water, that is a sunrise photo.</p>

<p>Spring is the easy season for parking. From October 16 until the Friday before Memorial Day, <a href="https://wilmettepark.org/gillson-offseason-reminders/">the main beach lot needs no parking pass</a>. The same Wilmette permit applies to a paid session, and dogs must be on a leash.</p>

<p><strong>Best time to shoot:</strong> The last hour before sunset on the lawns, then a few minutes on the beach. Sunrise if you want sun on the lake.</p>

<h2>3. Shakespeare Garden, Evanston</h2>

<p>The <a href="https://www.thegardenclubofevanston.org/shakespeare">Shakespeare Garden</a> is a 70 by 100 foot garden on the Northwestern campus, hidden behind a double wall of hawthorn hedges, with a fountain and a stone bench. It is small and enclosed, so it suits a family of three or four far better than a big group.</p>

<p>It is also the one place on this list I would talk you out of first. The Garden Club of Evanston, which looks after the garden, <a href="https://www.thegardenclubofevanston.org/weddings-at-shakespeare">asks a $250 fee to reserve it for a photo session</a>, and its guidelines say there are no restrooms in the garden. Northwestern has its own policy for photography on the rest of campus, with <a href="https://news.northwestern.edu/for-journalists/filming-photography">published fees for still photography</a> of $1,000 to $1,500 a day, so we would stay inside the hedges. If this garden means something to your family, it is worth it. If you only want flowers and a wall of green, there are easier places on this list.</p>

<p><strong>Best time to shoot:</strong> Morning or late afternoon. Tall hedges on every side put the garden in shade earlier than an open park.</p>

<h2>4. Emily Oaks Nature Center, Skokie</h2>

<p>Emily Oaks is the Skokie Park District's <a href="https://www.skokieparks.org/emily-oaks-nature-center">thirteen-acre nature center</a>: old oak trees, native wildflowers and grasses, a two-acre pond, and trails of wood chip and asphalt. There is a playground next door, which I would save as the reward for after the session.</p>

<p>For a weeknight it has two advantages. It is in Skokie, and at thirteen acres the car is never far. The grounds are open from 8 am to sunset Monday through Saturday and from 10 am on Sundays. The center's posted rules say no pets and no picnicking, so the dog sits this one out. I have not found a published rule for photographers on the park district's website, so I call the nature center before we set a date.</p>

<p><strong>Best time to shoot:</strong> About an hour and a half before sunset, while the light still comes through the oaks. The grounds close at sunset, so we finish before it.</p>

<h2>5. Ladd Arboretum, Evanston</h2>

<p><a href="https://www.cityofevanston.org/departments/prcs/parks_athletic_fields/parks_with_unique_features.php">Ladd Arboretum</a> is a narrow strip of trees and gardens between the North Shore Channel and McCormick Boulevard, farther north on the same road as the Sculpture Park. The city lists a meadow garden, a prairie restoration area, a cherry tree walk and a gazebo with its own meadow. Because it is long and thin, the background changes as you walk, and that suits children who do not stand still.</p>

<p>A bicycle path runs through it, so I would keep toddlers on the garden side. It is a City of Evanston park, and the city asks for a <a href="https://www.cityofevanston.org/business_detail_T7_R344.php">permit for photo shoots</a>, filed at least 15 days ahead, with a $50 application fee and a $100 permit fee. That lead time rules it out for a last-minute session.</p>

<p><strong>Best time to shoot:</strong> The last hour and a half before sunset, when the light comes through the trees in patches.</p>

<h2>6. Harms Woods, Skokie/Glenview Border</h2>

<p>Harms Woods is the big-woods option, a forest preserve where the trees are the whole backdrop. I have not photographed a session there, and the forest preserve district sets its own rules for photographers, so treat it as an idea until I have confirmed them for your date.</p>

<p>With children under five I would choose Emily Oaks or Keay first. Small is easier on little legs, and a pond or a bridge gives a toddler somewhere to go. Harms Woods makes more sense for older children who like a walk, and for autumn color. If you are planning that far ahead, see my guide to <a href="/blog/fall-family-photos-guide">planning a fall family photoshoot</a>.</p>

<p><strong>Best time to shoot:</strong> Afternoon. Tree cover softens the light well before golden hour.</p>

<h2>7. Skokie Public Library, Skokie (Rainy Day Backup)</h2>

<p>Spring in Chicago is sun one day and rain the next, and the library is my answer to the rain. I photographed a family here one afternoon, inside and out. Indoors we used the stacks, with three children peeking between the books, a big window for a silhouette of dad holding the baby, and the stairs from above. Outside we used the brick plaza and the sculpture on the grounds. The session is in my <a href="/gallery/family/glickman-family-skokie-library">family gallery from the Skokie Public Library</a>.</p>

<figure><img src="/photos/glickman-family/01-kids-peeking-books.jpg" alt="Three children peeking between the books on a shelf at the Skokie Public Library" loading="lazy" /><figcaption>Between the shelves at the Skokie Public Library, from a family session I photographed there.</figcaption></figure>

<p>The <a href="https://www.skokielibrary.info/policies">library's use policy</a> says that taking photographs for commercial purposes requires authorization from library administration. I ask first, and we go only if they say yes. The building is <a href="https://skokielibrary.info/">open until 9 pm Monday to Friday</a>, which makes it the one place on this list besides your home that works on a dark weeknight. If your children already know the building, that helps.</p>

<p><strong>Best time to shoot:</strong> A weekday, by the windows, while there is still daylight outside.</p>

<p>You can see that library session, along with the parks and in-home sessions close to home, on my <a href="/locations/skokie">Skokie photo sessions page</a>.</p>

<h2>8. Your Own Home</h2>

<p>Home is the shortest drive there is. No one packs a bag, nobody watches the forecast, and a child who is done can go and get a toy. I ask which rooms get the most daylight and we work there, usually in the morning.</p>

<p>Home does not have to mean indoors only. In a <a href="/gallery/newborn/sweet-baby-girl-newborn-skokie">newborn session I photographed in Skokie</a>, we worked in the nursery and by the window, and outdoors by a tree and an ivy hedge. A front step or one good tree is enough. For an older baby, my <a href="/gallery/family/west-rogers-park-9-month-family-session">in-home session in West Rogers Park</a> shows the couch, the crib and a knit blanket doing the job of a park.</p>

<p><strong>Best time to shoot:</strong> Morning, in the room with the biggest window.</p>

<h2>Not Sure Which Location Is Right for You?</h2>

<p>This is how I would choose. These are examples, and your family may be the exception.</p>

<ul>
<li><strong>A weeknight in April with a toddler.</strong> The Sculpture Park or Emily Oaks at about 6:45. Both are in Skokie, and you are home by 7:30.</li>
<li><strong>A dog in the photos.</strong> The Sculpture Park, on a leash. Emily Oaks does not allow pets. More on that in my guide to <a href="/blog/family-photos-with-dog">family photos with your dog</a>.</li>
<li><strong>A baby who cannot be out long.</strong> Your home, or a 30-minute <a href="/sessions/mini-sessions">Mini Session</a> at whichever park is closest to your door.</li>
<li><strong>Rain in the forecast and a date that cannot move.</strong> Home first. The library if they have said yes.</li>
<li><strong>You want the lake.</strong> Gillson, before Memorial Day, in the evening on the lawns.</li>
<li><strong>You need to book this week.</strong> Not Ladd Arboretum, because of Evanston's 15 days. The Sculpture Park or home.</li>
</ul>

<p>The thing I talk families out of is the long drive. A famous garden forty minutes away on a school night uses up the patience your children need for the photos. The place five minutes from your house, in good light, is the better trade.</p>

<p>Tell me your children's ages, your town and which evenings you are free, and I will suggest a place and a start time. You can <a href="/contact">get in touch here</a>.</p>
    `,
  },
  {
    slug: "maternity-photos-when-to-book-what-to-wear",
    title: "Maternity Photos: When to Book, What to Wear, and Everything You Need to Know",
    excerpt: "When to take maternity photos (28 to 34 weeks), how to count that back from your due date, where to do them in each season, and what to wear, with reasons for each choice.",
    date: "2026-03-26",
    updated: "2026-12-13",
    category: "Maternity",
    image: "/photos/maternity-side-profile-bw.jpg",
    imageAlt: "Black and white maternity portrait of an expecting mother in profile, one hand on her belly",
    imagePosition: "center 70%",
    imagePortrait: true,
    showsPrices: true,
    seoTitle: "When to Take Maternity Photos, What to Wear | Tovy Photography",
    seoDescription: "When to schedule maternity photos, what to wear, and how to plan a relaxed natural light session in Skokie and the North Shore.",
    layout: "guide",
    topic: "maternity",
    answer: "Take maternity photos between 28 and 34 weeks of pregnancy, and reach out around 20 weeks to hold a date. Week 28 is 12 weeks before your due date and week 34 is 6 weeks before it. Wear one long dress in a solid, soft color that you can sit down in. Sessions are at home or outdoors and start at $300.",
    takeaways: [
      "I plan maternity sessions for 28 to 34 weeks, which is 12 to 6 weeks before your due date, and 26 to 30 weeks if you are expecting twins.",
      "If those weeks fall in December or January, plan the session at home: sunset in Skokie is between about 4:20 and 5:05 pm.",
      "Wear one long dress in a solid, soft color, and shoes that are kind to your back, since a long dress hides them.",
      "Don't buy a gown or bring three outfits to a 30 or 60 minute session, because every change comes out of the light.",
      "With a toddler, take the family photos first and the quiet photos of you after they have gone to play.",
    ],
    bookingBefore: "What Should I Wear?",
    faqs: [
      {
        question: "When should you take maternity photos?",
        answer: "Between 28 and 34 weeks of pregnancy. Week 28 is 12 weeks before your due date and week 34 is 6 weeks before it. By then you are clearly showing, and there is still a margin if the baby comes early. If you are expecting twins, I aim for 26 to 30 weeks.",
      },
      {
        question: "When should I book a maternity session?",
        answer: "Reach out around 20 weeks. That leaves time to hold a date in your 28 to 34 week window, choose between home and outdoors, and sort out what to wear. If you are already further along, write anyway and I will find the nearest date that works.",
      },
      {
        question: "What should I wear for maternity photos?",
        answer: "One long dress in a solid, soft color such as cream, soft pink, sage or tan, in a fabric you can sit down in. Skip busy patterns and logos. Partners and kids look best in solid neutrals. You do not need to buy anything new, and Classic and Full sessions include wardrobe guidance.",
      },
      {
        question: "Is 36 weeks too late for maternity photos?",
        answer: "No, but I would keep it short, mostly sitting, and at home. ACOG counts a birth before 37 weeks as preterm and says only about 1 in 20 women give birth on their due date, so a session that late has little margin. If you can, book for 30 to 32 weeks.",
      },
      {
        question: "Should maternity photos be at home or outdoors?",
        answer: "Outdoors works in spring, summer and early fall, in the evening and in shade. At home works in every season and means no driving and a bathroom close by. If your 28 to 34 week window falls in December or January, I suggest home, because the sun sets in Skokie between about 4:20 and 5:05 pm.",
      },
      {
        question: "Can my partner and kids be in maternity photos?",
        answer: "Yes. I plan a mix of photos: you alone, you and your partner, and everyone together. With a toddler we take the family photos first, then they go play while we take the quiet ones of you.",
      },
      {
        question: "How long is a maternity session and what does it cost?",
        answer: "My maternity sessions are $300 for a 30-minute Mini Session with 10+ edited images, $425 for a 60-minute Classic Session with 25+ images, and $550 for a 90-minute Full Session with 40+ images. For maternity I suggest the Classic. Your gallery is ready within 2 to 3 weeks.",
      },
    ],
    content: `
<p>The best time to take maternity photos is between 28 and 34 weeks of pregnancy, and the time to book is around 20 weeks. For what to wear, one long dress in a solid, soft color that you can sit down in covers almost any session. I'm Gabi, a <a href="/sessions/maternity-photography">maternity photographer in Skokie</a> serving Chicago and the North Shore, at home or outdoors, and my sessions start at $300.</p>

<p>I have photographed maternity sessions in River North, Skokie and Evanston. Those galleries are not on the site, so the photos and examples on this page come from in-home newborn sessions and an outdoor family session I photographed. A maternity session uses the same rooms, the same light and the same kind of clothes.</p>

<h2>When Should You Book a Maternity Session?</h2>

<h3>What is the best week for maternity photos?</h3>

<p>I plan maternity sessions between <strong>28 and 34 weeks.</strong> The American College of Obstetricians and Gynecologists puts the <a href="https://www.acog.org/womens-health/faqs/how-your-fetus-grows-during-pregnancy">start of the third trimester at 28 weeks</a>, so by then the bump is clearly a bump. I stop at 34 for comfort and for margin. Mayo Clinic's guide to the <a href="https://www.mayoclinic.org/healthy-lifestyle/pregnancy-week-by-week/in-depth/pregnancy/art-20046767">third trimester</a> lists backaches, shortness of breath, swelling and more trips to the bathroom. None of that makes an hour on your feet easier.</p>

<p>The margin matters because due dates are estimates. ACOG says <a href="https://www.acog.org/womens-health/faqs/how-your-fetus-grows-during-pregnancy">only about 1 in 20 women give birth on their due date</a>, and it counts a birth <a href="https://www.acog.org/womens-health/faqs/preterm-labor-and-birth">before 37 weeks as preterm</a>. A session at 32 weeks leaves room if the baby has other ideas. A session at 37 weeks does not.</p>

<p>Reach out around 20 weeks. That is early enough to hold a date and to pick the season on purpose.</p>

<h3>When to take maternity photos with twins, or after 34 weeks</h3>

<p>If you are expecting twins, I aim for 26 to 30 weeks. ACOG says <a href="https://www.acog.org/womens-health/faqs/multiple-pregnancy">more than half of all twins are born preterm</a>.</p>

<p>If you are past 34 weeks, don't count yourself out. We keep it short, mostly sitting, and at home.</p>

<h3>Which dates is that for my due date?</h3>

<p>Week 28 is 12 weeks before your due date, and week 34 is 6 weeks before it. On the North Shore, the season those six weeks fall in decides more than the week number does.</p>

<table>
<caption>Your session window, counted back from a 2027 due date</caption>
<thead><tr><th scope="col">Due date</th><th scope="col">Weeks 28 to 34</th><th scope="col">Sunset then, and what I would plan</th></tr></thead>
<tbody>
<tr><th scope="row">March 15</th><td>December 21 to February 1</td><td>4:20 to 5:05 pm. At home by your brightest window, late morning or midday.</td></tr>
<tr><th scope="row">June 15</th><td>March 23 to May 4</td><td>7:05 to 7:50 pm. Outdoors in the evening, with your living room as the backup for a cold day.</td></tr>
<tr><th scope="row">September 15</th><td>June 23 to August 4</td><td>8:05 to 8:30 pm. The soft light starts after 7 pm. Shade, water and a look at the heat forecast, or at home.</td></tr>
<tr><th scope="row">December 15</th><td>September 22 to November 3</td><td>6:50 pm sliding to 5:45 pm. Fall color outdoors, starting a little earlier each week.</td></tr>
</tbody>
</table>

<p>The weeks are counted back from a 40-week due date. Sunset times are calculated for Skokie on those dates and rounded to five minutes. An outdoor session starts about 75 minutes before sunset.</p>

<h2>Do I Need a Maternity Session If I'm Already Booking Newborn?</h2>

<p>You don't <em>need</em> one. A newborn session stands on its own. What the pair gives you is before and after in the same place: you by the nursery window at 32 weeks, and the baby in your arms at that window a few weeks later.</p>

<p>There is no bundle price. Each session uses my regular packages, and you pick the length for each. My <a href="/sessions/maternity-and-newborn-photography">maternity and newborn page</a> explains how I plan the two together.</p>

<p>Whichever you choose, give me your due date now. I plan newborn sessions for when the baby is 5 to 14 days old, and that is the date parents forget to hold.</p>

<h2>Where Do Maternity Sessions Take Place?</h2>

<p>Wherever you're most comfortable. I offer both outdoor and in-home sessions in Skokie, Evanston, Lincolnwood, Wilmette, and across Chicago's North Shore.</p>

<p><strong>In-home sessions</strong> happen by your brightest window, with the overhead lights off. To see what that looks like, look at the newborn sessions I photographed at home: the family on the bed at <a href="/gallery/newborn/cooper-family-welcome-baby-billie">an in-home newborn session in Skokie</a>, and the nursery glider on a floral rug at <a href="/gallery/newborn/sweet-baby-girl-newborn-skokie">another Skokie newborn session</a>. A maternity session at home uses those same spots a few weeks before the baby does. You also don't have to drive anywhere at 34 weeks.</p>

<p><strong>Outdoor sessions</strong> work in spring, summer and early fall. I pick places by three things: shade, a short walk, and somewhere to sit. I photographed <a href="/gallery/family/keay-nature-center-wilmette-family-session">a family session at Keay Nature Center in Wilmette</a> that shows the idea. Tall grasses, a pond, a wooden bridge and a tree canopy are all close together, so nobody walks far between photos. It was not a maternity session, but it is the kind of place I would choose at 32 weeks.</p>

<p>I talk people out of two outdoor plans in the third trimester: beaches with a long staircase down to the sand, and midday sessions in July. On heat, the CDC's guidance is that <a href="https://www.cdc.gov/heat-health/hcp/clinical-overview/heat-and-pregnant-women.html">heat can harm a pregnant woman's health in any trimester</a>. It suggests scheduling outdoor activity for the coolest part of the day and checking the HeatRisk forecast, and it says to take protective action when the level is orange or higher. So in summer I would start in the evening, in shade, and if the forecast is orange that day I would move us to your living room or to another evening.</p>

<p>If you are leaning toward outdoors, my guide to <a href="/blog/best-maternity-photo-locations-north-shore">outdoor maternity photo locations on the North Shore</a> goes through the beaches, gardens and quiet parks I suggest.</p>

<h2>What Should I Wear?</h2>

<p>One outfit, chosen for how it moves and how it feels when you sit. Here is what works, and why.</p>

<ul>
<li><strong>A long dress in one solid color.</strong> Flowing fabric moves in the wind, and a fitted ribbed dress shows your shape in profile. Either works. A pattern pulls the eye away from the bump.</li>
<li><strong>Soft, warm colors.</strong> Cream, soft pink, sage, tan. In direct sun, cream is easier to photograph than bright white. In shade, white is fine.</li>
<li><strong>Something you can sit and breathe in.</strong> We sit a lot: on a blanket, on the bed, on a bench. If you would tug at it, leave it home.</li>
<li><strong>Shoes your back likes.</strong> Mayo Clinic's advice for <a href="https://www.mayoclinic.org/healthy-lifestyle/pregnancy-week-by-week/in-depth/pregnancy/art-20046767">third trimester back pain</a> is low-heeled shoes with good arch support, not flats and not high heels. A long dress hides them anyway.</li>
<li><strong>Solids for your partner and kids.</strong> Neutrals that sit next to your dress, with one pattern in the group at most.</li>
<li><strong>A layer and a water bottle.</strong> For you, not for the photos.</li>
</ul>

<figure class="portrait"><img src="/photos/keay-nature-center-wilmette-family-session/09.jpg" alt="Mom in a white eyelet dress hugging her toddler son in a green park at Keay Nature Center in Wilmette" loading="lazy" /><figcaption>From a family session I photographed at Keay Nature Center in Wilmette. It is not a maternity session, but it shows the clothing advice: one light, solid dress against green.</figcaption></figure>

<p>That family is a good model for the group. The mom wore a white eyelet dress, the dad a white tee and the toddler a blue romper. The only pattern was the daughter's floral dress.</p>

<p>Please don't buy a gown for one evening. Start with what is in your closet. And don't bring three outfits to a 30 or 60 minute session, because every change comes out of the light. Classic and Full sessions include wardrobe guidance, so send me photos of two or three options and I will tell you which one I would pick.</p>

<h2>Should My Partner and Kids Be in the Photos?</h2>

<p>Yes, if you want them there. A maternity session is a family session with a belly in it. I plan a mix: you alone, the two of you, and everyone together.</p>

<p>With a toddler, the order matters. We take the family photos first, while they are curious about the camera. Then they go play with the other parent or a grandparent, and we take the quiet ones of you.</p>

<h2>What If I Don't Feel "Photo Ready"?</h2>

<p>I've been there myself. You might be tired. You might feel swollen. You might not love the way your body looks right now.</p>

<p>A few things help. Book for 30 to 32 weeks instead of the last possible week. Choose home over a park, so there is a couch and a bathroom ten steps away. And know that a lot of maternity photos are not full-length standing portraits. They are your hands on the bump, your profile by the window, your partner's arm around you, your toddler's ear against your belly.</p>

<p>If you are worn out on the day, we shorten it. A 30-minute session at home, mostly sitting, is a complete session.</p>

<h2>How Long Is a Maternity Session?</h2>

<p>Thirty, 60 or 90 minutes, depending on the package. For maternity I suggest the 60-minute Classic. It is long enough for one location and a few sit-down breaks without wearing you out. I work at your pace. If you need to sit, we sit. If you need water, we pause.</p>

<h2>How Much Does a Maternity Session Cost?</h2>

<p>Maternity sessions use my regular packages. The Mini is $300 for 30 minutes and 10+ edited images. The Classic is $425 for 60 minutes and 25+ images, and it is my most popular session. The Full is $550 for 90 minutes and 40+ images. Check my <a href="/sessions">sessions page</a> for all the details, and my <a href="/blog/maternity-photoshoot-cost-chicago">maternity photoshoot cost guide</a> if you are comparing prices around Chicago.</p>

<p>Your gallery is ready within 2 to 3 weeks, as a private online gallery with full print rights.</p>

<p>When you are ready, <a href="/contact">reach out</a> with your due date and a word on home or outdoors. I will count the weeks and suggest a date.</p>
    `,
  },
  {
    slug: "outdoor-family-photo-locations-north-shore-chicago",
    title: "The Best Outdoor Family Photo Locations on Chicago's North Shore",
    excerpt: "How I match a family to an outdoor photo location on Chicago's North Shore: where the light falls, how far little legs can walk, and the permit and parking rules at Keay Nature Center, Gillson Park, the Chicago Botanic Garden and the lakefront.",
    date: "2026-06-15",
    updated: "2026-12-13",
    category: "Locations",
    image: "/photos/north-shore-family-tall-grasses.jpg",
    imageAlt: "Parents sitting on a blanket with their toddler in front of tall green grasses",
    seoTitle: "Outdoor Family Photo Locations, North Shore | Tovy Photography",
    seoDescription: "Outdoor family photo locations on Chicago's North Shore, with the best light, permits and parking rules for each. Sessions start at $300.",
    layout: "guide",
    answer: "Pick a North Shore photo location by the light and by your children's ages. Lake Michigan faces east, so beaches get direct sun at sunrise and soft shade in the evening, while wooded parks like Keay Nature Center in Wilmette give even shade at almost any hour. Check the rules before you go: the Chicago Botanic Garden charges $250 for a photography permit, and Glencoe Beach is closed until May 2027.",
    takeaways: [
      "The sun rises over Lake Michigan and sets behind the land. A sun-over-the-water photo on the North Shore is a sunrise photo.",
      "With children under five, choose a small wooded park over a big view. Keay Nature Center in Wilmette has several backdrops a short walk apart.",
      "In July an evening session starts after 7 pm. If bedtime comes first, go at sunrise or start earlier in full shade.",
      "Permits vary widely: $250 at the Chicago Botanic Garden, $75 at Rosewood Beach, and $1,000 or more a day on the Northwestern campus.",
      "Evanston allows no photo shoots on its beaches or lakefront from Memorial Day through Labor Day.",
    ],
    review: { name: "Tal Schultz", excerpt: "Gabi is so patient and calm with the kids, which, in my opinion, can make or break a family photoshoot." },
    faqs: [
      {
        question: "What are the best outdoor family photo locations on Chicago's North Shore?",
        answer: "Keay Nature Center and Gillson Park in Wilmette, the Chicago Botanic Garden, the Winnetka lakefront, Rosewood Beach and Fort Sheridan in Highland Park are the ones I suggest most. Closer to Skokie, the Skokie Northshore Sculpture Park and the Evanston lakefront outside of summer work well for families who want to stay local.",
      },
      {
        question: "Where should we take family photos in Wilmette?",
        answer: "Gillson Park is the pick for beach, lawns and mature trees in one place, and Keay Nature Center is a quiet wooded option with trails and tall grasses. I photographed a family session at Keay Nature Center, and you can see it in my family gallery.",
      },
      {
        question: "Do you need a permit for family photos at the Chicago Botanic Garden?",
        answer: "Yes. The Chicago Botanic Garden requires a photography permit for posed sessions, including family portraits. The permit costs $250, is bought online in advance, and covers garden admission for the session and parking for two cars. If we choose the garden, I plan the permit with you ahead of time.",
      },
      {
        question: "Is Glencoe Beach open for family photos?",
        answer: "Not until May 2027. The Glencoe Park District says the beach, the lower access road and the stairs are closed for construction from September 8, 2026 to May 2027. Gillson Park in Wilmette is the nearest similar beach.",
      },
      {
        question: "What time of day is best for outdoor family photos?",
        answer: "Golden hour is best: the hour after sunrise or the 90 minutes before sunset. The light is soft and warm, and nobody has to squint. Bright overcast days also work well at almost any hour.",
      },
      {
        question: "Is there a travel fee for North Shore photo locations?",
        answer: "A $50 travel fee may apply. If you're curious, just ask! I am happy to check any spot you have in mind.",
      },
      {
        question: "How much does an outdoor family photo session cost?",
        answer: "My sessions start at $300 for a 30-minute Mini Session with 10+ edited images. The Classic Session is $425 for 60 minutes and 25+ images, and the Full Session is $550 for 90 minutes and 40+ images.",
      },
    ],
    content: `
<p>The best outdoor family photo locations on Chicago's North Shore are Keay Nature Center and Gillson Park in Wilmette, the Chicago Botanic Garden in Glencoe, the Winnetka lakefront, Rosewood Beach and Fort Sheridan in Highland Park, and, closer to Skokie, the Evanston lakefront and the Skokie Northshore Sculpture Park. I'm Gabi, a Skokie <a href="/sessions/family-photography">family photographer</a> serving the North Shore, and my outdoor family sessions start at $300.</p>

<p>That list is the easy part. Any of those places can give you photos you love or forty minutes of squinting, depending on the hour, the season and the ages of your children. And several of them have rules most location lists leave out: a permit that costs nearly as much as the session, a beach that bans photo shoots all summer, a parking lot that turns visitors away. This guide is how I match a family to a place, with each park's own rules linked so you can check them.</p>

<h2>Where should we take outdoor family photos on the North Shore?</h2>

<p>Choose a wooded park like Keay Nature Center for shade and room to play, the lakefront for open water and sky, and the Chicago Botanic Garden for variety in one place. If your children are under five, pick the smallest of the three. A place where the background changes every few steps matters more to a toddler's patience than a famous view.</p>

<table>
<caption>North Shore family photo locations compared</caption>
<thead><tr><th scope="col">Location</th><th scope="col">Best for</th><th scope="col">Know before you go</th></tr></thead>
<tbody>
<tr><th scope="row">Keay Nature Center, Wilmette</th><td>Babies and toddlers. Shade at almost any hour.</td><td>Wilmette Park District asks photographers for a Commercial Use Permit.</td></tr>
<tr><th scope="row">Gillson Park, Wilmette</th><td>Lake, lawn and old trees in one stop.</td><td>Same Wilmette permit. Non-residents pay to park in beach season. The main lot needs no pass from October 16 until the Friday before Memorial Day.</td></tr>
<tr><th scope="row">Chicago Botanic Garden, Glencoe</th><td>Grandparents, strollers, many looks in one session.</td><td>$250 photography permit, bought online in advance. Groups up to 20. No props, no outfit changes, no pets.</td></tr>
<tr><th scope="row">Glencoe Beach</th><td>Open sand and a wide horizon.</td><td>Closed for construction from September 8, 2026 to May 2027.</td></tr>
<tr><th scope="row">Winnetka lakefront</th><td>Bluffs and water views.</td><td>From May 15 to September 15, non-residents may not park in the Tower Road or Maple Street beach lots.</td></tr>
<tr><th scope="row">Rosewood Beach, Highland Park</th><td>A boardwalk beach with restrooms close by.</td><td>$75 photography permit, applied for 10 days ahead. Non-residents pay $12 a person for the beach in season, and lakefront parking is $15 an hour.</td></tr>
<tr><th scope="row">Evanston lakefront</th><td>Sunrise over the water, close to Skokie.</td><td>City permit for photo shoots, filed 15 days ahead. No shoots on the beach or lakefront from Memorial Day through Labor Day.</td></tr>
<tr><th scope="row">Skokie Northshore Sculpture Park</th><td>A quick weeknight session. Dogs welcome.</td><td>Free, open all year, leashed dogs allowed, fully accessible.</td></tr>
<tr><th scope="row">Fort Sheridan, Highland Park</th><td>Woods, open grass and a quiet lakefront.</td><td>Lake County Forest Preserves sets its own rules for professional photographers. I confirm them before we plan.</td></tr>
</tbody>
</table>

<p>These rules come from each park district's own pages, read on December 13, 2026, and linked in the sections below. Fees and dates change, so I check them again when we book.</p>

<h2>The lake faces east, and that decides your light</h2>

<p>On the North Shore, Lake Michigan is to the east. The sun rises over the water and sets behind the trees and houses, every day of the year. That one fact shapes your photos more than which beach you choose.</p>

<p>In the evening, a North Shore beach sits in soft, even shade, and the sky over the water turns pale pink and blue. It is gentle light and nobody squints. But the sun does not set into the lake behind you. If the picture in your head has a glowing sun low over the water, that is a sunrise photo here, and the alarm is part of the plan.</p>

<p>Wooded parks work differently. Under a canopy the light is filtered at almost any hour, so the time of day matters less and your children's mood matters more. That is why I send families with babies and toddlers to the trees first.</p>

<h2>What Makes a Great Outdoor Family Photo Location</h2>

<p>A great location gives us a few different scenes within a short walk, so we are not marching tired toddlers half a mile between shots. It has open shade or a tree line that filters the light, which keeps everyone from squinting. And it has a backdrop that feels like <em>you</em>, whether that is the drama of Lake Michigan or the texture of a tree-lined path.</p>

<p>I also ask three practical questions before I suggest a place. Where will the sun be at the hour your children are at their best? How far is the walk from the car, with whatever you are carrying? And what does the park ask of us: a permit, a parking pass, a season when it is closed?</p>

<h3>When does an evening session start?</h3>

<p>An evening session starts about 75 minutes before sunset, so the last photos land in the warmest light. On the North Shore that start time moves by more than four hours across the year.</p>

<table>
<caption>Sunset in Wilmette and when an evening session starts</caption>
<thead><tr><th scope="col">Mid-month</th><th scope="col">Sunset</th><th scope="col">A 60-minute session starts about</th></tr></thead>
<tbody>
<tr><th scope="row">January</th><td>4:45 pm</td><td>3:30 pm</td></tr>
<tr><th scope="row">April</th><td>7:30 pm</td><td>6:15 pm</td></tr>
<tr><th scope="row">July</th><td>8:25 pm</td><td>7:10 pm</td></tr>
<tr><th scope="row">October</th><td>6:10 pm</td><td>4:55 pm</td></tr>
</tbody>
</table>

<p>Sunset times are calculated for Wilmette on the 15th of each month and rounded to five minutes.</p>

<p>Look at July. The best evening light starts after seven. If bedtime in your house is 7:30, we have two choices: a sunrise session, or an earlier start in full shade at a wooded park. I would rather photograph a happy two-year-old at 5:30 in the shade than a tired one at 7:45 in better light. My guide to <a href="/blog/best-time-of-day-outdoor-family-photos">the best time of day for outdoor family photos</a> goes deeper on how that window shifts with the seasons.</p>

<h2>Winnetka and Wilmette: Classic North Shore Charm</h2>

<h3>Where should we take family photos in Wilmette?</h3>

<p>Keay Nature Center is my pick in Wilmette for families with young children, and Gillson Park is the pick if you want the lake, lawns and mature trees in one place.</p>

<p>I photographed a family of four at Keay, and it shows what I mean by a small place with many scenes. In one session we used the tall prairie grasses, the pond, a wooden bridge, a split rail fence and a low branch the big sister could swing from, all a short walk apart. The park district describes Keay as a nature park with <a href="https://wilmettepark.org/projects-planning/keay-nature-center-improvements/">winding paths, a pond and a waterfall feature</a>. You can see the whole session in my <a href="/gallery/family/keay-nature-center-wilmette-family-session">family gallery from Keay Nature Center in Wilmette</a>.</p>

<figure class="portrait"><img src="/photos/keay-nature-center-wilmette-family-session/18.jpg" alt="Mom and daughter walking hand in hand across a wooden bridge at Keay Nature Center in Wilmette" loading="lazy" /><figcaption>The wooden bridge at Keay Nature Center, from a family session I photographed there.</figcaption></figure>

<p>Gillson Park packs a lot into one place: sandy beach, grassy hills, mature trees, and quiet corners that feel tucked away even on a busy summer weekend. There is always somewhere shady for little ones to take a breather.</p>

<p>Wilmette Park District asks <a href="https://wilmettepark.org/parties-rentals-and-permits/">photographers running paid sessions to get a Commercial Use Permit</a> before the shoot, at Keay and at Gillson. Dogs must be on a leash in the park. From October 16 until the Friday before Memorial Day, <a href="https://wilmettepark.org/gillson-offseason-reminders/">the main beach lot needs no parking pass</a>, which makes fall the easy season at Gillson.</p>

<p><strong>Best light:</strong> At Keay, late afternoon, with the canopy as shade. At Gillson, evening golden hour on the lawns, or sunrise if you want sun on the water.</p>

<h3>Are Winnetka's lakefront parks good for family photos?</h3>

<p>Yes, Winnetka's lakefront parks suit families who want a classic look with water views, as long as you plan the parking.</p>

<p>Winnetka's lakefront parks sit on bluffs above the lake, with lawn at the top and sand below. The catch is practical. From May 15 to September 15, <a href="https://www.winpark.org/beaches-parks/beaches/beach-rules-parking-regulations/">non-residents may not park in the lots at Tower Road Beach or Maple Street Beach</a>. On Winnetka's beaches, dogs are allowed only at Centennial Dog Beach. If you live in Winnetka, this is simple. If you do not, I plan the walk with you or suggest the park above the beach.</p>

<p><strong>Best light:</strong> Morning on the sand, when the sun is over the water. In the evening the beach below the bluff is in shade, so I would start in the park at the top.</p>

<p>For newborn and maternity sessions in the village, my <a href="/locations/winnetka">Winnetka photographer page</a> has the details.</p>

<h2>Glencoe: Beach Drama Meets Garden Variety</h2>

<h3>Is Glencoe Beach a good place for family photos?</h3>

<p>Yes, Glencoe Beach is a good choice if you want Lake Michigan, open sand and a wide horizon behind your family, but it is closed for construction until May 2027.</p>

<p>The Glencoe Park District's <a href="https://glencoeparkdistrict.com/glencoe-beach-renovation">renovation page</a> says the beach, the lower access road and the stairs are closed from September 8, 2026 to May 2027. Until it reopens, Gillson Park in Wilmette gives a similar open-sand look a few miles south.</p>

<p><strong>Best light:</strong> Sunrise over the lake, when the beach is quiet. In the evening the sand is in soft shade with a pastel sky over the water.</p>

<h3>Can you take family photos at the Chicago Botanic Garden?</h3>

<p>Yes, with a photography permit bought in advance. The garden's <a href="https://www.chicagobotanic.org/photography">photography guidelines</a> require a permit for posed sessions, including family portraits, and the <a href="https://www.chicagobotanic.org/photography_permit">permit</a> costs $250. Northbrook families ask me about the garden often, and my <a href="/locations/northbrook">Northbrook page</a> lists the parks close to home that give a similar feel.</p>

<p>The permit covers garden admission for the session and parking for two cars. Groups may not be larger than 20 people. The garden does not allow props, furniture or clothing changes, and pets stay home. So this is the place for one outfit, no blanket setups, and a family that is happy to walk.</p>

<p>What you get for it is range. English gardens, birch groves, prairie grasses and the Japanese garden bridges mean one session can look like three. Nearly all of the garden is wheelchair accessible, which makes it my first suggestion when grandparents are coming or a stroller has to go everywhere we go.</p>

<p><strong>Best light:</strong> Golden hour for the warmest tones. The trees and garden rooms give open shade, so a bright overcast day works well here too. The garden's hours change by season, so we pick the date first and the hour second.</p>

<h2>Highland Park and Fort Sheridan: Quiet, Natural</h2>

<h3>Is Fort Sheridan good for family photos?</h3>

<p>Yes, Fort Sheridan is a great fit for families who want woods, open grass and a quiet stretch of lakefront without a polished garden look.</p>

<p>Fort Sheridan is a Lake County forest preserve, with wooded paths, open fields of grass and lake views that do not have the city skyline in the background. For families who want a relaxed, nature-forward feel, this is the one I suggest. The forest preserve district has its own rules for professional photographers, so I confirm them before we set a date.</p>

<p><strong>Best light:</strong> Evening golden hour. The wooded paths fall into shade before the open grass does, so we can start in the trees and finish in the open.</p>

<h3>Is Rosewood Beach good for family photos?</h3>

<p>Yes, Rosewood Beach in Highland Park is a good choice for a beach session with small children, because a boardwalk runs the length of the beach and restrooms are close.</p>

<p>The Park District of Highland Park requires a <a href="https://www.pdhp.org/picnic-park-permits/">photography permit for any professional session</a> in its parks and beaches. The daily fee is $75 and the application goes in 10 days before. From Memorial Day weekend, non-residents need a <a href="https://www.pdhp.org/rosewood-beach-passes/">daily beach pass at $12 a person</a>, free for children three and under, and <a href="https://www.pdhp.org/lakefront-parking-decals/">lakefront parking is $15 an hour</a>.</p>

<p>If you live in town, my <a href="/locations/highland-park">Highland Park family photographer page</a> covers Rosewood Beach, in-home newborn sessions and maternity spots.</p>

<p>Bringing your dog? Here is how to plan <a href="/blog/family-photos-with-dog">family photos with your dog</a>.</p>

<h2>Close to Home: Evanston, Skokie, and Lincolnwood</h2>

<h3>Where can we take outdoor family photos near Skokie and Evanston?</h3>

<p>The Skokie Northshore Sculpture Park, the grounds of the Skokie Public Library and the Evanston lakefront outside of summer are all good outdoor family photo locations within a short drive of Skokie.</p>

<p>You do not have to drive far. The <a href="https://sculpturepark.org/the-park/visit/">Skokie Northshore Sculpture Park</a> is free, open all year and fully accessible, and leashed dogs are welcome. It is full of texture and shapes children want to run toward, and it is close to home for families in <a href="/locations/skokie">Skokie</a> or <a href="/locations/lincolnwood">Lincolnwood</a> who would rather keep things low-key and local.</p>

<p>I photographed a family at the Skokie Public Library, inside the stacks and outside on the brick plaza and by the sculpture on the grounds. The library asks for permission before a professional session, so I arrange that first. You can see it in my <a href="/gallery/family/glickman-family-skokie-library">family gallery from the Skokie Public Library</a>.</p>

<figure><img src="/photos/glickman-family/05-family-walking-plaza.jpg" alt="Parents swinging their toddler between them on the brick plaza outside the Skokie Public Library" loading="lazy" /><figcaption>On the plaza outside the Skokie Public Library, from a family session I photographed there.</figcaption></figure>

<p>Evanston's lakefront is a short drive from Skokie, and the sun comes up over the water there. Two rules shape when we can use it. The city asks for a <a href="https://www.cityofevanston.org/business_detail_T7_R344.php">permit for photo shoots</a>, filed at least 15 days ahead, with a $50 application fee and a $100 permit fee. And from Memorial Day through Labor Day the city allows no productions on the beach or along the lakefront. So I plan Evanston lakefront sessions for fall, winter and spring.</p>

<p>The Northwestern campus is next door and often shows up on location lists. The university treats all photography other than news as commercial work, and its <a href="https://news.northwestern.edu/for-journalists/filming-photography">published fees for still photography</a> run $1,000 to $1,500 a day. I do not suggest it for family sessions.</p>

<p>These closer-to-home spots are also what I suggest for newborn families who would rather not travel far, or for anyone fitting a session into a busy weeknight. If you are newer to the area, my post on <a href="/blog/best-family-photo-locations-skokie-north-shore">spring family photo locations in Skokie &amp; the North Shore</a> goes deeper on some of them.</p>

<p><strong>Best light:</strong> Sunrise on the Evanston lakefront. Late afternoon into golden hour for the Sculpture Park and the library grounds.</p>

<p>Planning for autumn? My <a href="/blog/fall-family-photos-guide">fall family photoshoot guide</a> covers the wooded spots that hold their color longest and when to book.</p>

<h2>Which location fits your family?</h2>

<p>Here is how the choice usually goes. These are examples, not rules.</p>

<ul>
<li><strong>A baby and a toddler.</strong> Keay Nature Center or the Sculpture Park. Short walks, shade, and something new to look at every few steps. Start earlier than you think you need to.</li>
<li><strong>Children five and up who want to run.</strong> A beach at sunrise or the open grass at Fort Sheridan. Running photographs well when there is room for it.</li>
<li><strong>Three generations.</strong> The Chicago Botanic Garden, for the accessible paths, if the permit fits your budget. Gillson Park's lawns if it does not.</li>
<li><strong>A dog in the photos.</strong> The Sculpture Park or Gillson Park, on a leash. Not the Botanic Garden, and check a beach's dog rules before you count on it.</li>
<li><strong>A July session with an early bedtime.</strong> A wooded park at 5:30, or a beach at sunrise.</li>
<li><strong>A visit that cannot move if the weather turns.</strong> Plan the outdoor spot and keep your living room as the backup. Some of my favorite family photos happen at home.</li>
</ul>

<h2>How I Help You Choose the Right One</h2>

<p>You don't have to figure this out alone. When we plan your session, I take into account your kids' ages and nap schedules, the feel you're going for, the season, and even what you plan to wear, and then I match you with the location that suits all of it. I check the park's current rules and sort out the permit with you before the day, so nobody is turned around at a gate.</p>

<p>If you are expecting, I wrote a separate guide to <a href="/blog/best-maternity-photo-locations-north-shore">outdoor maternity photo locations on the North Shore</a>. If you're still deciding on outfits, my guide on <a href="/blog/what-to-wear-family-photo-session">what to wear for family photos</a> pairs well with picking your spot.</p>

<p>If you already have a place in mind, <a href="/contact">tell me which one</a> and I will check its rules and the light for your date.</p>
`,
  },
  {
    slug: "best-time-of-day-outdoor-family-photos",
    title: "The Best Time of Day for Outdoor Family Photos: A Chicago Photographer's Summer Guide",
    excerpt: "Sunrise, sunset and session start times for every month on the North Shore, and what I do about summer bedtimes, the November clock change, overcast days and a session that has to happen at noon.",
    date: "2026-07-03",
    updated: "2026-12-13",
    category: "Tips",
    image: "/photos/golden-hour-family-lakeside.jpg",
    imageAlt: "Family of six standing together by a lake at golden hour, the sun low behind a tree",
    showsPrices: true,
    seoTitle: "Best Time of Day for Outdoor Family Photos | Tovy Photography",
    seoDescription: "Wondering the best time of day for outdoor family photos? A Skokie photographer shares golden hour timing, summer tips, and North Shore session advice.",
    layout: "guide",
    answer: "The best time of day for outdoor family photos is the hour before sunset or the first hour after sunrise, when the sun is low. On Chicago's North Shore a 60-minute evening session starts about 75 minutes before sunset: around 3:05 pm in December and 7:15 pm in June. With a toddler in summer, choose early morning or late afternoon in full shade.",
    takeaways: [
      "Start a 60-minute evening session about 75 minutes before sunset, which on the North Shore is roughly 7:15 pm in mid-June, 4:55 pm in mid-October and 3:05 pm in mid-December.",
      "With a child under four in June or July, book 5:30 pm in full shade or an early morning, because evening golden hour runs from 7:15 to 8:15 pm.",
      "Daylight time ends on November 7, 2027 and sunset drops from about 5:40 pm to 4:35 pm overnight, so weekday after-school fall sessions belong in October.",
      "If your shadow is shorter than you are the light is hard on faces, which in mid-June lasts from about 9:35 am to 4:10 pm and from October to early March never happens.",
      "Gillson Park in Wilmette opens at 6 am and mid-June sunrise is 5:15 am, so a summer sunrise session there starts at 6:00.",
    ],
    bookingBefore: "When Early Morning Beats the Evening",
    review: { name: "Leah G.", excerpt: "With small kids, I expected it to feel a bit chaotic, but it was the complete opposite." },
    faqs: [
      {
        question: "What is the best time of day for outdoor family photos?",
        answer: "The hour or so before sunset, or the first hour after sunrise, when the sun is low and lights faces from the side. For a 60-minute evening session I plan to start about 75 minutes before sunset. On an overcast day almost any hour works.",
      },
      {
        question: "What is the best time of day to take pictures outside?",
        answer: "The hour before sunset or the first hour after sunrise. The sun is low then, so the light is soft and comes from the side, and nobody has to squint. That is true for any pictures taken outside, and a bright overcast day gives the same soft light at almost any hour.",
      },
      {
        question: "What time is golden hour for family photos in Chicago in summer?",
        answer: "From the middle of June to early July the sun sets at about 8:30 pm on the North Shore, so evening golden hour runs from roughly 7:15 to 8:15 pm. In mid-August sunset is about 7:50 pm and a session starts around 6:35. Morning golden hour begins at sunrise, about 5:15 am in mid-June.",
      },
      {
        question: "Is morning or evening better for family photos with a toddler?",
        answer: "In summer, morning or late afternoon. Evening golden hour in June and July starts after 7 pm, past many toddlers' bedtimes. I would choose a start around 5:30 pm in full shade at a wooded park, or an early morning between 6:00 and 7:30. From October to March the evening light comes early enough for most small children.",
      },
      {
        question: "Can you take family photos at noon?",
        answer: "Yes, with shade. At midday in summer the sun is about 70 degrees up and puts shadows in everyone's eyes, so I move the session into open shade, under a full tree canopy, or to the north side of a building. In December and January the sun stays low all day and midday works well.",
      },
      {
        question: "Are cloudy days good for outdoor family photos?",
        answer: "Yes. Cloud cover spreads the light evenly, so there are no hard shadows and nobody squints, at any hour. On a cloudy evening the light fades sooner, so I would start 20 to 30 minutes earlier than on a clear day.",
      },
      {
        question: "What time should fall family photos start in the Chicago area?",
        answer: "In mid-October sunset on the North Shore is about 6:10 pm, so an evening session starts near 4:55 pm. Daylight time ends on November 7, 2027. After that sunset is about 4:35 pm and a session starts around 3:20, which usually means a weekend.",
      },
      {
        question: "How much does an outdoor family photo session cost?",
        answer: "My sessions start at $300 for a 30-minute Mini Session with 10+ edited images. The Classic Session is $425 for 60 minutes and 25+ images, and the Full Session is $550 for 90 minutes and 40+ images.",
      },
    ],
    content: `
<p>The best time of day for outdoor family photos is the hour or so before sunset, or the first hour after sunrise, when the sun is low and the light comes from the side. On Chicago's North Shore that evening window starts at about 3:05 pm in December and 7:15 pm in June, so the right hour depends on the month and on when your children go to bed. I'm Gabi, a family photographer in Skokie, and my outdoor <a href="/sessions/family-photography">family sessions</a> start at $300.</p>

<p>Most advice stops at "book golden hour." That is fine until golden hour lands an hour after your toddler's bedtime, or the only free slot your family has is Saturday at noon. This guide has the times for every month and what I would do in each of those cases.</p>

<h2>Golden Hour Is the Best Time of Day for Outdoor Family Photos</h2>

<p>Golden hour is the stretch when the sun sits low in the sky: roughly the first hour after sunrise and the last hour or so before sunset. Low sun lights a face from the side, not from above. That matters more than the color. Overhead sun puts a shadow in each eye socket and under every nose, and it makes children squint. Low sun does neither.</p>

<p>For a 60-minute session I plan to start about 75 minutes before sunset. That puts the last photos in the warmest light and leaves fifteen minutes spare for a snack break or a shoe that will not go back on.</p>

<p>One local fact changes what golden hour looks like here. Lake Michigan is to the east, so the sun rises over the water and sets behind the land. An evening session at a North Shore beach is in soft shade with a pale sky over the lake. A sun sitting low over the water is a sunrise photo. My guide to <a href="/blog/outdoor-family-photo-locations-north-shore-chicago">outdoor family photo locations on the North Shore</a> goes through what that means at each beach and park.</p>

<h2>Sunrise, sunset and session start times, month by month</h2>

<p>Find your month. The last column is the one to plan around: sunset, and when a 60-minute evening session would begin.</p>

<table>
<caption>Sunrise, sunset and evening start times in Wilmette, 2027</caption>
<thead><tr><th scope="col">Mid-month</th><th scope="col">Sunrise</th><th scope="col">Sunset, and when we would start</th></tr></thead>
<tbody>
<tr><th scope="row">January</th><td>7:15 am</td><td>4:45 pm, start 3:30 pm</td></tr>
<tr><th scope="row">February</th><td>6:45 am</td><td>5:25 pm, start 4:10 pm</td></tr>
<tr><th scope="row">March</th><td>7:05 am</td><td>6:55 pm, start 5:40 pm</td></tr>
<tr><th scope="row">April</th><td>6:10 am</td><td>7:30 pm, start 6:15 pm</td></tr>
<tr><th scope="row">May</th><td>5:30 am</td><td>8:05 pm, start 6:50 pm</td></tr>
<tr><th scope="row">June</th><td>5:15 am</td><td>8:30 pm, start 7:15 pm</td></tr>
<tr><th scope="row">July</th><td>5:30 am</td><td>8:25 pm, start 7:10 pm</td></tr>
<tr><th scope="row">August</th><td>6:00 am</td><td>7:50 pm, start 6:35 pm</td></tr>
<tr><th scope="row">September</th><td>6:30 am</td><td>7:00 pm, start 5:45 pm</td></tr>
<tr><th scope="row">October</th><td>7:05 am</td><td>6:10 pm, start 4:55 pm</td></tr>
<tr><th scope="row">November</th><td>6:40 am</td><td>4:30 pm, start 3:15 pm</td></tr>
<tr><th scope="row">December</th><td>7:10 am</td><td>4:20 pm, start 3:05 pm</td></tr>
</tbody>
</table>

<p>Times are for Wilmette on the 15th of each month in 2027, calculated with the equations behind <a href="https://gml.noaa.gov/grad/solcalc/">NOAA's solar calculator</a> and rounded to five minutes. Daylight time runs from March 14 to November 7, 2027. Skokie, Evanston and Winnetka are within a minute or so of these.</p>

<p>Within a month the numbers keep moving. Between mid-March and mid-April sunset shifts by 35 minutes. So when you send me a date, I look up that exact day and give you a start time.</p>

<h2>How Chicago's Seasons Shift the Best Time of Day</h2>

<p>The evening start time moves by more than four hours between December and June. Three stretches of the year need the most planning.</p>

<h3>June and July: golden hour comes after bedtime</h3>

<p>From the middle of June to early July the sun sets at about 8:30 pm. An evening session runs from 7:15 to 8:15, and then you still have to drive home. Say bedtime in your house is 7:30. These are the three ways I would plan around it.</p>

<table>
<caption>A mid-June session when bedtime is 7:30</caption>
<thead><tr><th scope="col">Option</th><th scope="col">Clock time</th><th scope="col">The trade-off</th></tr></thead>
<tbody>
<tr><th scope="row">Evening golden hour</th><td>7:15 to 8:15 pm</td><td>The warmest light of the day. Your child finishes 45 minutes past bedtime, before the car ride.</td></tr>
<tr><th scope="row">Late afternoon in full shade</th><td>5:30 to 6:30 pm</td><td>Home in time for bed. The light is brighter and cooler in color than at 7:15, so we stay close to the trees.</td></tr>
<tr><th scope="row">Early morning</th><td>6:00 to 7:00 am</td><td>Low sun, and it is over the lake. Everyone has to be dressed and in the car before six.</td></tr>
</tbody>
</table>

<p>With a child under four I would choose the second row. A rested two-year-old in even shade gives me more to work with than a worn-out one in better light. If you do want the evening, move the nap later that day, feed everyone before we start, and bring pajamas for the ride home.</p>

<p>With children who are seven or eight and can stay up, take the evening. At that age the 7:15 start is worth it.</p>

<h3>November: the clock change takes an hour overnight</h3>

<p>Daylight time ends on Sunday, November 7, 2027. On Saturday the 6th the sun sets at about 5:40 pm, and an evening session starts around 4:25. On Sunday it sets at about 4:35, and the same session starts around 3:20.</p>

<p>If you want fall photos on a weekday after school or after work, book them for October, when a session starts between about 4:30 and 5:15 depending on the week. After the change, an evening session on a school day means pulling kids out early, so November sessions belong on weekends. My <a href="/blog/fall-family-photos-guide">fall family photoshoot guide</a> has more on picking the week.</p>

<p>The same thing happens in reverse in spring. On March 14, 2027 the clocks go forward and sunset jumps from about 5:55 pm to 6:55 pm in one day.</p>

<h3>December to February: midday works</h3>

<p>In the middle of December the sun never gets higher than about 25 degrees above the horizon, even at noon. That is as low as the June sun at a quarter to eight in the morning or six in the evening. So in winter I stop avoiding the middle of the day. A session at 11:00 am or 1:00 pm has low, sideways light, and it is the warmest part of a cold day.</p>

<p>In December and January an evening session starts between 3:05 and 3:30 pm. For families with school-age kids that is a weekend slot too.</p>

<h2>When Early Morning Beats the Evening</h2>

<p>Morning wins when your child is a morning person, when summer bedtimes rule out the evening, and when you want the sun over the lake. Sunrise light is the same low light as sunset, and the parks are quieter.</p>

<p>A true sunrise session in summer is earlier than most people picture. In mid-June the sun is up at 5:15 am. Parks have opening hours as well: <a href="https://wilmettepark.org/lakefront-gillson-park/">Gillson Park in Wilmette opens at 6 am</a>, according to the Wilmette Park District's page, read on December 13, 2026. At 6:00 in June the sun has been up for 45 minutes and is still very low. That is a good start time.</p>

<p>You do not have to be there at dawn for the morning to be worth it. At 7:30 am in mid-July the sun is as low as it is at about 6:25 in the evening. It is not golden hour, but it is far gentler than midday, and with some shade nearby it works well. By 9:30 the summer sun is high enough that I would move us under trees.</p>

<p>One rule to know before you set your heart on a sunrise beach session close to Skokie: the City of Evanston allows <a href="https://www.cityofevanston.org/business_detail_T7_R344.php">no photo shoots on its beaches or along its lakefront from Memorial Day through Labor Day</a>. In summer I would plan a lake sunrise for Wilmette or farther north, and keep Evanston's lakefront for fall, winter and spring.</p>

<h3>A Quick Note on Newborns</h3>

<p>Newborn sessions are the exception to all of this. I photograph those in your home, by a window, so sunset times do not come into it. The timing question for a newborn is how many days old the baby is, and I cover that in my guide on <a href="/blog/when-to-book-newborn-photos-what-to-expect">when to book a newborn session</a>.</p>

<h2>Why noon is hard, and what I do when noon is the only time</h2>

<p>In summer the sun is highest at about 12:50 pm, not at noon, because of daylight time. In mid-June it is 71 degrees up at that moment, most of the way to straight overhead. Light from that angle shadows the eyes, shines off foreheads and makes everyone squint.</p>

<p>You can check the light yourself with your shadow. If your shadow is shorter than you are, the sun is more than halfway up the sky and the light is hard on faces. In mid-June that is true from about 9:35 am to 4:10 pm. In mid-September it shrinks to about 11:05 am to 2:25 pm. From October to early March the sun never gets that high here.</p>

<p>I talk families out of a midday summer session in an open field or on a beach. But sometimes noon is the only hour that fits: a nap schedule, a flight, grandparents in town for one day. Then the session is about finding shade, and these are the places I look for.</p>

<ul>
<li><strong>Open shade.</strong> A spot that is shaded but faces a big patch of open sky, like the edge of a tree line or just inside a covered walkway. The sky lights your faces and the sun does not.</li>
<li><strong>The north side of a building.</strong> At midday the sun is in the south, so the north wall throws solid shade. This stops working on summer evenings, when the sun swings around to the northwest.</li>
<li><strong>Under trees with a full canopy.</strong> I look for solid shade, not the spotted kind. Small patches of sun coming through leaves land on cheeks and noses and are hard to fix later.</li>
</ul>

<p>At noon I also turn you so the sun is behind you, and I keep bright sand and pale concrete out of the background, because they come out as white glare. We will use less of the location than we would at seven in the evening. The photos can still be good.</p>

<figure class="portrait"><img src="/photos/keay-nature-center-wilmette-family-session/01.jpg" alt="Family of four cheek to cheek under a green tree canopy at Keay Nature Center in Wilmette in summer" loading="lazy" /><figcaption>Under the tree canopy at Keay Nature Center in Wilmette, from a summer family session I photographed there.</figcaption></figure>

<p>A wooded park is the easiest answer to a hard hour. Keay Nature Center in Wilmette has a canopy we can work under at almost any time of day, which is why I suggest it to families who cannot move their slot. The whole session is in my <a href="/gallery/family/keay-nature-center-wilmette-family-session">family gallery from Keay Nature Center</a>.</p>

<h2>What About Overcast Days?</h2>

<p>A gray forecast is not a reason to move your session. Cloud cover spreads the sunlight across the whole sky, so there are no hard shadows and nobody squints, at any hour. On a fully overcast day I would happily photograph a family at noon.</p>

<p>Two things change. The light fades sooner on a cloudy evening, so I would start 20 to 30 minutes earlier than the table says. And a flat gray sky looks like a blank white strip in a photo, so I frame with trees, grass or a wall behind you and leave the sky out.</p>

<p>The harder day is the mixed one, with sun going in and out of fast clouds. The light changes every minute. I plan that day as if it were fully sunny and treat each cloud as a bonus.</p>

<h2>So, When Should Your Family Book?</h2>

<p>Pick the date first and the hour second. These are starting points for common situations, not rules.</p>

<ul>
<li><strong>A baby or toddler, June to August.</strong> Late afternoon in full shade at a wooded park, around 5:30, or early morning between 6:00 and 7:30.</li>
<li><strong>School-age children in summer.</strong> Evening golden hour, starting between 6:35 and 7:15 depending on the month.</li>
<li><strong>Fall photos on a school day.</strong> October, starting between 4:30 and 5:15. From November 7 on, a weekend.</li>
<li><strong>Winter.</strong> Late morning or early afternoon on a weekend, or an evening start between 3:05 and 3:30.</li>
<li><strong>Noon is the only option.</strong> A wooded park, or a building with a shaded north side. Not a beach.</li>
<li><strong>The sun over Lake Michigan.</strong> Sunrise, at a beach where photo sessions are allowed that month.</li>
</ul>

<p>What you wear changes with the hour as well, since white behaves differently in shade and in full sun. I explain that in my guide on <a href="/blog/what-to-wear-family-photo-session">what to wear for family photos</a>.</p>

<p><a href="/contact">Tell me the date you have in mind</a>, your children's ages and when they nap and go to bed. I will look up sunrise and sunset for that day and send back a start time and a place that fits it.</p>
    `,
  },
  {
    slug: "engagement-photo-locations-north-shore-chicago",
    title: "The Best Places for Engagement Photos in Chicago and the North Shore",
    excerpt: "Where I suggest couples take engagement photos in Chicago and the North Shore, and what each place asks for: permits, fees, parking, and the two that do not allow outfit changes.",
    date: "2026-07-20",
    updated: "2026-12-13",
    category: "Locations",
    image: "/photos/engagement-ring-hands-reaching.jpg",
    imageAlt: "Engaged couple reaching for each other's hands, the engagement ring catching the light against dark green leaves",
    showsPrices: true,
    seoTitle: "Chicago Engagement Photo Locations | Tovy Photography",
    seoDescription: "The best places for engagement photos in Chicago and the North Shore, from Gillson Park to the Botanic Garden, with permit notes for each spot.",
    layout: "guide",
    topic: "engagement",
    answer: "For engagement photos in Chicago and the North Shore, I suggest Grosse Point Lighthouse and the Northwestern Lakefill in Evanston, Gillson Park in Wilmette, the Chicago Botanic Garden, Rosewood Beach in Highland Park and Garfield Park Conservatory in the city. Check the rules first. The Botanic Garden permit is $250 and allows no clothing changes, and every place on this list has its own permit rule.",
    takeaways: [
      "Lake Michigan is to the east, so sun on the water is a sunrise photo, and in the evening the beaches are in open shade while the lawns hold the warm light.",
      "Gillson Park opens at 6 am, so a sunrise session there works from about September through April, when the sun rises after 6.",
      "The Chicago Botanic Garden and the Baha'i House of Worship do not allow clothing changes on the property, so plan the dressier outfit for those stops and change in the car afterward.",
      "Permits range from a $45 application fee plus $45 an hour at Garfield Park Conservatory to $75 at Rosewood Beach and $250 at the Chicago Botanic Garden.",
      "The Northwestern Lakefill is a private campus. The university asks for permission in advance, and its published fee for still photography is $1,000 to $1,500 a day.",
    ],
    bookingBefore: "When Should You Schedule Your North Shore Engagement Session?",
    faqs: [
      {
        question: "What are the best places for engagement photos in Chicago?",
        answer: "Outside downtown, I suggest Grosse Point Lighthouse and the Northwestern Lakefill in Evanston, Gillson Park in Wilmette, the Chicago Botanic Garden in Glencoe and Rosewood Beach in Highland Park. In the city, Garfield Park Conservatory gives you greenery in any weather, and I photographed an engagement session there. Each one has its own permit rule, so check before you set a date.",
      },
      {
        question: "Do you need a permit for engagement photos at the Chicago Botanic Garden?",
        answer: "Yes. The Chicago Botanic Garden requires a photography permit for formal, posed photography, and engagements are on its list. The permit is $250, is bought online in advance, and includes garden admission for the session and parking for two cars. Props and clothing changes are not allowed.",
      },
      {
        question: "Do you need a permit for engagement photos at Garfield Park Conservatory?",
        answer: "Yes. The conservatory requires a Chicago Park District photo permit for engagement photos and does not issue permits on site. The park district lists a $45 application fee plus $45 per location, per hour, for non-commercial photography, and everyone in the group also needs an entry reservation.",
      },
      {
        question: "Can you take engagement photos at the Baha'i House of Worship?",
        answer: "Yes, but only in the outer gardens at the corner of Sheridan Road and Linden Avenue, first come, first served. Since October 17, 2024, formal photography is not allowed in the main gardens and photo permits are no longer required. Clothing changes and props are not permitted on the property, so we arrive dressed for that part of the session.",
      },
      {
        question: "Can we take engagement photos at Gillson Park in Wilmette?",
        answer: "Yes. The Wilmette Park District asks photographers running paid sessions, including engagement sessions, to get a Commercial Use Permit before the shoot, and I take care of that when we plan a session there. The park opens at 6 am.",
      },
      {
        question: "Can you take engagement photos at Grosse Point Lighthouse?",
        answer: "The lighthouse grounds and the beach beside them have separate rules. The Lighthouse Park District says engagements, weddings and other social events are not permitted on the lighthouse grounds, and commercial photography there needs a permit. On the City of Evanston beach beside it, no photo shoots are allowed from Memorial Day through Labor Day, and a city permit is needed the rest of the year. I confirm the rules with the district and the city before we book.",
      },
      {
        question: "How much does an engagement photo session cost?",
        answer: "My engagement sessions start at $300 for a 30-minute Mini Session with 10+ edited images. The Classic Session is $425 for 60 minutes and 25+ images, and the Full Session is $550 for 90 minutes and 40+ images.",
      },
    ],
    content: `
<p>The best places for engagement photos in Chicago, if you would rather skip the downtown crowds, are Grosse Point Lighthouse and the Northwestern Lakefill in Evanston, Gillson Park in Wilmette, the Chicago Botanic Garden in Glencoe, Rosewood Beach in Highland Park and, inside the city, Garfield Park Conservatory, where I photographed an engagement session. I'm Gabi, a Skokie <a href="/sessions/engagement-photography">engagement photographer</a> serving Chicago and the North Shore, and my sessions start at $300.</p>

<p>Every location here comes with its permit and parking rules, linked to the official page. For couples, the rule that matters most is often one a family never runs into: no outfit changes.</p>

<h2>What an engagement session needs that a family session does not</h2>

<p>I plan a couple's session differently from a family session, and the difference changes which location is right.</p>

<ul>
<li><strong>No bedtime.</strong> With children, naps set the clock. With two adults, the light sets it. Sunrise over the lake is possible, and so is the last half hour of the day.</li>
<li><strong>Two outfits.</strong> A casual look and a dressier one give you photos for the save-the-date and for the wall. Two places on this list do not allow clothing changes anywhere on the property, so the order of the stops matters.</li>
<li><strong>Some privacy.</strong> Being affectionate on cue is awkward enough without a soccer practice ten feet away. I look for a corner, a weekday or an early hour.</li>
<li><strong>Close-ups.</strong> A ring photo needs shade and a plain, dark background far more than it needs a view.</li>
<li><strong>Longer walks.</strong> Two adults in comfortable shoes can cover ground that a stroller cannot, so bigger places open up.</li>
<li><strong>A deadline.</strong> If the photos are for save-the-dates, plan the session at least two months before you need to send them.</li>
</ul>

<h2>Why Choose the North Shore for Your Engagement Photos?</h2>

<p>The first reason is the shoreline. It faces east with nothing in front of it, so from Evanston north the sun comes up straight out of Lake Michigan. You get sun on the water at sunrise, and soft open shade on the beach in the evening, once the sun has gone behind the land. If the photo in your head has the sun setting into the lake, that photo belongs to the Michigan side.</p>

<p>The second is variety over a short distance. A beach, a formal garden and a quiet lawn under old trees can all be within one session. My 90-minute Full Session has room for two locations, and Gillson Park and the Baha'i House of Worship are both in Wilmette.</p>

<p>It is not simpler than the city, though. Nearly every park district up here has a rule for photographers, and a few are stricter than Chicago's. Reading them is my part of the planning.</p>

<h2>Engagement Photo Locations, Town by Town</h2>

<p>Start with the rules, because they rule places in and out faster than the scenery does.</p>

<table>
<caption>Engagement photo locations and their rules</caption>
<thead><tr><th scope="col">Location</th><th scope="col">Good for</th><th scope="col">Know before you book</th></tr></thead>
<tbody>
<tr><th scope="row">Garfield Park Conservatory, Chicago</th><td>Greenery in any weather.</td><td>Chicago Park District permit: $45 application fee plus $45 an hour. Entry reservation for everyone. Closes at 5 pm most days.</td></tr>
<tr><th scope="row">Gillson Park, Wilmette</th><td>Beach, lawns and old trees in one stop.</td><td>Wilmette Commercial Use Permit. Park opens at 6 am. Main beach lot needs no pass from October 16 until the Friday before Memorial Day.</td></tr>
<tr><th scope="row">Baha'i House of Worship, Wilmette</th><td>The white dome behind you.</td><td>Engagement photos only in the outer gardens at Sheridan Road and Linden Avenue, first come, first served. No clothing changes, no props.</td></tr>
<tr><th scope="row">Chicago Botanic Garden, Glencoe</th><td>A dressed-up session in formal gardens.</td><td>$250 permit, bought online in advance. No props, no clothing changes. Rain or shine, no refunds.</td></tr>
<tr><th scope="row">Rosewood Beach, Highland Park</th><td>A boardwalk beach under wooded bluffs.</td><td>$75 photography permit, applied for 10 days ahead. Lakefront parking is $15 an hour without a decal.</td></tr>
<tr><th scope="row">Grosse Point Lighthouse, Evanston</th><td>The lighthouse, its gardens and the beach beside it.</td><td>The park district says engagements and other social events are not permitted on the grounds. No shoots on Evanston's beaches from Memorial Day through Labor Day.</td></tr>
<tr><th scope="row">Northwestern Lakefill, Evanston</th><td>The skyline on the horizon.</td><td>Private campus. Published fee for still photography is $1,000 to $1,500 a day.</td></tr>
<tr><th scope="row">Montrose Harbor, Chicago</th><td>The skyline, closer.</td><td>On the Chicago Park District's permit list. Same fees as the conservatory.</td></tr>
</tbody>
</table>

<p>These rules come from each place's own pages, read on December 13, 2026, and linked in the sections below. Fees and dates change, so I check them again when we book.</p>

<h3>Is Garfield Park Conservatory good for engagement photos?</h3>

<p>Yes, Garfield Park Conservatory is one of the best places for engagement photos inside Chicago, especially if you want greenery that does not depend on the weather.</p>

<p>This is the one location on this list where I can show you a full session. In the <a href="/gallery/milestone/garfield-park-conservatory-engagement">Garfield Park Conservatory engagement gallery</a> I photographed, the couple are on a bench surrounded by tropical plants, walking through the greenery, under hanging flowers and beside the indoor pond. The ring was photographed on a moss-covered stone.</p>

<figure class="portrait"><img src="/photos/garfield-park-conservatory-engagement/05.jpg" alt="Couple walking along a path through lush greenery at Garfield Park Conservatory during an engagement session" loading="lazy" /><figcaption>Walking through the greenery at Garfield Park Conservatory, from an engagement session I photographed there.</figcaption></figure>

<p><strong>Permit note:</strong> The <a href="https://garfieldconservatory.org/visit/photography-at-the-conservatory/">conservatory's photography page</a> requires a Chicago Park District photo permit for engagement photos, and permits are not issued on site. The park district's <a href="https://www.chicagoparkdistrict.com/filming-photography-permits">fee for non-commercial photography</a> is a $45 application fee plus $45 per location, per hour, and everyone in the group also needs an entry reservation. The building closes at 5 pm on most days, so this is afternoon light, not sunset. My write-up of that <a href="/blog/garfield-park-conservatory-engagement-photos-chicago">Garfield Park Conservatory engagement session</a> has the full checklist.</p>

<h3>Is Gillson Park in Wilmette good for engagement photos?</h3>

<p>Yes, Gillson Park is the all-in-one spot I suggest first on the North Shore, with a beach, lawns and mature trees inside one 60-acre park.</p>

<p>For a couple, that means two looks without getting back in the car. In the evening the lawns hold the warm light while the beach is in open shade under a pale sky. For sun on the water you need sunrise, and here the <a href="https://wilmettepark.org/lakefront-gillson-park/">park's hours</a> decide the season: Gillson opens at 6 am. From about September through April the sun rises after 6 and a sunrise session works. In June and July it is up before 5:30, and we would miss it.</p>

<p><strong>Permit note:</strong> The Wilmette Park District asks <a href="https://wilmettepark.org/parties-rentals-and-permits/">photographers running paid sessions to get a Commercial Use Permit</a> before the shoot, and its page names engagement sessions. I take care of it. From October 16 until the Friday before Memorial Day, the main beach lot needs no parking pass.</p>

<h3>Can you take engagement photos at the Baha'i House of Worship?</h3>

<p>Yes, but only in one part of the grounds, and only in the clothes you arrive in.</p>

<p>The House of Worship's <a href="https://www.bahai.us/bahai-temple-welcome/bahai-temple/photography-at-the-bahai-house-of-worship/">photography guidelines</a> changed on October 17, 2024. Formal, staged photography is no longer allowed in the main gardens, and photo permits are no longer required. Engagement shoots are allowed only in the outer gardens at the corner of Sheridan Road and Linden Avenue, first come, first served. Clothing changes are not permitted anywhere on the property, and the guidelines say the restrooms may not be used for them. Props, music and pets are out too.</p>

<p>So I plan it as ten minutes with the dome behind you, in the dressier outfit, at the start. Then we go on to Gillson Park, where you can change in the car.</p>

<h3>Do you need a permit for engagement photos at the Chicago Botanic Garden?</h3>

<p>Yes, the Chicago Botanic Garden in Glencoe asks for a photography permit in advance for posed sessions, and its <a href="https://www.chicagobotanic.org/photography">photography guidelines</a> list engagements by name.</p>

<p>The <a href="https://www.chicagobotanic.org/photography_permit">permit is $250</a> and is bought online before the day. It includes garden admission for the session and parking for two cars. The garden does not allow props, furniture or clothing changes. Permit reservations are rain or shine with no refunds, and there is no indoor option for photography if the weather turns.</p>

<p>What you get is range: 28 gardens and four natural areas, among them the Japanese garden with its arched bridge and the Waterfall Garden. It suits a couple who want to dress up once and walk. If two outfits matter to you, or your date cannot move for rain, I would choose somewhere else.</p>

<h3>Is Rosewood Beach in Highland Park good for engagement photos?</h3>

<p>Yes, Rosewood Beach is the pick for couples who want a beach with some structure to it.</p>

<p>The <a href="https://www.pdhp.org/rosewood-beach/">Park District of Highland Park</a> describes a beach set against wooded bluffs, with a boardwalk that runs its whole length. A boardwalk gives a couple somewhere to walk that is not soft sand, and it gives me a line to compose along. Like every beach on this shore, it faces east: sun on the water in the morning, shade in the evening.</p>

<p><strong>Permit note:</strong> The district requires a <a href="https://www.pdhp.org/picnic-park-permits/">photography permit for any professional session</a> in its parks and beaches. The daily fee is $75, and the application goes in 10 days ahead. Without a parking decal, <a href="https://www.pdhp.org/lakefront-parking-decals/">lakefront parking is $15 an hour</a>. During the swimming season, which starts Memorial Day weekend, non-residents also need a <a href="https://www.pdhp.org/rosewood-beach-passes/">daily beach pass at $12 a person</a>.</p>

<h3>Is Grosse Point Lighthouse in Evanston a good place for engagement photos?</h3>

<p>Yes, Grosse Point Lighthouse and Lighthouse Beach are one of the most romantic engagement photo spots near Chicago.</p>

<p>This is the spot I suggest when couples tell me they want something that feels romantic and timeless. The lighthouse itself gives you that classic, storybook backdrop, and the surrounding gardens bloom beautifully from late spring through early fall. Walk five minutes and you're on the beach with open water behind you. I like to time sessions here for the last 90 minutes before sunset, when the light turns the sand and the lighthouse brick a warm honey color.</p>

<p><strong>Permit note:</strong> The lighthouse grounds are cared for by the Lighthouse Park District. Its <a href="https://www.grossepointlighthouse.net/visitor-information.html">visitor information page</a> says that engagements, weddings and other social events are not permitted on the grounds, and that commercial photography on the grounds needs a permit. Lighthouse Beach, beside it, is a City of Evanston beach. The city allows <a href="https://www.cityofevanston.org/business_detail_T7_R344.php">no productions on its beaches or lakefront from Memorial Day through Labor Day</a>, and the rest of the year it asks for a photo shoot permit filed at least 15 days ahead, with a $50 application fee and a $100 permit fee. I confirm the rules with the district and the city before we book.</p>

<h3>Where can you get the Chicago skyline in engagement photos without going downtown?</h3>

<p>The Northwestern University Lakefill in Evanston is the place to go for the skyline without the downtown crowds.</p>

<p>The Lakefill is one of the only places in the suburbs where you can get the downtown Chicago skyline in your photos. It sits far enough south along the lake that the city appears right on the horizon. So if you want that skyline without actually going downtown, this is my go-to. Bonus: the campus itself has stone archways and ivy that photograph beautifully, especially in autumn.</p>

<p><strong>Permit note:</strong> Northwestern is a private campus. The university's <a href="https://news.northwestern.edu/for-journalists/filming-photography">filming and photography policy</a> treats all photography other than news as commercial work, requires permission in advance, and lists fees for still photography of $1,000 to $1,500 a day. I check with the university ahead of a session there.</p>

<p>Another way to get the skyline is to go toward it without going all the way downtown. The Chicago Park District's permit list includes a location it calls "Montrose Harbor Dr. Skyline View," on the lakefront north of downtown. It falls under the same non-commercial permit as the conservatory. I have not photographed a session there, so I would walk it before your date.</p>

<h3>Where can you take engagement photos in a town setting instead of a beach?</h3>

<p>Your own downtown, or the one where you had your first date. Downtown Highland Park and the Ravinia District are two I would suggest to couples who live north.</p>

<p>A coffee shop, a bookstore window and the front steps of your building make photos that look like a Saturday the two of you spent together. Towns have rules for photo shoots too, as Evanston's permit shows, so I check with the village or city before we pick a block.</p>

<p>Planning a proposal at one of these spots first? My <a href="/sessions/proposal-photography">proposal photography</a> page explains how I stay hidden until the yes, then turn the moment into a short portrait session. If you are still choosing the spot, I wrote a guide to the <a href="/blog/best-places-to-propose-in-chicago">best places to propose in Chicago</a>.</p>

<h2>When Should You Schedule Your North Shore Engagement Session?</h2>

<p>Think about the light first and the outfit second. I start an evening session about 90 minutes before sunset. A sunrise session starts at sunrise. Both move a long way over the year.</p>

<table>
<caption>Sunrise and evening start times on the North Shore</caption>
<thead><tr><th scope="col">Mid-month</th><th scope="col">Sunrise</th><th scope="col">An evening session starts about</th></tr></thead>
<tbody>
<tr><th scope="row">January</th><td>7:15 am</td><td>3:15 pm</td></tr>
<tr><th scope="row">April</th><td>6:10 am</td><td>6:00 pm</td></tr>
<tr><th scope="row">July</th><td>5:25 am</td><td>6:55 pm</td></tr>
<tr><th scope="row">October</th><td>7:00 am</td><td>4:40 pm</td></tr>
</tbody>
</table>

<p>Times are calculated for Wilmette on the 15th of each month and rounded to five minutes. The evening start is 90 minutes before sunset.</p>

<p>October is the month I would point a couple to for sunrise on the beach. Seven o'clock is a reasonable hour, Gillson's main lot needs no parking pass after October 16, and Evanston's summer ban on lakefront shoots has ended. July is the easy month for evenings: a 6:55 start is hard on toddlers and no trouble at all for two adults. Midday works at the conservatory or under trees. On open sand it means hard shadows and squinting. My guide to <a href="/blog/best-time-of-day-outdoor-family-photos">the best time of day for outdoor photos</a> goes deeper on that.</p>

<p>Then count back from the paperwork. Conservatory reservations open 30 days ahead, Evanston wants 15 days, Highland Park wants 10. I suggest booking me two to four weeks ahead for most of the year and earlier for fall.</p>

<h2>A Few Tips Before Your Session</h2>

<ul>
<li><strong>Wear the shoes you can walk in.</strong> Sand, grass and wet greenhouse paths are all on this list. Carry the other pair.</li>
<li><strong>Decide where the second outfit goes on.</strong> Not at the Botanic Garden and not at the Baha'i House of Worship. At most parks the changing room is your car, so a look that changes with one layer is easier than a full change.</li>
<li><strong>Clean the ring that morning.</strong> Close-ups show everything.</li>
<li><strong>Ask before you bring flowers or a sign.</strong> The Botanic Garden does not allow props. The couple I photographed at the conservatory carried a bouquet, and it is in several of their photos.</li>
<li><strong>Leave ten minutes with nothing planned.</strong> I give prompts, not poses, and the photographs come from what happens right after one.</li>
</ul>

<p>Tell me your date, the town you live in, and whether you picture water, gardens or a glass roof. I will tell you which of these places fits and what its permit needs. You can <a href="/contact">get in touch here</a>.</p>
    `,
  },
];

export function getAllPosts(): BlogPost[] {
  return blogPosts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getPostsByCategory(category: string): BlogPost[] {
  return getAllPosts().filter((p) => p.category === category);
}

export function getAllCategories(): string[] {
  return [...new Set(blogPosts.map((p) => p.category))];
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr + "T12:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
