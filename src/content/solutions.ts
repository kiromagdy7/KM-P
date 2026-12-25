import type { Locale } from "@/i18n/config";
import { solutionsAr } from "@/content/solutions.ar";

// Pages written for one type of business ("a system for gold shops"), as opposed
// to the project pages, which describe what was built and how. Every claim here
// must be backed by one of the listed projects.
//
// `definitions` holds what is the same in every language. The wording is in
// `en` below and in solutions.ar.ts, matched by slug.

export type SolutionSlug =
  | "gold-shops"
  | "playstation-centers"
  | "business-websites"
  | "clinic-websites"
  | "cafe-websites"
  | "exam-platforms";

/** A screenshot of one of the projects: project slug and shot file name. */
interface ShotRef {
  project: string;
  shot: string;
}

interface SolutionDefinition {
  slug: SolutionSlug;
  /** "ready": a finished system that gets installed. "custom": built for each client. */
  kind: "ready" | "custom";
  /** Large screenshot under the page heading */
  cover: ShotRef;
  screens: ShotRef[];
  /** Projects the page is based on, the closest match first */
  projects: string[];
  /** Slugs of the services this belongs to */
  services: string[];
  /** Project whose client review is shown, or null for none */
  review: string | null;
}

export interface SolutionText {
  /** Short name used in links and cards */
  name: string;
  /** What it is in a few words, shown under the name on the home page */
  tagline: string;
  /** Page heading */
  title: string;
  /** One line for cards */
  summary: string;
  intro: string;
  /** One line of evidence under the intro */
  proof: string;
  /** What the owner struggles with today, and how it is handled */
  problems: { title: string; body: string }[];
  /** Captions for `screens`, in the same order */
  captions: string[];
  /** Says where the screenshots come from (demo data, concept projects) */
  screensNote: string;
  steps: { title: string; body: string }[];
  faqs: { question: string; answer: string }[];
  /** Link shown on the pages of the projects behind this solution */
  projectLink: string;
  seoTitle: string;
  seoDescription: string;
  /** Message pre-filled when the visitor opens WhatsApp from this page */
  whatsappMessage: string;
}

export interface Solution extends Omit<SolutionDefinition, "screens">, Omit<SolutionText, "captions"> {
  screens: (ShotRef & { caption: string })[];
}

const shots = (project: string, files: string[]): ShotRef[] => files.map((shot) => ({ project, shot }));

// In the order they are listed on the site: ready systems first.
const definitions: SolutionDefinition[] = [
  {
    slug: "gold-shops",
    kind: "ready",
    cover: { project: "jewelry-system", shot: "home-page" },
    screens: shots("jewelry-system", [
      "quick-calculator",
      "suppliers-accounting",
      "checker-review",
      "stock-history",
      "stock-transfer",
      "profit-sales-reports",
    ]),
    projects: ["jewelry-system"],
    services: ["business-systems"],
    review: "jewelry-system",
  },
  {
    slug: "playstation-centers",
    kind: "ready",
    cover: { project: "kmz-hub", shot: "sessions-list" },
    screens: shots("kmz-hub", ["session-details-1", "session-receipt", "pos-1", "close-shift-review", "shift-report", "general-reports"]),
    projects: ["kmz-hub"],
    services: ["business-systems", "desktop-software"],
    review: null,
  },
  {
    slug: "business-websites",
    kind: "custom",
    cover: { project: "atrio-studio", shot: "hero" },
    screens: [
      ...shots("atrio-studio", ["projects", "services-commercial"]),
      ...shots("athl-furniture", ["collections", "contact"]),
      ...shots("physiotherapy", ["about-dr-michael"]),
      ...shots("tahwega-cafe", ["hero"]),
    ],
    projects: ["atrio-studio", "athl-furniture", "physiotherapy", "tahwega-cafe"],
    services: ["websites"],
    review: null,
  },
  {
    slug: "clinic-websites",
    kind: "custom",
    cover: { project: "physiotherapy", shot: "hero" },
    screens: shots("physiotherapy", ["about-dr-michael", "specializations", "care-journey", "online-services", "form", "location"]),
    projects: ["physiotherapy"],
    services: ["websites"],
    review: "physiotherapy",
  },
  {
    slug: "cafe-websites",
    kind: "custom",
    cover: { project: "tahwega-cafe", shot: "hero" },
    screens: [
      ...shots("tahwega-cafe", ["menu", "location-contact"]),
      ...shots("sunray-cafe", ["hero", "menu", "visit", "story"]),
    ],
    projects: ["tahwega-cafe", "sunray-cafe"],
    services: ["websites"],
    review: "tahwega-cafe",
  },
  {
    slug: "exam-platforms",
    kind: "custom",
    cover: { project: "scoreever", shot: "exam" },
    screens: shots("scoreever", ["score", "score-domains", "answer-review", "question-bank", "question-editor", "achievements"]),
    projects: ["scoreever"],
    services: ["websites"],
    review: "scoreever",
  },
];

const en: Record<SolutionSlug, SolutionText> = {
  "gold-shops": {
    name: "Gold and jewelry shops",
    tagline: "A ready system for pricing, stock and supplier accounts.",
    title: "Management system for gold and jewelry shops",
    summary: "A ready system that prices by karat and weight, tracks stock in grams, and keeps supplier accounts in money and gold.",
    intro:
      "A ready system that runs a gold shop from the sale to the stock count: each piece priced from its weight, today's rate and its workmanship fee, stock in grams for every branch, and each supplier's account in both money and gold. I install it, load it with your shop's data and train your staff.",
    proof: "In daily use at a client's four branches.",
    problems: [
      {
        title: "The gold rate changes every day",
        body: "You update the karat rate from the home screen, and the price of a piece is worked out from its weight, today's rate and its workmanship fee. You can change the formula itself from inside the system, without a developer.",
      },
      {
        title: "You owe suppliers both money and gold",
        body: "Each supplier has two balances in one account: pounds and grams. You see at any moment what you owe and what you are owed in each, and can convert between materials or move a balance between suppliers.",
      },
      {
        title: "Scrap gold comes and goes with no clear record",
        body: "Scrap has its own balance in grams, and its movements are recorded like sales, purchases and transfers. When you buy from a customer, the calculator takes off the weight you enter, such as stones, before it works out the price.",
      },
      {
        title: "A stock count stops the whole shop",
        body: "Run the barcode scanner over the pieces and the system compares what it read with what is recorded, piece by piece and by total weight for each karat. You review the difference before approving it, and every count is kept.",
      },
      {
        title: "Several branches and no single picture",
        body: "Stock in every branch and safe is visible by piece and by gram, and each transfer between branches is recorded as a movement you can trace.",
      },
      {
        title: "You cannot tell who changed a price or an invoice",
        body: "More than 130 permissions decide what each employee sees and does. Every change is logged with who made it and when, and sign-in can be protected with a second step.",
      },
    ],
    captions: [
      "Calculator for selling to and buying from a customer",
      "A supplier's account in money and in grams",
      "Stock count review: recorded against actual",
      "Movement history, including scrap balances",
      "Moving stock between branches by piece or weight",
      "Sales and profit by branch and period",
    ],
    screensNote: "The screenshots use demo data.",
    steps: [
      {
        title: "We talk about your shop",
        body: "How many branches you have, which karats you sell and how you calculate workmanship. A WhatsApp chat is enough.",
      },
      {
        title: "Installation and setup",
        body: "I install the system and set up your branches, safes, staff permissions and invoices in your shop's name.",
      },
      {
        title: "Your data moves in",
        body: "In most cases, products, suppliers and opening balances can be imported from Excel or from your current software.",
      },
      {
        title: "Training and support",
        body: "I train your staff on daily use and stay available after launch for fixes and additions.",
      },
    ],
    faqs: [
      {
        question: "Is the system ready, or is it built from scratch?",
        answer:
          "It is ready, and a client uses it every day in four branches. What takes time is preparing it for your shop: branches, products, balances and pricing formulas. If you need something it does not have, we agree on it as an addition.",
      },
      {
        question: "I have one shop. Is it still a good fit?",
        answer: "Yes. You start with one branch and add others from the settings when you grow.",
      },
      {
        question: "Does it print invoices and barcode labels?",
        answer: "Yes. It prints A4 and A5 invoices with Arabic support, and exports a file ready for printing jewelry labels in BarTender.",
      },
      {
        question: "Does it need an internet connection?",
        answer: "The system runs in the browser and every branch works on the same live data, so each branch needs an internet connection.",
      },
      {
        question: "How much does it cost?",
        answer:
          "It depends on the number of branches, the amount of data to move and any additions you ask for. Tell me about your shop and you get a written offer before you commit to anything.",
      },
    ],
    projectLink: "Run a gold shop? See the system for your business",
    seoTitle: "Gold and jewelry shop management software",
    seoDescription:
      "Ready software for gold shops: pricing by karat, weight and workmanship, stock in grams across branches, supplier accounts in money and gold.",
    whatsappMessage: "Hi Kirollos, I have a gold shop and I'd like to know more about the system.",
  },

  "playstation-centers": {
    name: "PlayStation centers",
    tagline: "Ready software for time, orders and closing the shift.",
    title: "Management software for PlayStation centers",
    summary: "Ready software that bills time and snacks, closes the shift and works without internet.",
    intro:
      "KMZ Hub is ready Windows software that runs the center from one screen: the time in every room, cafeteria orders on the same bill, and the cash drawer at the end of the shift. I install it on your computer, set it up with your rooms and rates, and train your staff.",
    proof: "In daily use at two centers.",
    problems: [
      {
        title: "Time is tracked with paper and a clock",
        body: "Every room has a timer you start and stop with one click, with an hourly rate for each device, single or multiplayer. If another player joins halfway, the rate changes from that moment and each part is billed at its own rate.",
      },
      {
        title: "Customers argue about the minutes",
        body: "One rounding rule applies to everyone, and the software applies it by itself. The receipt shows when the session started and ended and what each part cost.",
      },
      {
        title: "Drinks go out and never get billed",
        body: "Each order is added to the room's session and appears on its receipt. Walk-in customers are served directly from the sales screen.",
      },
      {
        title: "The drawer comes up short at the end of the shift",
        body: "A shift opens with a starting balance and closes with a cash count. The software compares the drawer with what it recorded and shows the difference before closing and in the shift report.",
      },
      {
        title: "Regulars who play now and pay later",
        body: "Put the amount on the customer's account, see the balance and everything behind it, and record the payment when they come back.",
      },
      {
        title: "The internet goes down",
        body: "The software does not need the internet at all. All the data is on your computer, so the center keeps working.",
      },
    ],
    captions: [
      "A running session: time, rate and orders together",
      "The session receipt as it is printed",
      "Direct sale from the cafeteria",
      "Closing a shift: expected against actual cash",
      "The shift report, ready to print",
      "Revenue and expenses for any period",
    ],
    screensNote: "The screenshots use demo data.",
    steps: [
      {
        title: "We talk about your center",
        body: "How many rooms and devices you have, your hourly rates, and how your staff hand over a shift.",
      },
      {
        title: "Installation on your computer",
        body: "I install the software, connect the receipt printer, and put your center's name and logo on the receipt.",
      },
      {
        title: "Your rooms, rates and items",
        body: "We enter the rooms, the single and multiplayer rates and the cafeteria items, and give each employee their own login.",
      },
      {
        title: "Training and support",
        body: "I train your staff on sessions, sales and closing a shift, and stay available afterwards for fixes and updates.",
      },
    ],
    faqs: [
      {
        question: "What do I need to run it?",
        answer: "A computer with Windows 10 or 11, and an 80mm thermal receipt printer if you want printed receipts.",
      },
      {
        question: "How is session time calculated?",
        answer:
          "The first quarter of an hour is free, then time is billed in quarter hours: less than 10 minutes rounds down, and 10 minutes or more rounds up to the next quarter. If your rule is different, tell me before the installation.",
      },
      {
        question: "Does it work for more than one center?",
        answer: "Yes. Each center has its own copy on its own computer, and its data is separate from the others.",
      },
      {
        question: "Can an employee delete a session or an invoice?",
        answer:
          "Deleted items do not disappear. They move to a recycle bin and can be restored, and every employee signs in under their own name.",
      },
      {
        question: "How much does it cost?",
        answer:
          "It depends on how many centers you have and any setup or additions you need. Tell me about your center on WhatsApp and I will send you a clear offer.",
      },
    ],
    projectLink: "Run a PlayStation center? See the software for your business",
    seoTitle: "PlayStation center management software, offline",
    seoDescription:
      "Ready software for PlayStation and gaming centers: single and multiplayer time billing, cafeteria sales, shift closing and cash counts. Works offline.",
    whatsappMessage: "Hi Kirollos, I have a PlayStation center and I'd like to know more about KMZ Hub.",
  },

  "business-websites": {
    name: "Company websites",
    tagline: "A site that shows your work and brings customers to you.",
    title: "A website that presents your company",
    summary: "A site in your company's name that shows what you do and brings customers to you in one tap.",
    intro:
      "Your website is the first thing a customer sees when they look up your name. I design one that says clearly what you offer, shows your work in large photos, and makes it easy to call or message you from a phone.",
    proof: "I have built websites that are live now for a clinic and a café.",
    problems: [
      {
        title: "People look you up and find only a Facebook page",
        body: "You get a site on a domain with your company's name, showing what you want people to know first, in the order you choose.",
      },
      {
        title: "The same questions keep coming on WhatsApp",
        body: "Services, areas you cover, working hours and common questions are written in one place, so you send a link instead of explaining again.",
      },
      {
        title: "Your work is good but the photos are scattered",
        body: "A portfolio with large, well-organized photos. It suits interior design, contracting, furniture and anyone whose work sells through images.",
      },
      {
        title: "Inquiries arrive with half the details missing",
        body: "A short form asks what kind of work the customer needs first, so you know what they want before you reply.",
      },
      {
        title: "Your old site is hard to use on a phone",
        body: "The design starts from the phone screen: large buttons, light images, and calling or WhatsApp one tap away.",
      },
      {
        title: "Your customers speak more than one language",
        body: "An Arabic version and an English version, each with the right direction and fonts. The site you are reading now is built this way.",
      },
    ],
    captions: [
      "Showing finished projects: a concept for an architecture studio",
      "A services section led by photos",
      "Presenting products: a concept for a furniture brand",
      "Contact, address and hours in one place",
      "About page on Dr. Michael Nabil's clinic site",
      "Opening screen of Tahwega Cafe's site",
    ],
    screensNote:
      "Atrio and ATHL are concepts with sample content that I made to show this kind of website. The clinic and café sites are for clients.",
    steps: [
      {
        title: "You send what you have",
        body: "A few lines about the company, your services, photos of your work, and your logo if you have one.",
      },
      {
        title: "You review the design",
        body: "You see how the pages look and ask for changes before development starts.",
      },
      {
        title: "I build it",
        body: "I build the site and test it on phones and computers, and you follow it as it takes shape.",
      },
      {
        title: "It goes live",
        body: "I set up the domain, hosting and SSL, and hand over a working site that belongs to you.",
      },
    ],
    faqs: [
      {
        question: "Do I need one page or several?",
        answer:
          "One page is enough if your services are few and closely related. If you want people to find you on Google for each service separately, a page for each one works better.",
      },
      {
        question: "Will my site appear on Google?",
        answer:
          "I build it so Google can read and index it: a title and description for every page, a sitemap and fast loading. Nobody can guarantee a position, because that also depends on your competition and your content.",
      },
      {
        question: "I have no text written. What should I do?",
        answer:
          "Start with short answers: what you offer, who it is for, where you are and how customers reach you. I arrange them into pages, and you review the text before it is published.",
      },
      {
        question: "What is the difference between a company website and an online store?",
        answer:
          "A company website introduces you and ends in a message or a call. A store shows products with prices, sizes and stock, and takes orders. Start with the first if your sales are agreed in conversation, not in a cart.",
      },
    ],
    projectLink: "Need a website for your company? See what it includes",
    seoTitle: "Company website design in Egypt",
    seoDescription:
      "Company and business websites in Arabic and English: your services, your work and an easy way to reach you, with domain and hosting set up for you.",
    whatsappMessage: "Hi Kirollos, I need a website for my company.",
  },

  "clinic-websites": {
    name: "Clinics and doctors",
    tagline: "A site that explains your specialty and takes consultation requests.",
    title: "A website for your clinic",
    summary: "A site that explains your specialty to patients, takes consultation requests and guides them to the clinic.",
    intro:
      "Patients search before they call. I design a site for your clinic that explains your specialty in words they understand, shows how treatment works, and brings them to you through a short consultation request or a WhatsApp message.",
    proof: "Live example: the website of Dr. Michael Nabil, physiotherapy and clinical nutrition, in Dokki.",
    problems: [
      {
        title: "Patients cannot tell whether you treat their condition",
        body: "Each specialty gets a clear section with the conditions it covers, in the patient's words and not only in medical terms.",
      },
      {
        title: "They hesitate before the first visit",
        body: "A section introduces the doctor and their approach, with clear steps from the first assessment to follow-up.",
      },
      {
        title: "The phone is busy with questions about the address and hours",
        body: "The map, working hours and contact numbers sit in one section that is easy to reach on a phone.",
      },
      {
        title: "Long booking forms that nobody finishes",
        body: "Only a name and phone number are required, and email is optional. WhatsApp and a direct call are right next to the form.",
      },
      {
        title: "Patients who live far from the clinic",
        body: "A section on online follow-up explains who it suits and how to start.",
      },
      {
        title: "Directories list you among dozens of doctors",
        body: "Your own site shows only you, and its link works for your Google profile, your Facebook page and the clinic's card.",
      },
    ],
    captions: [
      "Introducing the doctor and their approach",
      "The two specialties and what each covers",
      "Follow-up steps, from assessment to progress",
      "Online follow-up and who it suits",
      "Consultation request with a name and phone number",
      "The clinic on the map and ways to get in touch",
    ],
    screensNote: "All screenshots are from Dr. Michael Nabil's live website.",
    steps: [
      {
        title: "We talk about your clinic",
        body: "Your specialty, the conditions you treat and what patients ask about most.",
      },
      {
        title: "You send photos and details",
        body: "Photos of you and the clinic, a short bio, the address and the working hours.",
      },
      {
        title: "You review the design and the text",
        body: "No medical text is published before you have read and approved it.",
      },
      {
        title: "It goes live",
        body: "I set up the domain, hosting and SSL, and you add the link to your Google profile and Facebook page.",
      },
    ],
    faqs: [
      {
        question: "Can patients book an appointment directly on the site?",
        answer:
          "Dr. Michael's site takes a consultation request, then the clinic contacts the patient and sets the time. If you want patients to choose from available slots, with a screen for your receptionist, that is a booking system built along with the site, and we agree on its details together.",
      },
      {
        question: "Does it work for several doctors or branches?",
        answer: "Yes. Each doctor or branch can have its own page, with its own hours and contact details.",
      },
      {
        question: "Is the site in Arabic?",
        answer: "It can be in Arabic, in English or in both, depending on the patients you see.",
      },
      {
        question: "Who updates the hours after launch?",
        answer:
          "I make changes for you when you need them. If your hours change often, I can add a simple admin page where you edit them yourself.",
      },
    ],
    projectLink: "Have a clinic? See what a website can do for it",
    seoTitle: "Clinic and doctor website design in Egypt",
    seoDescription:
      "Websites for clinics and doctors in Arabic and English: specialties explained clearly, short consultation requests, WhatsApp, map and working hours.",
    whatsappMessage: "Hi Kirollos, I need a website for my clinic.",
  },

  "cafe-websites": {
    name: "Cafés and restaurants",
    tagline: "A menu people can read on a phone, and a clear way to you.",
    title: "Website and online menu for your café or restaurant",
    summary: "A menu people can read on a phone, photos that sell, and a clear way to the nearest branch.",
    intro:
      "Customers decide on their phones before they leave home. I design a site with your place's own character: a clear menu that opens from a link or a QR code on the table, photos that sell, and an address and hours nobody has to hunt for.",
    proof: "Live example: the website of Tahwega Cafe in Alexandria.",
    problems: [
      {
        title: "The menu is a photo people have to zoom into",
        body: "A written, organized menu that reads at a glance on a phone. Changing a price or an item does not mean designing a new image.",
      },
      {
        title: "Customers do not know the nearest branch",
        body: "A map of your branches, each with its address, hours and a directions button.",
      },
      {
        title: "Your best photos disappear with the story",
        body: "On your site they stay in place, arranged around the best things you serve.",
      },
      {
        title: "New customers do not know the place",
        body: "A short story, photos of the atmosphere and words from your customers, so people know the place before they reach the door.",
      },
      {
        title: "People ask which number takes delivery orders",
        body: "Order and delivery numbers are easy to find, each with a button to call and one for WhatsApp.",
      },
      {
        title: "Your site looks like every other site",
        body: "The design starts from your colors and your cups, not from a ready-made template.",
      },
    ],
    captions: [
      "Tahwega's menu, organized and easy to read",
      "The address on the map, with order and delivery numbers",
      "The Sunray concept: an opening in the brand's colors",
      "Drinks presented on large cards",
      "A branch map with addresses and hours",
      "The story of the place",
    ],
    screensNote:
      "Tahwega is a real café and a client. Sunray is a concept with sample content that I made to show this kind of website.",
    steps: [
      {
        title: "You send the menu and photos",
        body: "Your current menu, even if it is a photo, your logo, and your best pictures of the place and what you serve.",
      },
      {
        title: "You review the design",
        body: "You see how the site and the menu look and ask for changes before development starts.",
      },
      {
        title: "I build it",
        body: "I build the site with the phone in mind first, because that is where most customers will open it.",
      },
      {
        title: "It goes live",
        body: "A domain with your place's name, hosting and SSL, and a menu link ready for the QR code.",
      },
    ],
    faqs: [
      {
        question: "Can I edit the menu myself?",
        answer:
          "Yes, if you want to. I add a simple admin page where you change items and prices. If the menu rarely changes, I keep it static because that is faster, and I make the edits for you when you need them.",
      },
      {
        question: "Does the menu work with a QR code?",
        answer:
          "Yes. The code opens the menu page on the customer's phone, with no app to install. When the menu changes, the printed code stays the same.",
      },
      {
        question: "Can the site take orders?",
        answer:
          "Tahwega's site leads customers to call or send a WhatsApp message to order. If you want a cart and orders that arrive on a screen you manage, that is an online store and has a different scope.",
      },
      {
        question: "Do you also build a cashier system for cafés?",
        answer:
          "Yes, as a separate system: sales, shifts and cash counts. I built the cafeteria sales screen inside KMZ Hub, my software for PlayStation centers.",
      },
    ],
    projectLink: "Have a café or a restaurant? See what a website can do for it",
    seoTitle: "Café and restaurant websites with online menus",
    seoDescription:
      "Websites for cafés and restaurants: an online menu that opens from a link or QR code, photos that sell, branch maps, working hours and WhatsApp.",
    whatsappMessage: "Hi Kirollos, I need a website and menu for my café or restaurant.",
  },

  "exam-platforms": {
    name: "Exam and learning platforms",
    tagline: "Timed exams that grade themselves.",
    title: "An online exam platform under your name",
    summary: "Timed exams that grade themselves, a question bank, and a clear view of every student's level.",
    intro:
      "For teachers, tutoring centers and training providers: a platform under your name where students take timed exams and see their score and mistakes as soon as they submit, while you see who is improving and who needs help.",
    proof: "I built ScoreEver, a practice platform for the EST and the Digital SAT, live now at scoreever.com.",
    problems: [
      {
        title: "Grading takes up your time",
        body: "The score is worked out as soon as the exam is submitted, with a breakdown that shows where the student lost points.",
      },
      {
        title: "Students know their score but not their mistakes",
        body: "They go through every question with the right answer and its explanation.",
      },
      {
        title: "A paper exam does not feel like the real one",
        body: "Timed modules with breaks between them, a calculator and a question map. Answers save as they go, and a module submits itself when time runs out.",
      },
      {
        title: "Your questions are spread over dozens of files",
        body: "An editor where you write each question with its images, choices and explanation, and question banks students use to practice by topic.",
      },
      {
        title: "You cannot tell who is struggling",
        body: "Every student's attempts, how each exam performs, and the skills your students find hardest.",
      },
      {
        title: "The excitement fades after a week",
        body: "Skill levels, achievements and a daily study streak bring students back, and results can go to the student's e-mail and a parent's.",
      },
    ],
    captions: [
      "The estimated score after an exam",
      "The score broken down by domain",
      "Reviewing answers with explanations",
      "A question bank for practice by topic",
      "Writing questions in the editor",
      "Achievements and the study streak",
    ],
    screensNote: "The dashboard screenshots come from a test copy with sample data.",
    steps: [
      {
        title: "We talk about your subjects",
        body: "What you teach, what your exams look like, how you grade them and how many students you have.",
      },
      {
        title: "A written scope",
        body: "What the student, the teacher and the administrator can each do, and what comes first.",
      },
      {
        title: "Building, with regular demos",
        body: "You try a real exam on the platform while it is being built and tell me what to change.",
      },
      {
        title: "Launch and training",
        body: "I launch the platform on your domain and train you and your teachers on adding questions and following students.",
      },
    ],
    faqs: [
      {
        question: "Does it work for subjects other than the EST and SAT?",
        answer: "Yes. It is built around your subjects: the number of sections, the time for each part and the way you calculate the score.",
      },
      {
        question: "Can several teachers use it?",
        answer:
          "Yes. Each teacher has their own subjects and exams and follows their own students, and the administrator manages everyone from one place.",
      },
      {
        question: "Does it work on a phone?",
        answer: "Yes. ScoreEver's exams and results work on phones as well as computers, and your platform is built the same way.",
      },
      {
        question: "Does it prevent cheating?",
        answer:
          "No online system prevents it completely. What helps is a time limit on every part, automatic submission, and private exams that only invited students can open.",
      },
    ],
    projectLink: "Teach or run a tutoring center? See what a platform can do for you",
    seoTitle: "Online exam platform development for teachers",
    seoDescription:
      "Online exam platforms for teachers and tutoring centers: timed exams graded automatically, question banks, answer review and student progress.",
    whatsappMessage: "Hi Kirollos, I need an online exam platform for my students.",
  },
};

const content: Record<Locale, Record<SolutionSlug, SolutionText>> = { en, ar: solutionsAr };

function build(locale: Locale): Solution[] {
  return definitions.map(({ screens, ...definition }) => {
    const { captions, ...text } = content[locale][definition.slug];
    if (captions.length !== screens.length) {
      throw new Error(`Solution "${definition.slug}" (${locale}) has ${screens.length} screens but ${captions.length} captions.`);
    }
    return { ...definition, ...text, screens: screens.map((screen, index) => ({ ...screen, caption: captions[index] ?? "" })) };
  });
}

const solutions: Record<Locale, Solution[]> = { en: build("en"), ar: build("ar") };

export function getSolutions(locale: Locale): Solution[] {
  return solutions[locale];
}

export function getSolution(locale: Locale, slug: string): Solution | undefined {
  return solutions[locale].find((solution) => solution.slug === slug);
}

/** The solution a project is the best example of, if any. */
export function getSolutionForProject(locale: Locale, projectSlug: string): Solution | undefined {
  return solutions[locale]
    .filter((solution) => solution.projects.includes(projectSlug))
    .sort((a, b) => a.projects.indexOf(projectSlug) - b.projects.indexOf(projectSlug))[0];
}

/** Slugs are the same in every language. */
export const solutionSlugs: string[] = definitions.map((definition) => definition.slug);
