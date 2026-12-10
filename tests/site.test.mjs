import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';

const file = (p) => new URL(`../${p}`, import.meta.url);
const html = readFileSync(file('dist/index.html'), 'utf8');
const count = (re) => (html.match(re) || []).length;
// Counts elements carrying this exact class token (not BEM children like name__icon).
const countClass = (name) => count(new RegExp(`class="(?:[^"]*\\s)?${name}(?:\\s[^"]*)?"`, 'g'));

// ---------- Task 1: skeleton ----------
test('page basics: title, description, one h1, language', () => {
  assert.match(html, /<title>TryBrix · [^<]*<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]{50,}"/);
  assert.equal(count(/<h1[\s>]/g), 1);
  assert.match(html, /<html lang="en-IN"/);
});

test('email links use the official TryBrix address, never a personal one', () => {
  assert.ok(html.includes('href="mailto:hello@trybrix.site"'));
  assert.ok(!/gmail\.com/i.test(html));
});

test('no WhatsApp links while no number is set', () => {
  assert.ok(!html.includes('wa.me'));
});

test('phone menu button exposes aria-expanded', () => {
  assert.match(html, /<button[^>]*class="[^"]*menu-toggle[^"]*"[^>]*aria-expanded="false"/);
});

test('client preview survives; the CV and resume PDFs are gone', () => {
  assert.equal(readFileSync(file('dist/accountscall/index.html'), 'utf8'), readFileSync(file('public/accountscall/index.html'), 'utf8'));
  // the new Accounts Call site (built with BASE_PATH=/accountscall/), replacing the classic/animated options on 10 Dec 2026
  for (const pg of ['services', 'services/virtual-cfo', 'about', 'blog', 'contact', 'faqs']) assert.ok(existsSync(file(`dist/accountscall/${pg}/index.html`)), pg);
  assert.match(readFileSync(file('dist/accountscall/index.html'), 'utf8'), /<meta name="robots" content="noindex,nofollow">/);
  assert.deepEqual(readdirSync(file('dist')).filter((n) => n.endsWith('.pdf')), [], 'no PDFs on the site');
});

test('old 3D build output is gone', () => {
  assert.ok(!existsSync(file('dist/assets')), 'dist/assets from the Vite build should not exist');
  // simple.html now exists on purpose, as a redirect (tested below); it must not be the old 3D page.
  assert.ok(!readFileSync(file('dist/simple.html'), 'utf8').includes('/assets/'), 'simple.html is not the old 3D page');
});

// ---------- Task 2: home sections ----------
test('home has every section', () => {
  for (const id of ['work', 'services', 'pricing', 'tools', 'process', 'why', 'about', 'faq', 'contact']) assert.match(html, new RegExp(`<section[^>]*id="${id}"`), id);
});

test('selected work: two cards linking straight to the live sites (no case-study pages)', () => {
  assert.equal(countClass('case-card'), 2 + site.projects.length); // 2 live client sites + demo projects
  for (const s of ['https://salsteel.co.in', 'https://mysaanchi.com']) assert.ok(html.includes(`href="${s}"`), s);
  assert.ok(!html.includes('/work/'), 'no links to case-study pages');
  assert.ok(!/case study/i.test(html), 'no "Case study" wording');
});

test('AI corner and "More we\'ve built" are hidden for now', () => {
  assert.ok(!/<section[^>]*id="ai"/.test(html), 'no AI corner section');
  assert.ok(!html.includes("More we've built") && !html.includes('More we&#39;ve built'), 'no "More we\'ve built" block');
  assert.ok(!html.includes('class="more'), 'no more-cards');
});

test('no personal details: founder name, CV, LinkedIn, GitHub or 3D-portfolio link', () => {
  for (const w of ['Founder', 'founder', 'linkedin.com', 'github.com', 'gmail.com', '3d.trybrix.site', 'B.Tech', '.pdf']) assert.ok(!html.includes(w), w);
  assert.ok(!readFileSync(file('dist/404.html'), 'utf8').includes('3d.trybrix.site'), '404 has no 3D link');
});

test('pricing: 8 plans with "from" prices, the presence pack, and the no-GST note', () => {
  assert.equal(countClass('price-card'), 8);
  for (const p of ['₹9,999', '₹24,999', '₹59,999', '₹40,000', '₹999', '₹5,999', '₹4,999', '₹1,499']) assert.ok(html.includes(p), p);
  assert.ok(html.includes('Online Presence Pack'));
  assert.ok(html.includes('No GST is added'));
  assert.match(html, /<a href="\/#pricing"[^>]*>Pricing<\/a>/);
});

test('about: generic TryBrix text and the technology we deliver with', () => {
  const about = html.match(/<section[^>]*id="about"[\s\S]*?<\/section>/)[0];
  assert.ok(about.includes('Technology we use to deliver'));
  for (const g of site.about.stack) assert.ok(about.includes(g.group.replace('&', '&amp;')), g.group);
  for (const pt of site.about.points) assert.ok(about.includes(pt), pt);
});

test('4 services, 4 steps, 5 FAQs, 4 counters', () => {
  assert.equal(countClass('service-card'), 4);
  assert.equal(countClass('step'), 4);
  assert.equal(count(/<details[\s>]/g), 5);
  assert.equal(count(/data-count="\d+"/g), 4);
});

test('footer still links the Technly channel', () => {
  assert.ok(html.includes('href="https://www.youtube.com/@Technly-990/"'));
});

test('no design or video services, and no Accounts Call', () => {
  for (const w of [/graphic design/i, /\bcanva\b/i, /accountscall/i, /accounts call/i]) assert.ok(!w.test(html), String(w));
});

// ---------- Task 3: SEO ----------
test('structured data: TryBrix organisation with logo, website name and the service; no Person', () => {
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => [].concat(JSON.parse(m[1])['@graph'] || JSON.parse(m[1])));
  const org = ld.find((d) => d['@type'] === 'Organization');
  assert.equal(org?.name, 'TryBrix');
  assert.equal(org.logo.url, 'https://trybrix.site/logo.png');
  assert.equal(org.email, 'hello@trybrix.site');
  assert.ok(!org.founder, 'no founder');
  assert.equal(ld.find((d) => d['@type'] === 'WebSite')?.name, 'TryBrix');
  assert.ok(!ld.find((d) => d['@type'] === 'Person'), 'no Person');
  assert.ok(ld.find((d) => d['@type'] === 'ProfessionalService'), 'ProfessionalService');
});

test('canonical points at trybrix.site', () => {
  assert.ok(html.includes('<link rel="canonical" href="https://trybrix.site/">'));
});

// Every heading and intro comes from src/data/site.ts (CLAUDE.md rule: no text in components).
import { site } from "../src/data/site.ts";
import { MARK, markSvg } from "../src/data/brand.ts";
test("section headings and intros come from the content file", () => {
  assert.ok(site.sections, "site.sections exists");
  const notFoundHtml = readFileSync(file("dist/404.html"), "utf8");
  for (const [key, sec] of Object.entries(site.sections)) {
    if (key === "ai") continue; // AI corner is hidden for now (10 Dec 2026)
    const page = key === "notFound" ? notFoundHtml : html; // the 404 wording lives on the 404 page
    for (const field of ["eyebrow", "title", "highlight"]) {
      const v = sec[field];
      // Astro writes apostrophes as &#39; in HTML.
      if (v) assert.ok(page.includes(v) || page.includes(v.replaceAll("'", "&#39;")), key + "." + field + ": " + v);
    }
  }
});

// ---------- Sitemap, robots, old /simple address, 404 ----------
const read = (p) => readFileSync(file(`dist/${p}`), 'utf8');

test('sitemap lists the home page and no client preview', () => {
  const xml = read('sitemap.xml');
  assert.match(xml, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.ok(xml.includes('<loc>https://trybrix.site/</loc>'));
  assert.ok(!xml.includes('accountscall'));
});

test('robots.txt allows the site, hides the client preview, points to the sitemap', () => {
  const txt = read('robots.txt');
  assert.match(txt, /User-agent: \*/);
  assert.match(txt, /Disallow: \/accountscall\//);
  assert.match(txt, /Sitemap: https:\/\/trybrix\.site\/sitemap\.xml/);
});

test('old /simple addresses send visitors to the home page', () => {
  for (const p of ['simple/index.html', 'simple.html']) {
    const h = read(p);
    assert.match(h, /<meta http-equiv="refresh" content="0; url=\/"/, p);
    assert.ok(h.includes('<meta name="robots" content="noindex'), `${p} noindex`);
    assert.ok(h.includes('<link rel="canonical" href="https://trybrix.site/">'), `${p} canonical`);
    assert.ok(h.includes('href="/"'), `${p} has a plain link home`);
  }
});

test('404 page: on-brand, not indexed, with ways back', () => {
  const h = read('404.html');
  assert.match(h, /not found/i);
  assert.ok(h.includes('<meta name="robots" content="noindex'));
  assert.equal((h.match(/<h1[\s>]/g) || []).length, 1);
  for (const href of ['href="/"', 'href="/#work"', 'href="/#contact"']) assert.ok(h.includes(href), href);
});

// ---------- Footer: links to the free tools and the privacy policy (AdSense reviewers look for both) ----------
test('footer links to the free tools and the privacy policy', () => {
  const footer = html.slice(html.indexOf('<footer'));
  assert.ok(footer.includes('href="https://tools.trybrix.site/"'), 'Free tools link');
  assert.ok(footer.includes('href="https://tools.trybrix.site/privacy/"'), 'Privacy link');
  assert.ok(footer.includes('href="https://tools.trybrix.site/terms/"'), 'Terms link');
});

// ---------- AdSense (publisher ca-pub-1931212408089557) and the Free tools menu button ----------
test('AdSense code is in the head of every page, and ads.txt authorises Google', () => {
  for (const page of ['dist/index.html', 'dist/404.html']) {
    const h = readFileSync(file(page), 'utf8');
    const head = h.slice(0, h.indexOf('</head>'));
    assert.match(head, /<script async src="https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js\?client=ca-pub-1931212408089557" crossorigin="anonymous"><\/script>/, page);
  }
  const ads = readFileSync(file('dist/ads.txt'), 'utf8');
  assert.match(ads, /^google\.com, pub-1931212408089557, DIRECT, f08c47fec0942fa0$/m);
});

test('main menu button is "Free tools" (replaces "Get a quote")', () => {
  const header = html.slice(html.indexOf('<header'), html.indexOf('</header>'));
  assert.equal((header.match(/href="https:\/\/tools\.trybrix\.site\/"[^>]*>Free tools/g) || []).length, 2, 'desktop + phone menu');
  assert.doesNotMatch(header, /Get a quote/);
});

// ---------- Google Analytics (G-KSTDZ8NW75, shared with tools.trybrix.site) ----------
test('Google Analytics loads with Europe/UK consent defaults, without query strings', () => {
  for (const page of ['dist/index.html', 'dist/404.html']) {
    const h = readFileSync(file(page), 'utf8');
    const head = h.slice(0, h.indexOf('</head>'));
    assert.match(head, /<script async src="https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=G-KSTDZ8NW75"><\/script>/, page);
    const consent = head.indexOf("gtag('consent', 'default'");
    assert.match(head, /id = "G-KSTDZ8NW75"/, page); // passed in from src/data/site.ts
    assert.ok(consent > 0 && head.indexOf("gtag('config', id") > consent, page);
    assert.ok(head.includes("'GB'") && head.includes("'DE'"), page);
    assert.match(head, /page_location: location\.origin \+ location\.pathname/, page);
  }
});

// ---------- TryBrix brand ----------
test('brand: TryBrix logo, H1 with the brand line, Block B mark everywhere', () => {
  assert.match(html, /class="logo__name"[^>]*>TryBrix</);
  assert.match(html, /<h1[^>]*>Build, launch and grow your business <span[^>]*>online<\/span><\/h1>/);
  // The same mark (src/data/brand.ts) in the header logo, the hero fallback and the favicon.
  for (const p of MARK.parts) assert.ok(html.split(p.d).length - 1 >= 3, `mark part in logo, footer logo and hero: ${p.fill}`);
  assert.equal(readFileSync(file('dist/favicon.svg'), 'utf8').trim(), markSvg());
});

test('link preview: large image card with a 1200 x 630 PNG, and a 512 x 512 logo', () => {
  assert.ok(html.includes('<meta property="og:image" content="https://trybrix.site/og-image.png">'));
  assert.ok(html.includes('<meta name="twitter:card" content="summary_large_image">'));
  const size = (p) => { const b = readFileSync(file(`dist/${p}`)); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };
  assert.deepEqual(size('og-image.png'), [1200, 630]);
  assert.deepEqual(size('logo.png'), [512, 512]);
});

test('free tools section links to each tool and the tools home', () => {
  assert.equal(countClass('tool-card'), 3);
  for (const u of ['image-compressor/', 'qr-code-generator/', 'gst-calculator/', '']) assert.ok(html.includes(`href="https://tools.trybrix.site/${u}"`), u);
});

test('projects: each demo has a screenshot, its tech stack and a live-demo link on projects.trybrix.site', () => {
  assert.match(html, /id="projects"/);
  for (const p of site.projects) {
    assert.ok(html.includes(`href="https://projects.trybrix.site/${p.slug}/"`), p.slug);
    assert.ok(existsSync(file(`dist/projects/${p.slug}.jpg`)), `screenshot ${p.slug}`);
    for (const t of p.tech) assert.ok(html.includes(`<li>${t}</li>`) || html.includes(`>${t}</li>`), `${p.slug}: ${t}`);
  }
});

test('favicons: Block B logo as SVG, ICO, 32px PNG and Apple icon, all linked', () => {
  for (const f of ['favicon.svg', 'favicon.ico', 'favicon-32.png', 'apple-touch-icon.png']) assert.ok(existsSync(file(`dist/${f}`)), f);
  for (const h of ['href="/favicon.ico"', 'href="/favicon-32.png"', 'rel="apple-touch-icon" href="/apple-touch-icon.png"']) assert.ok(html.includes(h), h);
});
