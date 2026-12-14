// Client reviews shown on /testimonials and quoted in articles. Every quote is the client's own
// words, copied exactly; never edit one or add one that a client did not write.
export interface Testimonial {
  quote: string;
  name: string;
  location: string;
  session: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Our experience was truly amazing from start to finish. With small kids, I expected it to feel a bit chaotic, but it was the complete opposite. Gabi was incredibly patient, engaging, and knew exactly how to capture genuine moments. The photos turned out stunning — natural, joyful, and better than we could have imagined.",
    name: "Leah G.",
    location: "Skokie, IL",
    session: "Family Session",
  },
  {
    quote:
      "We had such an amazing experience working with Gabi for our family photos. She is incredibly artistic and has this special ability to capture genuine, joyful moments you didn't even realize were happening in real time. Looking through our gallery truly felt like reliving the day from the best possible perspective. Gabi is so patient and calm with the kids, which, in my opinion, can make or break a family photoshoot. At one point, our baby had a full blowout and needed a complete outfit change. Gabi didn't miss a beat. She kept everything relaxed and seamlessly shifted her focus to capturing the sweetest photos of our toddler. What really stood out is how she found the happiness within the chaos and made the entire experience, which is oftentimes stressful, genuinely enjoyable. Don't think twice — she's the best!",
    name: "Tal Schultz",
    location: "Chicago, IL",
    session: "Family Session",
  },
  {
    quote:
      "We had such an amazing experience with Gabi for our family photoshoot! From the moment she arrived, she made all of us\u2014especially my kids\u2014feel completely comfortable and at ease. She came so well prepared and even brought snacks for the kids, which made a huge difference in keeping everyone happy and engaged throughout the shoot. Gabi was incredibly patient and wonderful with the kids, managing to keep their attention and capture genuine smiles for much longer than I expected. The fact that the session took place in our home made everything feel even more relaxed and natural, and we loved that we didn\u2019t have to do any prep beforehand. I was also so impressed with how quickly we received our photos. When we got them, I was honestly blown away\u2014they were absolutely stunning. Gabi truly captured real, beautiful moments and emotions that we\u2019ll treasure forever. We couldn\u2019t be happier with the entire experience and would definitely use her again. Highly, highly recommend!",
    name: "Dena N.",
    location: "Skokie, IL",
    session: "In-Home Family Session",
  },
  {
    quote:
      "Gabi was amazing with our family. My kids are shy, but they were completely ok with taking photographs and doing all different poses and locations during our session \u2014 Gabi is great with kids and made them comfortable. She is fun to work with in that she comes with unique ideas of her own to showcase your family\u2019s character, but she\u2019s also open to any suggestions and modifications to the plan you might want. While we were excited to get our photos back because we looked at previews on her camera, we had no idea how much better they would look with her editing enhancements. We were blown away by the result and have multiple photos from our session enlarged throughout our home! Thank you Gabi for such amazing memories for our family!",
    name: "Abbie C.",
    location: "Skokie, IL",
    session: "Family Session",
  },
];
