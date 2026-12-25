// Draws the picture that shows up when a page is shared on WhatsApp, Facebook
// or LinkedIn: 1200x630, with the page title and the site owner's name, one per
// language. The words come from src/content, so they always match the pages.
//
//   npm run share-images
//
// Run it after adding a project, service, solution or article, and after
// changing one of their titles or cover screenshots. It needs an internet
// connection (for the Arabic typefaces) and Edge or Chrome, which draws the
// cards; set BROWSER_PATH if yours is installed somewhere unusual.
//
// English cards are written to public/og, Arabic ones to public/og/ar, under
// the same path as the page. `shareImage` in src/lib/seo.ts picks the file.

import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { registerHooks } from "node:module";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";
import sharp from "sharp";

const run = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");

const WIDTH = 1200;
const HEIGHT = 630;
/** Cards drawn in one go, stacked on a single page. Browsers cannot capture a page taller than 16384px. */
const CARDS_PER_PAGE = 20;

// ---------------------------------------------------------------- content

// Lets Node read the site's TypeScript directly, including its "@/" imports.
registerHooks({
  resolve(specifier, context, next) {
    if (!specifier.startsWith("@/")) return next(specifier, context);
    return next(pathToFileURL(path.join(root, "src", `${specifier.slice(2)}.ts`)).href, context);
  },
});

const load = (file) => import(pathToFileURL(path.join(root, "src", file)).href);
const [{ locales, localePath, localeInfo, fill }, { getDictionary }, { getProjects }, { getServices }, { getSolutions }, { getArticles }] =
  await Promise.all(
    ["i18n/config.ts", "i18n/dictionaries.ts", "content/work.ts", "content/services.ts", "content/solutions.ts", "content/articles.ts"].map(load),
  );

/** Every card for one language. `shot` is a screenshot under public/images/work; without one the portrait is shown. */
function cardsFor(locale) {
  const t = getDictionary(locale);
  const covers = new Map(getProjects(locale).map((project) => [project.slug, `${project.slug}/${project.cover}`]));
  const shotPath = (ref) => ref && `${ref.project}/${ref.shot}`;

  return [
    { locale, path: "/home", home: true },
    ...getSolutions(locale).map((solution) => ({
      path: `/solutions/${solution.slug}`,
      label: t.nav.solutions,
      title: solution.title,
      line: solution.tagline,
      shot: shotPath(solution.cover),
    })),
    ...getServices(locale).map((service) => ({
      path: `/services/${service.slug}`,
      label: t.nav.services,
      title: service.title,
      shot: covers.get(service.projects[0]),
    })),
    ...getProjects(locale).map((project) => ({
      path: `/work/${project.slug}`,
      label: fill(t.home.leadMeta, { kind: t.project.kind[project.kind], status: project.status }),
      title: project.title,
      line: project.tagline,
      shot: covers.get(project.slug),
    })),
    ...getArticles(locale).map((article) => ({
      path: `/articles/${article.slug}`,
      label: t.nav.articles,
      title: article.title,
      shot: shotPath(article.shareShot),
    })),
  ].map((card) => ({ ...card, locale }));
}

// ---------------------------------------------------------------- drawing

/** Safe to put in HTML. Also keeps the Arabic "و" on the same line as the Latin word after it. */
const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/ و /g, " و\u00a0");
const fileUrl = (...parts) => pathToFileURL(path.join(...parts)).href;
const portrait = fileUrl(publicDir, "images", "kirollos-magdy.webp");

/** The two Arabic typefaces the site uses, embedded so the drawing never falls back to another font. */
async function arabicFonts() {
  const request = "https://fonts.googleapis.com/css2?family=Alexandria:wght@500;600;700&family=IBM+Plex+Sans+Arabic:wght@400;500&display=block";
  const get = async (url) => {
    // Google picks the font format from the browser name; this one gets woff2.
    const response = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 Chrome/140.0.0.0" } });
    if (!response.ok) throw new Error(`Could not download ${url}: ${response.status}`);
    return response;
  };
  const css = await (await get(request)).text();
  const urls = [...new Set([...css.matchAll(/url\((https:[^)]+)\)/g)].map((match) => match[1]))];
  if (urls.length === 0) throw new Error("Google Fonts returned no font files.");
  const files = await Promise.all(
    urls.map(async (url) => [url, `data:font/woff2;base64,${Buffer.from(await (await get(url)).arrayBuffer()).toString("base64")}`]),
  );
  return files.reduce((text, [url, data]) => text.replaceAll(url, data), css);
}

async function styles() {
  const geist = await readFile(path.join(root, "node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2"));
  return `
${await arabicFonts()}
@font-face { font-family: Geist; font-weight: 100 900; src: url(data:font/woff2;base64,${geist.toString("base64")}); }
/* Same colours as the light theme in globals.css. */
* { box-sizing: border-box; margin: 0; }
body { width: ${WIDTH}px; background: #fff; }
.card { position: relative; width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; background: #fff; color: #0a0a0a;
  font: 400 22px/1.4 Geist; -webkit-font-smoothing: antialiased; }
.card:lang(ar) { font-family: "IBM Plex Sans Arabic"; line-height: 1.6; }
.text { position: absolute; inset-block: 0; inset-inline-start: 72px; width: 500px; display: flex; flex-direction: column; justify-content: center; }
.label { color: #5c5c58; }
h1 { margin-top: 14px; font-weight: 700; font-size: 60px; line-height: 1.05; letter-spacing: -0.04em; text-wrap: balance; }
:lang(ar) h1 { font-family: Alexandria; line-height: 1.35; letter-spacing: 0; }
.line { margin-top: 18px; font-size: 26px; font-weight: 500; line-height: 1.35; letter-spacing: -0.01em; text-wrap: pretty; }
:lang(ar) .line { line-height: 1.6; letter-spacing: 0; }
.by { margin-top: 38px; display: flex; align-items: center; gap: 14px; line-height: 1.3; }
.by img { width: 60px; height: 60px; border-radius: 50%; background: #f5f5f3; object-fit: cover; object-position: top; }
.by b { display: block; font-weight: 600; }
:lang(ar) .by b { font-family: Alexandria; font-size: 21px; }
.url { color: #2563eb; }
.dot { color: #2563eb; }
/* The screenshot runs off the outer edge of the card. */
.shot { position: absolute; top: 80px; inset-inline-end: 0; width: 560px; height: 470px; border: 1px solid #cfcfca; border-inline-end: 0;
  border-start-start-radius: 14px; border-end-start-radius: 14px; overflow: hidden; box-shadow: 0 24px 60px rgb(10 10 10 / 0.16); }
.shot img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: left top; }
.portrait { position: absolute; inset-inline-end: 79px; bottom: 56px; width: 370px; height: 452px; border-radius: 8px; overflow: hidden; }
.portrait img { display: block; width: 100%; height: 100%; object-fit: cover; }
.available { position: absolute; inset-inline-start: 12px; bottom: 12px; display: flex; align-items: center; gap: 9px; padding: 7px 13px;
  border-radius: 99px; background: #fff; font-size: 14px; font-weight: 500; }
.available::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: #17964f; }
.home .label { font-size: 17px; }
.home h1 { font-size: 112px; line-height: 0.9; letter-spacing: -0.05em; }
.home:lang(ar) h1 { margin-top: 6px; font-size: 96px; line-height: 1.2; letter-spacing: 0; }
/* The full stop after the name is drawn as a circle, as it is on the home page. */
.home .dot { display: inline-block; width: 0.14em; height: 0.14em; margin-inline-start: 0.05em; border-radius: 50%; background: #2563eb; color: transparent; font-size: inherit; line-height: 0; overflow: hidden; }
.home .line { margin-top: 26px; }
.home:lang(ar) .line { margin-top: 40px; }
.home .url { margin-top: 34px; }`;
}

function cardHtml(card) {
  const t = getDictionary(card.locale);
  const open = `<section class="card${card.home ? " home" : ""}" lang="${card.locale}" dir="${localeInfo[card.locale].dir}">`;
  const photo = (extra = "") => `<div class="portrait"><img src="${portrait}">${extra}</div>`;
  const dot = '<span class="dot">.</span>';

  if (card.home) {
    return `${open}
      <div class="text">
        <p class="label">${escape(t.hero.kicker)}</p>
        <h1>${t.hero.nameLines.map(escape).join("<br>")}${dot}</h1>
        <p class="line">${escape(t.hero.lead)}</p>
        <p class="url">kiromagdy.com</p>
      </div>
      ${photo(`<span class="available">${escape(t.hero.available)}</span>`)}
    </section>`;
  }

  return `${open}
    <div class="text">
      <p class="label">${escape(card.label)}</p>
      <h1 data-fit>${escape(card.title)}</h1>
      ${card.line ? `<p class="line">${escape(card.line)}</p>` : ""}
      <div class="by">
        ${card.shot ? `<img src="${portrait}">` : ""}
        <p><b>${escape(t.site.name)}${dot}</b><span class="url">kiromagdy.com</span></p>
      </div>
    </div>
    ${card.shot ? `<div class="shot"><img src="${fileUrl(publicDir, "images", "work", `${card.shot}.webp`)}"></div>` : photo()}
  </section>`;
}

// Long titles get smaller type until the text fits the card.
const fitScript = `document.fonts.ready.then(() => {
  for (const title of document.querySelectorAll("[data-fit]")) {
    const text = title.closest(".text");
    let size = parseFloat(getComputedStyle(title).fontSize);
    const tooBig = () => title.scrollWidth > title.clientWidth || text.scrollHeight > ${HEIGHT} ||
      [...text.children].reduce((sum, child) => sum + child.offsetHeight, 0) > 430;
    while (size > 34 && tooBig()) title.style.fontSize = --size + "px";
  }
});`;

function findBrowser() {
  const candidates = [
    process.env.BROWSER_PATH,
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ];
  const found = candidates.find((file) => file && existsSync(file));
  if (!found) throw new Error("No Edge or Chrome found. Set BROWSER_PATH to the browser's program file.");
  return found;
}

/** Draws one page of cards and cuts it into files. */
async function draw(cards, css, workDir) {
  const html = path.join(workDir, "cards.html");
  const png = path.join(workDir, "cards.png");
  await writeFile(html, `<!doctype html><meta charset="utf-8"><style>${css}</style><body>${cards.map(cardHtml).join("")}<script>${fitScript}</script>`);
  await run(
    findBrowser(),
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      `--user-data-dir=${path.join(workDir, "profile")}`,
      // A little larger than the cards: part of the window goes to its own frame.
      `--window-size=${WIDTH + 100},${HEIGHT * cards.length + 200}`,
      "--virtual-time-budget=8000",
      `--screenshot=${png}`,
      pathToFileURL(html).href,
    ],
    { timeout: 60_000 },
  );

  await Promise.all(
    cards.map(async (card, index) => {
      const target = path.join(publicDir, "og", `${localePath(card.locale, card.path)}.jpg`);
      await mkdir(path.dirname(target), { recursive: true });
      await sharp(png)
        .extract({ left: 0, top: index * HEIGHT, width: WIDTH, height: HEIGHT })
        .jpeg({ quality: 84, mozjpeg: true, chromaSubsampling: "4:4:4" })
        .toFile(target);
    }),
  );
}

const cards = locales.flatMap(cardsFor);
const css = await styles();
const tempDir = await mkdtemp(path.join(os.tmpdir(), "share-images-"));
try {
  const pages = [];
  for (let start = 0; start < cards.length; start += CARDS_PER_PAGE) pages.push(cards.slice(start, start + CARDS_PER_PAGE));
  await Promise.all(
    pages.map(async (page, index) => {
      const workDir = path.join(tempDir, String(index));
      await mkdir(workDir);
      await draw(page, css, workDir);
    }),
  );
  console.log(`${cards.length} share images written to public/og.`);
} finally {
  await rm(tempDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
