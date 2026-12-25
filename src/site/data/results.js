// What the Results section on the Founders page shows. Logos are white PNGs in public/results.
export const summary = "100+ companies from 26\u00a0batches, with over $300M raised.";

export const logos = [
  {
    label: "Backed by",
    more: true, // ends the list with "and more"
    items: [
      { name: "Y Combinator", logo: "ycombinator.png", width: 96 },
      { name: "Andreessen Horowitz", logo: "a16z.png", width: 77 },
      { name: "Accel", logo: "accel.png", width: 72 },
      { name: "Conviction", logo: "conviction.png", width: 98 },
      { name: "Greylock", logo: "greylock.png", width: 118 },
      { name: "Khosla Ventures", logo: "khosla.png", width: 108 },
      { name: "Lightspeed", logo: "lightspeed.png", width: 97 },
      { name: "Kleiner Perkins", logo: "kpcb.png", width: 93 },
      { name: "Gradient", logo: "gradient.png", width: 104 },
      { name: "Pear VC", logo: "pear.png", width: 46 },
      { name: "Floodgate", logo: "floodgate.png", width: 80 },
      { name: "Spark Capital", logo: "spark.png", width: 70 },
      { name: "Abstract", logo: "abstract.png", width: 84 },
      { name: "SV Angel", logo: "svangel.png", width: 58 },
      { name: "DCM", logo: "dcm.png", width: 36 },
    ],
  },
  {
    label: "Acquired by",
    items: [
      { name: "Coinbase", logo: "coinbase.png", width: 93 },
      { name: "Discord", logo: "discord.png", width: 99 },
      { name: "Opendoor", logo: "opendoor.png", width: 90 },
    ],
  },
  {
    label: "Founders named",
    items: [
      { name: "Thiel Fellows", logo: "thiel.png", width: 82 },
      { name: "Forbes 30 Under 30", logo: "forbes.png", width: 79 },
    ],
  },
];

// Articles about Free Ventures, its founders and its companies. Logos are white PNGs in public/press.
export const press = [
  { name: "Wired", logo: "wired.png", width: 110, url: "https://www.wired.com/story/the-college-kids-doing-what-twitter-wont/" },
  { name: "TechCrunch", logo: "tc.png", width: 46, url: "https://techcrunch.com/2016/04/18/meet-vc-jeremy-fiance-uc-berkeleys-24-year-old-superconnector/" },
  { name: "HuffPost", logo: "huffpost.png", width: 180, url: "https://www.huffingtonpost.com/rawan-abushaban/wildfire-app-alerts-users_b_9287408.html" },
  { name: "Forbes", logo: "forbes.png", width: 88, url: "https://www.forbes.com/pictures/lmh45edlmk/30-under-30-education/" },
  { name: "Mic", logo: "mic.png", width: 62, url: "https://www.mic.com/articles/112886/a-pair-of-entrepreneurs-want-to-make-sure-every-woman-gets-the-pleasure-she-deserves" },
  { name: "Medium", logo: "medium.png", width: 114, url: "https://medium.com/@robhat/identifying-propaganda-bots-on-twitter-5240e7cb81a9" },
  { name: "Recode", logo: "recode.png", width: 92, url: "https://www.vox.com/2015/5/7/11562380/searching-for-the-next-stanford-silicon-valley-turns-its-eyes-to" },
];

// What founders say, in the row under "Backed by" on the Founders page.
export const testimonials = [
  { name: "Kai", company: "Loggicat", quote: "Free Ventures has been 10-100x better than other accelerators I’ve been a part of." },
  { name: "Noah", company: "Oki", quote: "Oki was just an idea, and we managed to build a product with the support of point people who are constantly checking and pushing us to move forward." },
  { name: "Mokshith", company: "Placeware", quote: "The point person structure makes them stand out because of the focus on helping founders." },
  { name: "Pedro", company: "Sportvue", quote: "This is worth the time and that’s the best thing I can say." },
  { name: "Jared", company: "Polyture", quote: "It wasn’t until the batch that I understood the core competencies of the platform." },
  { name: "Rishma", company: "BlossomVR", quote: "It was super helpful and interesting to get opinions of people not familiar with VR in mentor sessions." },
  { name: "Ibrahim", company: "Blackbook", quote: "The curriculum introduced us to startup terminology and ideation, financing, hiring." },
];
