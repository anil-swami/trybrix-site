// Every word and link on the site lives here. Edit this file to change the content; components only lay it out.
// TryBrix brand (30 Nov 2026, Ani's choices): web studio + free tools, "Build, launch and grow online.",
// businesses anywhere, brand first (the founder's name only in About, the CV and structured data).
// Services: websites, web apps, Google setup & SEO, ads & digital marketing. No graphic-design or video services.

export type Tint = 'indigo' | 'teal' | 'amber' | 'pink' | 'sky' | 'violet' | 'green' | 'coral';

export const site = {
  name: 'TryBrix',
  tagline: 'Build, launch and grow online.',
  url: 'https://trybrix.site',
  title: 'TryBrix · Websites, apps and free tools for growing businesses',
  description:
    'TryBrix helps businesses build, launch and grow online: fast websites, web apps, Google setup, SEO and ads, plus free online tools. Based in Gurugram, India.',
  location: 'Gurugram, India',
  email: 'anilswami5388@gmail.com',
  // The person behind TryBrix. Shown in About and in structured data only.
  founder: { name: 'Anil Swami', role: 'Founder' },
  // Square brand logo for search engines (structured data) and the link-preview image (1200 x 630).
  // Both are made from scripts/brand.html by `npm run brand`.
  logo: '/logo.png',
  ogImage: '/og-image.png',
  // Leave the number empty to hide every WhatsApp button. Format: country code + number, digits only (e.g. 919812345678).
  whatsapp: { number: '', message: 'Hi TryBrix, I saw your website and would like a quote.' },
  links: {
    linkedin: 'https://www.linkedin.com/in/anil-swami-5044bb176/',
    github: 'https://github.com/anil-swami',
    youtube: 'https://www.youtube.com/@Technly-990/',
    tools: 'https://tools.trybrix.site/',
  },
  // The resume PDF (/anil-swami-resume.pdf) is still served but not linked: it is a marketing CV with a personal
  // phone number. Tech-only CV, generated from scripts/cv.html by `npm run cv`.
  cv: '/anil-swami-cv.pdf',
  // Google AdSense publisher ID (also in public/ads.txt). The script goes in every page's <head>.
  adsense: { client: 'ca-pub-1931212408089557' },
  // Google Analytics 4 measurement ID (shared with tools.trybrix.site). Guide: C:\Ani\Ani_list\guides\google-analytics.
  analytics: { id: 'G-KSTDZ8NW75' },
  // Header button (desktop and phone menu): the free tools site.
  headerCta: { label: 'Free tools', href: 'https://tools.trybrix.site/' },
  // The founder's 3D portfolio, kept as its own site.
  play: { label: "Let's play", href: 'https://3d.trybrix.site/', title: "Our founder's 3D driving-game portfolio" },
  nav: [
    { label: 'Services', href: '/#services' },
    { label: 'Work', href: '/#work' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Tools', href: '/#tools' },
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: '/#contact' },
  ],

  // Headings, intros and button labels for each section of the home page.
  sections: {
    work: { eyebrow: 'Selected work', title: 'Real websites,', highlight: 'live on the internet', intro: 'Built by the TryBrix founder for businesses he works with. Open them, click around, check the speed on your phone.', moreTitle: "More we've built", siteLink: 'Visit the live site',
      projectsTitle: 'Projects', projectsIntro: 'Demo websites and apps we built to show what is possible. The businesses are made up; the code is real, so open them and click around.', demoLink: 'Live demo', techLabel: 'Tech stack' },
    services: { eyebrow: 'Services', title: 'Everything you need to', highlight: 'build, launch and grow', intro: 'Start with one service or combine them. You always talk directly to the person doing the work.', cta: 'Get a quote' },
    tools: { eyebrow: 'Free tools', title: 'Free tools,', highlight: 'no sign-up', intro: 'Small, private tools for everyday tasks. They run in your browser, so nothing you add is uploaded.', cta: 'See all free tools', open: 'Open tool' },
    process: { eyebrow: 'How it works', title: 'From first call to', highlight: 'live and growing' },
    why: { eyebrow: 'Why TryBrix', title: 'Built to work as hard as', highlight: 'you do', intro: 'Most small-business websites are slow, hard to find on Google and impossible to update. Ours are built the other way round.', cta: 'Get a quote' },
    ai: { eyebrow: 'AI corner', title: 'We explain AI, and', highlight: 'build with it', intro: 'Our YouTube channel, and the tools we have made with AI coding assistants.', builtTitle: "Things we've built with AI", subscribe: 'Subscribe on YouTube', watch: 'Watch Shorts' },
    about: { eyebrow: 'About', stackTitle: 'What we build with', cta: 'Work with us', cvLabel: "Founder's CV (PDF)" },
    faq: { eyebrow: 'FAQ', title: 'Questions business owners', highlight: 'ask us', intro: 'Something else on your mind? Send us an email, we usually reply the same day.', cta: 'Email us' },
    contact: { title: "Let's grow your", highlight: 'business online', text: "Tell us what you need: a website, an app, Google setup or ads. We'll reply with a clear plan and a fixed quote.", cta: 'Email us for a quote', subject: 'TryBrix quote' },
    notFound: { eyebrow: 'Error 404', title: 'Page not', highlight: 'found', text: "This page doesn't exist, or it moved when the site was rebuilt. Here are some ways back.", home: 'Back to home', work: 'See our work', contact: 'Contact us', playHint: "Looking for our founder's 3D driving-game portfolio?" },
    footer: {
      blurb: 'TryBrix helps businesses build, launch and grow online: websites, apps, Google setup, ads and free tools. Based in Gurugram, India, working with clients anywhere.', explore: 'Explore', contact: 'Get in touch', follow: 'Follow', credit: 'Designed and built by TryBrix, with Astro.',
      // Bottom-row links: the free tools site and its policies (they cover trybrix.site too).
      legal: [
        { label: 'Free tools', href: 'https://tools.trybrix.site/' },
        { label: 'Privacy', href: 'https://tools.trybrix.site/privacy/' },
        { label: 'Terms', href: 'https://tools.trybrix.site/terms/' },
      ],
    },
  },

  hero: {
    ctaPrimary: 'Get a quote',
    ctaSecondary: 'See our work',
    // The two floating chips beside the monogram.
    visualChips: ['Loads in a blink', 'Found on Google'],
    eyebrow: 'TryBrix · Websites, apps, Google & ads',
    title: 'Build, launch and grow your business',
    highlight: 'online',
    text: 'TryBrix builds fast websites and web apps, sets you up on Google, runs your ads, and makes free online tools anyone can use. AI helps us move fast; a person checks every line.',
    chips: ['Mobile-first', 'Built to rank', 'You own everything'],
  },

  // Factual numbers only. Ani confirms these before launch.
  stats: [
    { n: 5, suffix: '+', label: 'Years building for the web', icon: 'Clock', tint: 'coral' as Tint },
    { n: 2, suffix: '', label: 'Live business websites', icon: 'Globe', tint: 'indigo' as Tint },
    { n: 10, suffix: '+', label: 'Web apps and tools built', icon: 'Wrench', tint: 'teal' as Tint },
    { n: 3, suffix: '', label: 'Free online tools', icon: 'Gift', tint: 'pink' as Tint },
  ],

  work: [
    {
      slug: 'salsteel',
      name: 'SAL Steel',
      url: 'https://salsteel.co.in',
      domain: 'salsteel.co.in',
      kind: 'Company website',
      tint: 'indigo' as Tint,
      summary: 'A new, fast website for an integrated steel plant in Gujarat, launched with analytics and Google Search Console from day one.',
      did: ['Designed and built the site in Node.js', 'Deployed on GoDaddy straight from GitHub', 'Connected GA4 and Google Search Console', 'Wrote owner, developer and launch guides'],
      tech: ['Node.js', 'GitHub', 'GoDaddy', 'GA4', 'Search Console'],
    },
    {
      slug: 'mysaanchi',
      name: 'Saanchi',
      url: 'https://mysaanchi.com',
      domain: 'mysaanchi.com',
      kind: 'CSR website',
      tint: 'coral' as Tint,
      summary: "Moved a women's-training charity site and its email off a hacked server to clean, secure hosting, then set up a blog of 58 articles.",
      did: ['Moved the website and email off a hacked host', 'Fixed DNS so site and email point to the new host', 'Made the contact form send through the host\'s mail gateway', 'Published 58 articles on health and education'],
      tech: ['Node.js', 'GoDaddy', 'DNS', 'Email', 'GitHub'],
    },
  ],
  // Demo projects, hosted at projects.trybrix.site (repo C:\Ani\TryBrix\projects.trybrix.site; source in
  // C:\Ani\Antigravity and C:\Ani\Codex). Screenshots: public/projects/<slug>.jpg, copied from that repo's site/shots/.
  projects: [
    {
      slug: 'zavia-journeys',
      name: 'Zavia Journeys',
      kind: 'Travel website · demo',
      tint: 'amber' as Tint,
      url: 'https://projects.trybrix.site/zavia-journeys/',
      summary: 'A fast landing page for a boutique travel and heritage-stays company: destinations, packages priced in INR and USD, how it works and reviews.',
      tech: ['Astro', 'TypeScript', 'CSS', 'Lucide icons', 'Google Antigravity (AI)'],
    },
    {
      slug: 'goodfolk',
      name: 'Goodfolk',
      kind: 'Food-ordering web app · demo',
      tint: 'green' as Tint,
      url: 'https://projects.trybrix.site/goodfolk/',
      summary: 'A food-ordering app for a neighbourhood marketplace: delivery or pickup, dish filters, favourites, and a bag with quantities and a running subtotal.',
      tech: ['HTML', 'CSS', 'JavaScript', 'No framework', 'OpenAI Codex (AI)'],
    },
  ],
  more: [
    { name: 'Desktop Pet "Pip"', text: 'A tiny cartoon pet for the Windows desktop that walks, naps, sits on icons and reacts to the mouse. Open source.', tech: ['Electron', 'JavaScript'], url: 'https://github.com/anil-swami', link: 'View on GitHub', icon: 'Cat', tint: 'violet' as Tint },
    { name: 'More on GitHub', text: 'Dashboards, small tools and experiments that turn repeated tasks into one click.', tech: ['Node.js', 'React', 'Astro'], url: 'https://github.com/anil-swami', link: 'Open GitHub', icon: 'GitBranch', tint: 'teal' as Tint },
  ],

  services: [
    { title: 'Websites', text: 'New business websites, and redesigns of old, slow or hacked ones: fast, mobile-first and ready for Google.', icon: 'MonitorSmartphone', tint: 'indigo' as Tint },
    { title: 'Web apps & dashboards', text: 'Custom tools, booking and order systems, dashboards and internal apps that turn repeated work into one click.', icon: 'LayoutDashboard', tint: 'coral' as Tint },
    { title: 'Google setup & SEO', text: 'Search Console, Analytics, Business Profile, page titles and speed fixes, as a one-time setup or a monthly care plan.', icon: 'Search', tint: 'teal' as Tint },
    { title: 'Ads & digital marketing', text: 'Google and Meta ad campaigns with conversion tracking set up properly, so you can see what your spend brings in.', icon: 'Megaphone', tint: 'amber' as Tint },
  ],

  // The free tools on tools.trybrix.site, featured on the home page.
  tools: [
    { name: 'Image compressor', text: 'Compress a photo or signature to an exact size like 20 KB or 50 KB, with presets for exam and PAN forms.', url: 'https://tools.trybrix.site/image-compressor/', icon: 'ImageDown', tint: 'indigo' as Tint },
    { name: 'QR code maker', text: 'Make QR codes for UPI payments, Wi-Fi, WhatsApp and links, then download them to print or share.', url: 'https://tools.trybrix.site/qr-code-generator/', icon: 'QrCode', tint: 'coral' as Tint },
    { name: 'GST calculator', text: 'Add or remove GST at the new rates, see the CGST, SGST or IGST split, and make a bill with several items.', url: 'https://tools.trybrix.site/gst-calculator/', icon: 'Calculator', tint: 'teal' as Tint },
  ],

  steps: [
    { title: 'Free call', text: 'Tell us about your business and what you need online.', icon: 'PhoneCall', tint: 'sky' as Tint },
    { title: 'Plan & quote', text: 'You get the plan, timeline and a fixed price. No surprises later.', icon: 'ClipboardList', tint: 'violet' as Tint },
    { title: 'Build & review', text: 'We build it and share a live preview link. You comment, we adjust.', icon: 'Code', tint: 'coral' as Tint },
    { title: 'Launch & grow', text: 'We put it live, connect Google, and help you grow with SEO and ads.', icon: 'Rocket', tint: 'green' as Tint },
  ],

  why: [
    { title: 'Fast on every phone', text: 'Light, modern code instead of heavy page builders, so pages open in a blink.', icon: 'Zap', tint: 'amber' as Tint },
    { title: 'Built to be found', text: 'Clean structure, page titles and Google tools set up from the first day.', icon: 'TrendingUp', tint: 'teal' as Tint },
    { title: 'You own everything', text: 'Your domain, hosting, code and ad accounts stay in your name. No lock-in.', icon: 'KeyRound', tint: 'indigo' as Tint },
    { title: 'AI-assisted, human-checked', text: 'We use AI to work faster and check every line by hand, so you get more in less time.', icon: 'Sparkles', tint: 'pink' as Tint },
  ],

  ai: {
    channel: {
      name: 'Technly',
      tagline: 'AI explained simply',
      text: 'Short, clear explainers on AI tools and ideas, with Indian examples. New Shorts every week.',
      url: 'https://www.youtube.com/@Technly-990/',
      shortsUrl: 'https://www.youtube.com/@Technly-990/shorts',
    },
    // Top Shorts by views (Nov 2026). They open the channel's Shorts page.
    shorts: [
      { title: 'Claude Code folder structure', views: '1.6K views', tint: 'indigo' as Tint },
      { title: 'Chatbot vs AI agent', views: '960 views', tint: 'coral' as Tint },
      { title: 'Why AI needed MCP', views: '930 views', tint: 'teal' as Tint },
    ],
    built: [
      { name: 'Grain-particle hero', text: 'The TryBrix mark at the top of this page: thousands of particles that react to your mouse and drift away as you scroll.', icon: 'Sparkle', tint: 'coral' as Tint },
      { name: 'Idea HQ dashboard', text: 'A project dashboard for ideas, to-dos, design kits and progress, saved to one file and run on a laptop.', icon: 'LayoutDashboard', tint: 'indigo' as Tint },
      { name: 'Hand-drawn video pipeline', text: 'Type a topic, get a whiteboard explainer video: script, voice, drawing-hand animation and thumbnail.', icon: 'Clapperboard', tint: 'amber' as Tint },
      { name: 'VoiceStudio', text: 'An offline voice-over studio that turns scripts into natural voice-overs without the cloud.', icon: 'AudioLines', tint: 'teal' as Tint },
    ],
  },

  about: {
    title: 'About TryBrix',
    paragraphs: [
      'TryBrix is a small web studio founded by Anil Swami, an electrical engineer who moved into web development. For about five years he has built websites, web apps and dashboards, from the first sketch to going live.',
      'Whenever a task repeats, we turn it into a simple tool; that is where our free tools come from. We build with modern frameworks and AI coding tools, and check every line before it goes live.',
    ],
    stack: [
      { group: 'Front end', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Astro'] },
      { group: 'Back end', items: ['Node.js', 'Express', 'Next.js'] },
      { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'SQLite', 'Prisma'] },
      { group: 'Hosting & tools', items: ['Git', 'GitHub', 'GoDaddy', 'Cloudflare', 'DNS'] },
      { group: 'Google & ads', items: ['Search Console', 'GA4', 'Tag Manager', 'Google Ads', 'Meta Ads'] },
      { group: 'AI', items: ['Claude Code', 'Claude', 'ChatGPT'] },
    ],
    education: 'Founder: B.Tech, Electrical Engineering (2019) · Front-end Web Development (2020)',
  },

  faqs: [
    { q: 'How much does it cost?', a: 'It depends on what you need. Tell us and we will send a fixed quote within a day or two, so you know the full price before we start. Ad budgets are paid by you directly to Google or Meta.' },
    { q: 'How long does a website take?', a: 'A typical small-business website takes two to four weeks, depending on how quickly the content and feedback come in. Google setup takes a few days.' },
    { q: 'What do I need to give you?', a: 'Your logo, rough notes about your services, and photos if you have them. We can help write the text. If you already have a domain or hosting, share access and we will handle the rest.' },
    { q: 'Can I update the website myself?', a: 'Yes. We can add a simple editor for your blog or news, and small text changes are included in the care plan.' },
    { q: 'Do I own the website, domain and ad accounts?', a: 'Yes. The domain, hosting, code and ad accounts are in your name. We set things up so you are never locked in to us.' },
  ],
};

/** WhatsApp chat link, or null while no number is set (buttons then hide themselves). */
export const whatsappLink = (message = site.whatsapp.message): string | null =>
  site.whatsapp.number ? `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}` : null;
