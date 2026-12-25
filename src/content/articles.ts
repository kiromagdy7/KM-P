import type { Locale } from "@/i18n/config";
import { articlesAr } from "@/content/articles.ar";
import type { SolutionSlug } from "@/content/solutions";
import { pageUpdated } from "@/content/updated";

// Articles that answer what shop owners ask before they buy or order a system.
//
// Keep them specific: every statement about a system must be true of that
// system today, examples with made-up numbers say so, and no prices.
//
// `definitions` holds what is the same in every language. The wording is in
// `en` below and in articles.ar.ts, matched by slug.

export type ArticleSlug =
  | "short-cash-drawer"
  | "ready-made-or-custom-software"
  | "gold-shop-from-excel-to-system"
  | "system-time-and-cost";

interface ArticleDefinition {
  slug: ArticleSlug;
  /** The day it went online (YYYY-MM-DD). Later changes go in updated.ts. */
  published: string;
  /** Screenshot on the share image (project slug and shot file name), or null for the portrait */
  shareShot: { project: string; shot: string } | null;
  /** Solution pages that link to this article */
  solutions: SolutionSlug[];
}

type ArticleListItem = string | { title: string; body: string };

/**
 * One piece of an article. Text can hold links to pages of this site, written
 * as [text](/path) with the language-neutral path.
 */
export type ArticleBlock =
  | string
  | { list: ArticleListItem[]; ordered?: boolean }
  /** A calculation, set apart on its own line */
  | { formula: string }
  /** `caption` is read out by screen readers, `total` is the last row */
  | { table: { caption: string; head?: string[]; rows: string[][]; total?: string[] } }
  /** A screenshot of one of the projects */
  | { shot: string; project: string; caption: string };

export interface ArticleText {
  /** Also the page heading */
  title: string;
  /** One or two lines for the list of articles */
  summary: string;
  /** The short answer, shown first */
  answer: string;
  sections: { heading: string; blocks: ArticleBlock[] }[];
  seoTitle: string;
  seoDescription: string;
  /** Message pre-filled when the reader opens WhatsApp from this page */
  whatsappMessage: string;
}

export interface Article extends ArticleDefinition, ArticleText {
  updated: string;
}

// In the order they are listed on the site.
const definitions: ArticleDefinition[] = [
  {
    slug: "short-cash-drawer",
    published: "2026-12-24",
    shareShot: { project: "kmz-hub", shot: "close-shift-review" },
    solutions: ["playstation-centers"],
  },
  {
    slug: "gold-shop-from-excel-to-system",
    published: "2026-12-24",
    shareShot: { project: "jewelry-system", shot: "home-page" },
    solutions: ["gold-shops"],
  },
  {
    slug: "ready-made-or-custom-software",
    published: "2026-12-24",
    shareShot: null,
    solutions: ["gold-shops", "playstation-centers", "exam-platforms"],
  },
  {
    slug: "system-time-and-cost",
    published: "2026-12-24",
    shareShot: null,
    solutions: ["gold-shops", "playstation-centers", "business-websites", "clinic-websites", "cafe-websites", "exam-platforms"],
  },
];

const en: Record<ArticleSlug, ArticleText> = {
  "short-cash-drawer": {
    title: "Why does the cash drawer come up short at the end of a shift?",
    summary: "Four causes in which nobody took anything, and how to find each one in the shift's own numbers.",
    answer:
      "Before you ask the cashier, check four things: a payment made by transfer but recorded as cash, an order put on a customer's account but counted as if it entered the drawer, an expense taken out of the drawer and never written down, and a starting balance nobody counted at handover. In all four, nobody took anything, and the drawer is still short.",
    sections: [
      {
        heading: "Work out the expected amount first",
        blocks: [
          "A shortage is the gap between what you counted in the drawer and what should have been there. The mistake is often in the second number. It takes one line to work out:",
          { formula: "Expected in the drawer = starting balance + cash in − cash out" },
          "Here is an example with made-up numbers, for a shift that sold 3,200 pounds:",
          {
            table: {
              caption: "Expected cash for one shift",
              rows: [
                ["Starting balance", "500"],
                ["All sales in the shift", "+ 3,200"],
                ["Of those, paid by InstaPay or mobile wallet", "− 450"],
                ["Of those, put on customers' accounts", "− 150"],
                ["Cash from a customer paying an old balance", "+ 100"],
                ["Expense paid from the drawer", "− 200"],
              ],
              total: ["Expected in the drawer", "3,000"],
            },
          },
          "Add only the starting balance and the sales and you get 3,700. Then you find 3,000 in the drawer and ask the cashier about 700 pounds, none of which is missing.",
        ],
      },
      {
        heading: "The four causes, and how to find each one",
        blocks: [
          {
            list: [
              {
                title: "A transfer recorded as cash",
                body: "The customer sent 120 pounds by InstaPay and the cashier recorded it as cash. The money reached you, but it is in your account and not in the drawer. Compare the transfers on the phone with the transfers recorded in the shift. If the phone shows more, by exactly the missing amount, you have found the cause.",
              },
              {
                title: "An order on account, counted as if it was paid",
                body: "A pay-later order is written against the customer and never added to cash. When they pay a week later, the payment belongs to that day's shift. Add up what went out on account in this shift and compare it with the shortage.",
              },
              {
                title: "An expense nobody wrote down",
                body: "A bag of ice, a delivery fee, or money the owner took on the way out. Look for receipts with no matching record, and ask everyone who opened the drawer, yourself included.",
              },
              {
                title: "A starting balance nobody counted",
                body: "The cashier was told there was 500 in the drawer. There was 450. The shortage belongs to the shift before and shows up in this one. Compare the last shift's closing balance with this shift's starting balance.",
              },
            ],
          },
        ],
      },
      {
        heading: "The size of the gap points to its cause",
        blocks: [
          {
            list: [
              "It equals one transaction exactly: start with payment methods and orders on account.",
              "It is a round number, such as 50 or 100: start with expenses and money taken out.",
              "It keeps coming back after one particular shift: start with the starting balance count.",
              "There is too much in the drawer: look for a sale or a payment that was not recorded. Nobody complains about extra cash, so nobody asks, yet it can mean goods went out unrecorded.",
            ],
          },
          "If you have checked all of this, the gap is still there, and it repeats with the same person, ask them with the shift's times and amounts in front of you.",
        ],
      },
      {
        heading: "How a shift works in KMZ Hub",
        blocks: [
          "[KMZ Hub](/solutions/playstation-centers) is software I built for PlayStation centers, in daily use at two of them. These are its drawer rules:",
          {
            list: [
              "No session starts and no sale is recorded until a shift is opened with a written starting balance.",
              "Adding cash to the drawer or taking it out needs a written reason.",
              "Pay-later sales appear on a line of their own and are left out of the expected cash.",
              "At closing, the employee types in what they counted and sees the difference before confirming, short or over.",
            ],
          },
          {
            shot: "close-shift-review",
            project: "kmz-hub",
            caption: "Closing a shift with demo data: 815 expected in cash, and 80 on account on its own line.",
          },
          {
            shot: "shift-report",
            project: "kmz-hub",
            caption: "The report for the same shift: every entry with its time, payment method and who recorded it.",
          },
        ],
      },
      {
        heading: "If you work on paper",
        blocks: [
          {
            ordered: true,
            list: [
              "Count the drawer at handover with both employees present, write the number down, and have both sign it.",
              "Give every sale a payment method: cash, transfer or on account.",
              "Nothing leaves the drawer before its reason is written, even when the owner takes it.",
              "Write the difference as it is at the end of the shift. You can go back to a written gap a week later. A hidden one you never hear about.",
            ],
          },
          "Start with these rules before you buy any software. Good software will ask you for the same things anyway.",
        ],
      },
    ],
    seoTitle: "Why is the cash drawer short after a shift? 4 causes",
    seoDescription:
      "Four reasons a cash drawer comes up short when nobody took anything, how to find each one in the shift's numbers, and rules that work on paper.",
    whatsappMessage: "Hi Kirollos, I read your article about the short cash drawer and I'd like to ask about software for my shop.",
  },

  "gold-shop-from-excel-to-system": {
    title: "Moving a gold shop from paper and Excel to a system",
    summary: "What to move from the books, what to leave behind, and why the first day starts at the scale.",
    answer:
      "Move the balances and leave the history where it is. Three things have to be right on the first day: the pieces with their actual weights, what you owe and are owed with each supplier in both pounds and grams, and the scrap and cash in every safe. Take the weights from a count at the scale, not from the Excel file.",
    sections: [
      {
        heading: "Where Excel breaks down in a gold shop",
        blocks: [
          "The jewelry system I built runs today in a client's four branches. Before it, the work was on paper, documents and Excel files. If you are still there, you probably know these situations:",
          {
            list: [
              {
                title: "A price list lasts one day",
                body: "The price of a piece is its weight times today's gram rate, plus workmanship. Every price written yesterday has to be worked out again today.",
              },
              {
                title: "A debt in grams, written in pounds",
                body: "If you owe a supplier 100 grams and wrote down their value on the day you bought them, the number in the book is wrong as soon as the rate moves. You still owe 100 grams. Each supplier has two balances, and each is written on its own.",
              },
              {
                title: "The piece moved and the file did not",
                body: "A ring sent from one branch to another can show up in both branches' files, or in neither.",
              },
              {
                title: "A number changed and nobody knows when",
                body: "In a file copied from computer to computer, a weight gets edited and nothing is left of the old value or of who changed it.",
              },
            ],
          },
        ],
      },
      {
        heading: "Prepare these lists before installation",
        blocks: [
          {
            table: {
              caption: "Lists needed before the system is installed",
              head: ["List", "What goes in it"],
              rows: [
                ["Materials", "Every karat you sell or buy"],
                ["Pieces", "Name, karat, weight, workmanship, and where the piece is: which branch and which safe"],
                ["Suppliers", "What you owe and are owed in pounds, and the same in grams"],
                ["Scrap", "Weight for each karat"],
                ["Cash", "The amount in each safe"],
                ["Staff", "Who sells, who can change a price, and who sees profits"],
              ],
            },
          },
          "In most cases I import these lists from the Excel files you already have. A tidy file shortens the setup. A file where a weight is written “5.25” in one row and “five and a quarter” in another has to be checked line by line before the import.",
        ],
      },
      {
        heading: "Start at the scale",
        blocks: [
          "The mistake that costs you later is entering the weights exactly as the file has them. Say the file shows 1,250 grams and the trays hold 1,243. The gap appears as a shortage in your first count on the system, and you go looking for seven grams that may have gone missing months before it was installed.",
          {
            ordered: true,
            list: [
              "Pick a quiet day, and stop transfers between branches the day before.",
              "Weigh the pieces, write down the actual weight, then compare it with the file. Every difference you find now is settled in the old books.",
              "Agree each supplier's balance with them, in pounds and in grams, before you enter it.",
              "From the next morning, every transaction goes into the system. The old book is there to read, not to write in.",
            ],
          },
          "Old invoices stay in their archive for when you need them. Entering years of them takes a long time and does not change a single balance.",
        ],
      },
      {
        heading: "Agree on the pricing formula",
        blocks: [
          "Ask each salesperson to price the same piece on paper. If the numbers differ, you have more than one method, and the system will apply only one. The general form is:",
          { formula: "Price = weight × today's gram rate for the karat + workmanship" },
          "Then settle what is specific to you. Is workmanship per gram or per piece? Where does tax come in? What do you take off the weight when you buy from a customer? In the [jewelry system](/work/jewelry-system) you write the formula inside the system, and change it yourself if your method changes.",
          {
            shot: "products-price-functions",
            project: "jewelry-system",
            caption: "The pricing formula screen, with demo data: material rate, weight, workmanship and tax are the parts you build a formula from.",
          },
        ],
      },
      {
        heading: "The first week",
        blocks: [
          {
            list: [
              "Count one tray by barcode at the end of each day. You can explain a mistake that is hours old. You cannot explain one that is a month old.",
              "Go through the change log with your staff every day, and correct how things are recorded before it becomes a habit.",
              "If you want to keep the old book going alongside the system for a while, write down the date it ends. Without a date, the book stays the reference.",
            ],
          },
          {
            shot: "checker-review",
            project: "jewelry-system",
            caption: "Stock count review, with demo data: recorded against actual for each product, then the total weight for each karat.",
          },
        ],
      },
      {
        heading: "My part and yours",
        blocks: [
          "My part is installing the system, setting up branches, safes and permissions, importing the lists and training your staff. Yours is the lists, the counting day and the decision on the formula.",
          "What the system does from there, with screenshots, is on the [gold shop system](/solutions/gold-shops) page.",
        ],
      },
    ],
    seoTitle: "How to move a gold shop from Excel to a system",
    seoDescription:
      "What to move from a gold shop's books and what to leave, how to prepare pieces and supplier balances in money and grams, and why to start at the scale.",
    whatsappMessage: "Hi Kirollos, I run a gold shop on paper and Excel and I'd like to know how we would move to the system.",
  },

  "ready-made-or-custom-software": {
    title: "Ready-made software or a custom system?",
    summary: "When ready-made is enough, when it is not, and a test to run on any software before you pay.",
    answer:
      "If you find software made for your exact trade and it handles the hardest transactions of your week in front of you, buy it. If the way you work out prices, stock or debts does not fit into it, you need a system that is adapted or built for you. A short test with transactions from your own books settles it, and the steps are in this article.",
    sections: [
      {
        heading: "I sell both",
        blocks: [
          "I have two systems that I sell ready-made, one [for gold shops](/solutions/gold-shops) and one [for PlayStation centers](/solutions/playstation-centers), and I build systems from scratch for people who need them.",
          "A client once came to me after buying ready-made software. It had a lot of problems and did not do what the business needed, so they stopped using it. What follows is what I advise any shop owner to do before buying, to avoid the same experience.",
        ],
      },
      {
        heading: "There are two kinds of ready-made",
        blocks: [
          "The first is general and meant for any shop: products, quantities, invoices. The second is made for one trade and knows its rules. Their feature lists can look alike, and the difference shows on the first working day:",
          {
            list: [
              {
                title: "In a gold shop",
                body: "General software stores one fixed price for a ring. Your price for that ring changes every day, because it is the weight times the gram rate, plus workmanship. You also owe suppliers in both pounds and grams, and general software usually knows only pounds.",
              },
              {
                title: "In a PlayStation center",
                body: "General software sells items. You sell time, at one rate for single play and another for multiplayer, and the rate can change halfway through when another player joins.",
              },
            ],
          },
          {
            shot: "session-details-1",
            project: "kmz-hub",
            caption: "One session at two rates in KMZ Hub: it started as single (S) and switched to multiplayer (M), with a line for each part.",
          },
        ],
      },
      {
        heading: "The five-transaction test",
        blocks: [
          "Before you pay anyone, take five real transactions from last week's books, and pick the hardest ones. Then ask the seller to enter them in front of you, from the start through to the invoice and the report. For example:",
          {
            list: [
              "Gold shop: buying scrap that has stones in it, a supplier payment made partly in gold, and moving pieces between two branches.",
              "PlayStation center: a session that switched from single to multiplayer, an order on a regular's account, and closing a shift that had an expense.",
              "Any other shop: a return from an old invoice, a discount for a regular, and a sale that was only partly paid.",
            ],
          },
          "If the answer is “just write it in the notes”, that transaction will live outside the software, and you will open a notebook or an Excel file for it. That is acceptable for something that happens once a month. If it happens every day, the software is wrong for you, whatever else it can do.",
        ],
      },
      {
        heading: "Choose ready-made if",
        blocks: [
          {
            list: [
              "It was made for your trade and is running now in shops like yours.",
              "It handled your five transactions in front of you.",
              "Everything you need to change in it is a setting: branches, products, prices, permissions.",
            ],
          },
          "The biggest gain here is time. The [jewelry system](/work/jewelry-system) took seven months to build. A shop that installs it today does not wait for them. What takes time is preparing its branches, products and balances.",
        ],
      },
      {
        heading: "Choose custom if",
        blocks: [
          {
            list: [
              "You found nothing for your trade, or what you found failed on something you do every day.",
              "Your customers or suppliers know you for the way you calculate, and you do not want to change it to suit a program.",
              "You already run software and keep Excel files next to it to fill in what it lacks.",
            ],
          },
          "One example of a system built from scratch is [ScoreEver](/work/scoreever), an EST and Digital SAT exam platform I built for a client in three months: exams split into timed modules, and an estimated score after each one.",
          "There is also a middle way: a ready system with the missing transaction added to it. Ask about it before starting from scratch, and ask for the addition and its timeline in the written offer.",
        ],
      },
      {
        heading: "Five questions for any seller, me included",
        blocks: [
          {
            ordered: true,
            list: [
              "What does the software not do? Someone who knows their product answers right away.",
              "Where is my data kept, and how do I take it with me if I stop using it?",
              "What happens when the internet goes down?",
              "Who answers me when something breaks, and how soon?",
              "What is included in the offer, and what will be charged as an extra?",
            ],
          },
        ],
      },
    ],
    seoTitle: "Ready-made or custom software: how to choose",
    seoDescription:
      "When ready-made software is enough for a shop and when you need a system built for you, with a five-transaction test to run before you pay.",
    whatsappMessage: "Hi Kirollos, I read your article about ready-made and custom software and I'd like your opinion on my shop.",
  },

  "system-time-and-cost": {
    title: "What decides how long a system takes and what it costs?",
    summary: "Two systems with almost the same number of screens: one took three months, the other seven. Here is why.",
    answer:
      "The number of screens alone is not enough to estimate time or cost. Four other things matter more: the rules behind each screen, how many branches and users there are, the state of your current data, and the devices the system has to connect to. Write them down before the first conversation and the offer you get will be more accurate.",
    sections: [
      {
        heading: "Four projects and how long they really took",
        blocks: [
          "Before a project starts I am asked four things: how long it takes, what it costs, how it will be done and how it will look. Time is hard to picture without examples, so here are four projects I have built:",
          {
            table: {
              caption: "Past projects: size and build time",
              head: ["Project", "Size", "Time"],
              rows: [
                ["[Sunray](/work/sunray-cafe), a concept café website", "1 page", "2 weeks"],
                ["[KMZ Hub](/work/kmz-hub), PlayStation center software", "31 screens", "2 months"],
                ["[ScoreEver](/work/scoreever), an exam platform", "57 pages", "3 months"],
                ["[Jewelry System](/work/jewelry-system), an ERP", "59 screens", "7 months"],
              ],
            },
          },
          "Compare the last two rows. The number of screens is close, and the time is more than double. Much of the difference is in the rules: a price that changes daily, suppliers with one balance in pounds and another in grams, stock by weight moving between four branches, and more than 130 permissions.",
        ],
      },
      {
        heading: "What adds time and cost",
        blocks: [
          {
            list: [
              {
                title: "The rules behind a button",
                body: "Ending a session in KMZ Hub is one click. Behind it is a rule: the first quarter of an hour is free, time is then billed in quarters, anything under 10 minutes rounds down, and the rate changes if the session switched from single to multiplayer. Every rule like this is written and tested on its own.",
              },
              {
                title: "Branches and users",
                body: "Software on one computer is simpler than a system four branches use at the same moment, where each employee sees some things and not others.",
              },
              {
                title: "Your current data",
                body: "One tidy Excel file can be imported. Five files that call the same product by five names need cleaning before any import.",
              },
              {
                title: "Devices",
                body: "A receipt printer, a barcode scanner, a label printer. Each one is tested with the model you actually have.",
              },
              {
                title: "Changing a rule after building on it",
                body: "Changing a button's color takes minutes. Changing how the price is calculated after the invoices are built means going back through the invoices and the reports.",
              },
            ],
          },
        ],
      },
      {
        heading: "What brings them down",
        blocks: [
          {
            list: [
              {
                title: "A small first stage that goes into use",
                body: "Start with sales and stock, for example, and leave the other reports for the next stage. You use the system early, and using it shows you what you need next.",
              },
              {
                title: "One person who decides",
                body: "When three partners review every screen, every screen waits for three replies.",
              },
              {
                title: "Your papers as they are",
                body: "A photo of an invoice, a page from the book, an Excel file. They explain how you work faster than any written description.",
              },
              {
                title: "A ready system for your trade",
                body: "If one exists, you wait for it to be set up, not built. To see whether it suits you, read [Ready-made software or a custom system?](/articles/ready-made-or-custom-software)",
              },
            ],
          },
        ],
      },
      {
        heading: "How we agree on the work and the look",
        blocks: [
          {
            ordered: true,
            list: [
              {
                title: "A first conversation",
                body: "You walk me through a working day, from opening to closing. WhatsApp is enough.",
              },
              {
                title: "A written offer",
                body: "It lists what will be built, how long it takes and the price. Look for what is not in it too, and ask before you agree.",
              },
              {
                title: "The look",
                body: "Send me a site or program you like and one you do not, with one sentence on why. That tells me more than a word like “modern” or “simple”.",
              },
              {
                title: "Demos along the way",
                body: "You see the system as it is built and correct the direction while changes are still easy.",
              },
              {
                title: "Launch",
                body: "I set it up with your data, train your team and stay available afterwards.",
              },
            ],
          },
        ],
      },
      {
        heading: "Write this down before asking anyone for an offer",
        blocks: [
          {
            ordered: true,
            list: [
              "What your business does and how many branches it has.",
              "Who will use the system, and what each of them does.",
              "The transaction you repeat most in a day, step by step.",
              "What wastes the most time or money now.",
              "What you work on today: paper, Excel or software.",
              "The devices you already have.",
              "What must work from day one, and what can wait.",
            ],
          },
          "Copy the list, write a sentence or two next to each line, and send it to me or to anyone else. If an offer comes back as a single number with no breakdown of what it covers, ask for the breakdown before you compare it with another.",
        ],
      },
    ],
    seoTitle: "What decides the time and cost of a custom system?",
    seoDescription:
      "Why one 59-screen system took seven months and a 57-page one took three, and seven lines to write before you ask for an offer.",
    whatsappMessage: "Hi Kirollos, I read your article about system time and cost and I'd like to tell you about my project.",
  },
};

const content: Record<Locale, Record<ArticleSlug, ArticleText>> = { en, ar: articlesAr };

function build(locale: Locale): Article[] {
  return definitions.map((definition) => ({
    ...definition,
    ...content[locale][definition.slug],
    updated: pageUpdated[`/articles/${definition.slug}`] ?? definition.published,
  }));
}

const articles: Record<Locale, Article[]> = { en: build("en"), ar: build("ar") };

export function getArticles(locale: Locale): Article[] {
  return articles[locale];
}

export function getArticle(locale: Locale, slug: string): Article | undefined {
  return articles[locale].find((article) => article.slug === slug);
}

/** Articles worth reading next to one solution page. */
export function getArticlesForSolution(locale: Locale, slug: SolutionSlug): Article[] {
  return articles[locale].filter((article) => article.solutions.includes(slug));
}

/** Slugs are the same in every language. */
export const articleSlugs: string[] = definitions.map((definition) => definition.slug);
