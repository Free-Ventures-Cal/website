// Every batch, newest first. "tag" (such as an accelerator) and "url" are optional. For an exit,
// add acquired: ["Buyer", year] and the company also shows under Exits. For a big raise, add
// raised: the total in millions of dollars, rounded down, and it also shows under Top raises.
export const batches = [
  {
    name: "Fall 2026",
    companies: [
      { name: "Axiome", line: "AI that finds ship engine faults early and lines up the repair.", tag: "a16z speedrun", url: "https://www.withaxiome.com/" },
      { name: "Ctrl Tower", line: "Monitors AI agents and blocks risky actions as they happen.", url: "https://www.ctrltower.org/" },
      { name: "Markout", line: "Predicts the time and computing power each chip-design job needs.", tag: "PearX Winter 2027", url: "https://markout.ai/" },
      { name: "Robinline", line: "AI staff that answer calls, book jobs and take payments for cleaning companies.", url: "https://www.robinline.com/" },
      { name: "Tollens", line: "Pays scientists for unpublished lab results that AI can learn from.", tag: "YC Winter 2027", url: "https://tollens.si/" },
    ],
  },
  {
    name: "Spring 2026",
    companies: [
      { name: "CentralComs", line: "Fills rental vacancies faster by automating leasing from lead to signed tenant.", tag: "YC Spring 2026", url: "https://centralcoms.com/waitlist" },
      { name: "Humanbased", line: "A portable device that guides blind and low-vision people with haptics.", url: "https://humanbased.notion.site/acimo" },
      { name: "prbe.ai", line: "An AI agent that debugs inside a customer’s own environment.", tag: "YC Spring 2026" },
      { name: "Regal", line: "AI-native legal records, starting with depositions." },
    ],
  },
  {
    name: "Fall 2025",
    companies: [
      { name: "Entropica", line: "Machine learning that cuts the heat cost of carbon capture.", tag: "YC Summer 2026" },
      { name: "Hexara", line: "Turns raw designs into simulation-ready geometry." },
      { name: "Glauconova Labs", line: "Eyeglasses that monitor eye pressure for glaucoma care." },
      { name: "Solace", line: "An emotionally intelligent AI companion.", url: "https://solacelaunch.com/" },
    ],
  },
  {
    name: "Spring 2025",
    companies: [
      { name: "ClaraTear", line: "15-minute cardiovascular tests from tears." },
      { name: "Fashion Week", line: "A marketplace for emerging designer brands.", url: "https://www.artemismarketplace.net/" },
      { name: "Posana", line: "Clean, flavorful protein.", url: "https://eatposana.com/" },
      { name: "Staging Sphere", line: "AI staging for real estate photos, ready in minutes.", url: "https://Stagingsphere.com" },
      { name: "StudyKit", line: "Turns notes and lectures into bite-sized daily lessons.", url: "https://studykit.app/" },
    ],
  },
  {
    name: "Fall 2024",
    companies: [
      { name: "Caravan", line: "A shared GPU network for cheaper, faster machine learning.", url: "https://thecaravan.cloud" },
      { name: "GekoDB", line: "An open-source graph database for AI applications." },
      { name: "Morphic", line: "An AI assistant that writes SwiftUI code.", url: "https://www.morphic-app.com/" },
      { name: "Sparkd", line: "EV charging built into parking meters." },
    ],
  },
  {
    name: "Spring 2024",
    companies: [
      { name: "Dura", line: "A concussion recovery app with personalized recommendations." },
      { name: "Hollia", line: "Analytics that help companies understand their in-person customers.", url: "https://hollia.fr/" },
      { name: "Nomadic Drones", line: "Autonomous drone inspections that spot risks early.", url: "https://www.nomadicdrone.com/" },
      { name: "Trace AI", line: "Helps companies find and fill government contracts." },
    ],
  },
  {
    name: "Fall 2023",
    companies: [
      { name: "ChargeNest", line: "Overnight reservations for public EV chargers.", url: "https://chargenest.co" },
      { name: "Fluyo", line: "A self-monitoring tool for women’s intimate health.", url: "https://fluyo.tilda.ws/" },
      { name: "Materri", line: "Materials intelligence for footwear teams.", url: "https://www.materri.com/" },
      { name: "Watney Robotics", line: "Robots that do the physical work inside AI data centers.", raised: 100, url: "https://watney.com/" },
    ],
  },
  {
    name: "Spring 2023",
    companies: [
      { name: "Rocetta", line: "A simpler dashboard for building in the cloud.", url: "https://rocetta.com" },
      { name: "Decoditive", line: "AI that predicts marketing results in seconds.", url: "https://www.decoditive.com" },
      { name: "Mindly", line: "Helps providers monitor neurological conditions.", url: "https://mindly-dev.web.app/login" },
      { name: "Cartesan", line: "3D restaurant menus made from photos.", url: "https://www.cartesan.app" },
      { name: "EduBeyond", line: "AI learning software for underserved communities.", url: "https://www.edubeyond.org" },
    ],
  },
  {
    name: "Fall 2022",
    companies: [
      { name: "Merge", line: "Free, real-time payments for small businesses.", url: "https://www.joinmerge.io" },
      { name: "Melody", line: "A nicotine-free device that helps people quit vaping.", url: "https://trymelody.com/" },
      { name: "Markit AI", line: "Predicts how customers will respond to marketing campaigns.", url: "https://www.markit.ai/" },
      { name: "Januso", line: "Turns one piece of content into many social posts.", url: "https://www.januso.vercel.app/" },
    ],
  },
  {
    name: "Spring 2022",
    companies: [
      { name: "Plots", line: "A social platform for hosting and finding nightlife events.", url: "https://www.plots.events/" },
      { name: "Iflur", line: "Flooring that generates clean energy from footsteps.", url: "https://iflur.com/" },
      { name: "Outwork", line: "Analytics for small and medium-sized manufacturers.", url: "https://www.outworkautomation.com/" },
      { name: "Kaltu", line: "Buy now, pay later for B2B last-mile delivery.", url: "https://www.getkaltu.com/" },
    ],
  },
  {
    name: "Fall 2021",
    companies: [
      { name: "NovaXS Biotech", line: "Smart medical devices for drug delivery.", url: "https://www.novaxs.co/" },
      { name: "Rimble", line: "Machine learning infrastructure for esports.", url: "https://rimble.io/" },
      { name: "Gustant", line: "Buy local food directly from producers.", url: "https://www.gustant.fr" },
    ],
  },
  {
    name: "Spring 2021",
    companies: [
      { name: "The Sipher Company", line: "Ties customer behavior to product satisfaction.", url: "https://www.thesiphercompany.com/" },
      { name: "BlossomVR", line: "Virtual reality and biofeedback to ease anxiety and stress.", url: "https://blossomvr.com/" },
      { name: "Loggicat", line: "Finds sensitive data leaking into logs and code.", url: "https://www.loggicat.com/" },
      { name: "Sportvue", line: "A training aid that teaches hockey players to keep their heads up.", url: "https://sportvue.co/" },
      { name: "Shopt", line: "Local resale through smart lockers.", url: "https://www.shoptnow.com/" },
      { name: "Blackbook", line: "An education platform built to empower Black students.", url: "https://www.blackbooku.com/" },
    ],
  },
  {
    name: "Fall 2020",
    companies: [
      { name: "KovaDx", line: "Diagnostics for sickle cell disease, malaria and blood cancers.", url: "https://www.kovadx.com/" },
      { name: "DeWaste", line: "Computer vision that tracks restaurant food waste.", url: "https://de-waste.com/" },
      { name: "Placeware", line: "Foot traffic analytics for brick-and-mortar businesses.", url: "https://placeware.io/auth/register" },
    ],
  },
  {
    name: "Spring 2020",
    companies: [
      { name: "Healthpoint", line: "Billing and practice tools for therapists.", url: "https://usehealthpoint.com/" },
      { name: "Musa", line: "Connects artists with unconventional venues.", url: "https://www.musaexhibition.com/" },
      { name: "Myntor", line: "Problem-based online courses for students.", url: "http://myntor.io/" },
      { name: "Oki", line: "A soundproof work booth for open offices." },
      { name: "Polyture", line: "Fast, flexible data exploration and analytics.", url: "https://www.polyture.com/" },
    ],
  },
  {
    name: "Fall 2019",
    companies: [
      { name: "Biosense", line: "Wireless activity tracking for animal research.", url: "https://www.biosense.ai/" },
      { name: "Turing Certs", line: "Tamper-proof certificates for schools, employers and job seekers.", url: "https://certs.turingchain.tech/" },
      { name: "Flipout", line: "Free sports predictions against friends, with real rewards.", url: "https://www.flipout.io/" },
      { name: "Beyond Vision", line: "Sharper object detection for infrared and thermal cameras.", url: "https://beyondvision.ai/home" },
    ],
  },
  {
    name: "Spring 2019",
    companies: [
      { name: "Orbit", line: "Turns spreadsheets into mobile apps for organizations.", url: "https://getorbit.app/" },
      { name: "Skindex", line: "Finds skincare that suits your skin.", url: "https://www.skindex.ai" },
      { name: "WorknGo", line: "Quick, on-demand jobs for students at local businesses." },
      { name: "Simplata", line: "Turns datasets into interactive graphs.", tag: "YC Winter 2020", url: "https://www.simplata.io" },
      { name: "CertifiedRecs", line: "Verified private references for recruiting.", url: "https://certifiedrecs.com/" },
    ],
  },
  {
    name: "Fall 2018",
    companies: [
      { name: "Atlas Mental Health", line: "A mental health support network for K-12 communities.", url: "https://www.atlasmh.com/" },
      { name: "Fourthstate Labs", line: "Faster, cheaper blockchain transactions with Plasma." },
      { name: "COBA", line: "A solid coffee bar made from whole coffee beans.", tag: "Kickstarter", url: "https://www.coba.coffee/" },
      { name: "Escape Technologies", line: "Optics for lightweight augmented reality headsets." },
      { name: "Pit Vidura", line: "Safe, affordable sanitation for dense urban neighborhoods.", url: "https://www.pitvidura.com/" },
    ],
  },
  {
    name: "Spring 2018",
    companies: [
      { name: "Gainful", line: "Personalized protein powder, delivered.", tag: "YC Winter 2018", raised: 7.5 },
      { name: "RoBhat Labs", line: "Machine learning that fights misinformation.", url: "https://www.robhat.com/" },
      { name: "Madtech Labs", line: "Hybrid powertrains for commercial transportation." },
      { name: "Coverstar", line: "A social app for making K-pop music videos.", url: "https://coverstar.app/" },
      { name: "Yearbook", line: "A real-time yearbook for preschools." },
    ],
  },
  {
    name: "Fall 2017",
    companies: [
      { name: "Onederful", line: "Real-time insurance checks for dental offices.", tag: "YC Winter 2018", acquired: ["Vyne Dental", 2021], url: "https://www.onederful.co" },
      { name: "DataAgora", line: "A marketplace where people can sell their own data.", url: "https://dataagora.com/" },
      { name: "Fiat Lux Labs", line: "A cheaper way to make a chemical used in cancer diagnosis." },
      { name: "Bungalo", line: "A safer way for students to find housing and subletters." },
      { name: "GenesisX", line: "Low-cost prosthetics for amputees." },
      { name: "Rehapal", line: "A humanoid robot for physical rehabilitation." },
      { name: "VentureFolder", line: "Deal tracking and shared notes for early-stage investors." },
    ],
  },
  {
    name: "Spring 2017",
    companies: [
      { name: "Paladin Drones", line: "Drones that reach 911 calls before first responders do.", tag: "YC Summer 2018", raised: 21 },
      { name: "Layer Six", line: "Tools that help teams manage information overload." },
      { name: "Foresight Mental Health", line: "Personalized mental health care that stays affordable.", raised: 17 },
      { name: "Memory", line: "A voice assistant for people with Alzheimer’s." },
      { name: "Peereditr", line: "One-click feedback on resumes, decks and other visual documents." },
      { name: "Acuity For Moms", line: "Training and community for moms returning to work." },
    ],
  },
  {
    name: "Fall 2016",
    companies: [
      { name: "Pantheon VR", line: "3D modeling and animation inside virtual reality.", tag: "YC Winter 2017", acquired: ["Ubiquity6", 2019] },
      { name: "Iota Labs", line: "Dot, a physical push notification for your phone.", tag: "Kickstarter" },
      { name: "ChannelTime.tv", line: "Video sharing where viewers support creators directly." },
      { name: "Homeslice", line: "Fractional home buying with like-minded people." },
      { name: "Petra", line: "Budgeting and financial education for millennials." },
      { name: "Iris BCI", line: "A device that turns brain waves into speech." },
    ],
  },
  {
    name: "Spring 2016",
    companies: [
      { name: "Distributed Systems", line: "A decentralized identity platform.", acquired: ["Coinbase", 2018] },
      { name: "Opthrift", line: "A personal shopper for like-new, high-end goods." },
      { name: "Photon", line: "Shading reports for solar installers, from a smartphone.", url: "https://www.tryphoton.com/" },
      { name: "TileWorks", line: "Warehouses without the aisles and forklifts." },
      { name: "Diced", line: "Weekly recipes and ingredients, delivered." },
    ],
  },
  {
    name: "Fall 2015",
    companies: [
      { name: "Lifted", line: "An iPad app for special education teachers and therapists." },
      { name: "Thera", line: "Anonymous, confidential support for survivors of sexual assault." },
      { name: "Wildfire", line: "Crowdsourced local safety alerts.", tag: "YC Summer 2017", acquired: ["Opendoor", 2021], url: "https://www.getwildfire.com/" },
      { name: "Nom Nom", line: "A marketplace for home-cooked local food." },
      { name: "Sigma Sports", line: "A wearable that helps coaches monitor training." },
      { name: "Smart Notes", line: "An interactive notebook for STEM students." },
    ],
  },
  {
    name: "Spring 2015",
    companies: [
      { name: "C. Light Technologies", line: "Eye-movement diagnostics for neurological disease." },
      { name: "Improving Outcomes", line: "Tracks how patients do after they leave the hospital." },
      { name: "Blitz E-Sports", line: "Esports media and automated coaching.", tag: "YC Summer 2015", acquired: ["Discord", 2018] },
      { name: "Rooster", line: "Sharing and borrowing between neighbors.", url: "https://therooster.co/" },
      { name: "Wist", line: "Remote restaurant waitlists with predicted wait times." },
      { name: "Zypper", line: "Faster purchasing for large companies." },
    ],
  },
  {
    name: "Fall 2014",
    companies: [
      { name: "Nimble", line: "Cloud-based planning for radiation oncology." },
      { name: "Obsidian", line: "Peer-backed payments in flexible installments." },
      { name: "Unboard", line: "Tabletop games brought to the digital world." },
      { name: "Crowd Control", line: "Shows how crowded public places are, live." },
      { name: "Glints", line: "Real company challenges that build young people’s careers.", raised: 80, url: "https://glints.com/" },
      { name: "Tablink", line: "Organizes and syncs browser tabs." },
    ],
  },
  {
    name: "Spring 2014",
    companies: [
      { name: "Demilune", line: "An adjustable walker that prevents falls at home." },
      { name: "SmartBod", line: "Vibrators that learn from and adapt to women’s responses." },
      { name: "Etch", line: "A business card backed by a full online profile." },
      { name: "Bru", line: "A robotic bartender controlled from your phone." },
      { name: "Einstein", line: "Product recommendations drawn from reviews." },
      { name: "Iris", line: "A community for writing about your passions." },
    ],
  },
];

// The order companies appear in under Exits. Any others follow, newest batch first.
const FIRST = ["Distributed Systems", "Blitz E-Sports", "Wildfire"];
const rank = ({ name }) => (FIRST.includes(name) ? FIRST.indexOf(name) : FIRST.length);
const all = batches.flatMap((batch) =>
  batch.companies.map((company) => ({ ...company, batch: batch.name }))
);
export const exits = all.filter((c) => c.acquired).sort((a, b) => rank(a) - rank(b));
export const topRaises = all.filter((c) => c.raised).sort((a, b) => b.raised - a.raised);
