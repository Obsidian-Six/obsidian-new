/**
 * Content for the India and city landing pages.
 * Each page: keyword H1, 400+ words of body copy, services, process,
 * related case studies, FAQ and a contact call to action.
 *
 * Keep every claim provable. Do not add numbers here that a client
 * or a reviewer could not check against a real case study.
 */

export interface LandingSection {
  heading: string;
  paragraphs: string[];
}

export interface LandingService {
  name: string;
  href: string;
  summary: string;
}

export interface LandingPageData {
  path: string;
  /** Title without the brand. The layout adds "| Obsidian Six". Keep under ~46 chars. */
  metaTitle: string;
  /** Under 160 characters. */
  metaDescription: string;
  breadcrumb: string;
  eyebrow: string;
  h1: string;
  intro: string;
  sections: LandingSection[];
  servicesHeading: string;
  services: LandingService[];
  processHeading: string;
  process: { title: string; text: string }[];
  industries: string[];
  caseStudySlugs: string[];
  faq: { question: string; answer: string }[];
  ctaHeading: string;
  ctaText: string;
  areaServed: { type: "Country" | "City"; name: string };
  serviceType: string;
}

const PROCESS_MARKETING = [
  {
    title: "Audit and goals",
    text: "We look at your website, ads accounts, Google Business Profile and competitors, then agree on the numbers that matter to you: leads, sales or bookings.",
  },
  {
    title: "Plan",
    text: "You get a written plan for the first 90 days: which channels, which keywords, what budget and what we expect each month.",
  },
  {
    title: "Build and launch",
    text: "We fix the website, set up tracking, write the content and launch campaigns. Nothing goes live without your sign-off.",
  },
  {
    title: "Report and improve",
    text: "Monthly reports show spend, leads, cost per lead and rankings in plain language, followed by what we will change next month.",
  },
];

const PROCESS_WEB = [
  {
    title: "Scope",
    text: "We map your pages, features, payment and CRM needs into a fixed scope with a timeline and a single price.",
  },
  {
    title: "Design",
    text: "Wireframes and designs in Figma for desktop and mobile. You approve every screen before development starts.",
  },
  {
    title: "Develop and test",
    text: "Custom code in Next.js and React with an admin panel where you need one. We test on real phones and check page speed before launch.",
  },
  {
    title: "Launch and support",
    text: "We handle domain, hosting, SSL, redirects and Search Console, then hand over the code and logins. Support plans are available after launch.",
  },
];

const SERVICES_MARKETING: LandingService[] = [
  { name: "SEO", href: "/services/search-engine-optimisation", summary: "Technical fixes, on-page SEO, content and local SEO so you show up when customers search." },
  { name: "Performance marketing", href: "/services/performance-marketing", summary: "Google Ads and Meta Ads run for leads and sales, with proper conversion tracking." },
  { name: "Social media marketing", href: "/services/social-media-management", summary: "Instagram, Facebook and LinkedIn content, reels and posting, managed every week." },
  { name: "Branding", href: "/services/brand-consulting", summary: "Positioning, logo and brand guidelines so every touchpoint looks and sounds like you." },
  { name: "Content marketing", href: "/services/content-marketing", summary: "Blogs, landing pages and case studies written to rank and to convince." },
  { name: "Website development", href: "/services/web-development", summary: "Fast, custom-coded websites built to turn visitors into enquiries." },
];

const SERVICES_WEB: LandingService[] = [
  { name: "Website development", href: "/services/web-development", summary: "Business websites and landing pages in Next.js and React, built from scratch." },
  { name: "E-commerce development", href: "/services/e-commerce", summary: "Online stores with payment gateways, product catalogues and quick checkout." },
  { name: "Mobile app development", href: "/services/mobile-app-development", summary: "Android and iOS apps, from first design to Play Store and App Store." },
  { name: "UI/UX design", href: "/services/experience-design", summary: "Clear layouts and journeys that make it easy to enquire or buy." },
  { name: "AI and automation", href: "/services/ai-machine-learning", summary: "Chatbots, lead routing and workflow automation built into your site." },
  { name: "DevOps and hosting", href: "/services/devops-consulting", summary: "Hosting, deployment, backups and monitoring so the site stays fast and online." },
];

export const landingPages: Record<string, LandingPageData> = {
  "digital-marketing-agency-india": {
    path: "/digital-marketing-agency-india",
    metaTitle: "Digital Marketing Agency in India",
    metaDescription:
      "Obsidian Six is a digital marketing agency in India for SEO, Google and Meta ads, social media and branding. Offices in Mumbai and Bhopal. Book a free audit.",
    breadcrumb: "Digital Marketing Agency India",
    eyebrow: "Mumbai · Bhopal · Clients across India",
    h1: "Digital Marketing Agency in India",
    intro:
      "Obsidian Six helps Indian businesses get found online and turn that attention into enquiries and sales. We run SEO, Google Ads, Meta Ads, social media and branding from our offices in Mumbai and Bhopal, for clients in every part of the country.",
    sections: [
      {
        heading: "Marketing that is measured in leads and sales",
        paragraphs: [
          "Most businesses do not need more likes. They need more phone calls, more form fills and more orders. That is how we plan every engagement. Before we spend a rupee on ads or write a single blog post, we agree with you on what a good result looks like and set up tracking so both of us can see it.",
          "From there we pick the channels that fit your business. A D2C brand selling across India usually needs Meta Ads, Google Shopping and strong product pages. A school, clinic or real estate developer in one city needs local SEO, a well-kept Google Business Profile and lead ads. A B2B manufacturer needs LinkedIn, search ads on high-intent keywords and case studies that sales can share. We do not sell every service to every client.",
        ],
      },
      {
        heading: "Organic and paid, working together",
        paragraphs: [
          "Paid ads bring leads this week. SEO and content bring cheaper leads for years. We run both side by side, so the keywords that convert in Google Ads tell us what to write about, and the pages that rank reduce what you spend on ads over time.",
          "Social media sits in the middle. Reels, carousels and founder content build the trust that makes someone click your ad or call after finding you on Google. Our team plans, designs and posts that content every week, and community replies are handled the same day.",
        ],
      },
      {
        heading: "Why Indian businesses work with Obsidian Six",
        paragraphs: [
          "Our founder, Aadarsh Kumar, has spent more than seven years launching brands and fixing underperforming ones across Ayurveda and wellness, education, hospitality, real estate, travel and e-commerce. Strategy, design, development and ads sit in one team, so your website, campaigns and content are built to work together instead of being handed between three vendors.",
          "You talk to the people doing the work, you get reports in plain language, and you own every ad account, website and asset we build for you.",
        ],
      },
    ],
    servicesHeading: "Digital marketing services we offer across India",
    services: SERVICES_MARKETING,
    processHeading: "How we work",
    process: PROCESS_MARKETING,
    industries: ["Ayurveda and wellness", "Education and colleges", "Hospitality and hotels", "Real estate", "Travel and tourism", "E-commerce and D2C", "B2B and manufacturing", "Financial services"],
    caseStudySlugs: ["pachmarhi-ayurveda", "ten-on-ten-stays", "sweet-protection-custom-tech-ecommerce-performance-gear"],
    faq: [
      {
        question: "What does a digital marketing agency in India do?",
        answer:
          "A digital marketing agency plans and runs your online growth: SEO, Google and Meta ads, social media, content, email and WhatsApp marketing, and often the website itself. At Obsidian Six we also set up tracking so you can see which channel brings in leads and sales.",
      },
      {
        question: "How much do digital marketing services cost in India?",
        answer:
          "It depends on the channels, your market and how much content is needed. Ad budgets are paid directly to Google or Meta and are separate from our management fee. We share a fixed monthly quote after a free audit call, with no long lock-in.",
      },
      {
        question: "How long does it take to see results?",
        answer:
          "Paid ads can bring leads within the first two weeks. SEO usually takes three to six months to show steady growth, depending on competition and the state of your website.",
      },
      {
        question: "Do you only work with businesses in Mumbai and Bhopal?",
        answer:
          "No. Our offices are in Mumbai and Bhopal, but we work with clients across India and in the UAE. Most work happens over calls, WhatsApp and shared reports, and we can visit for shoots or workshops when needed.",
      },
      {
        question: "Will I own my ad accounts and website?",
        answer:
          "Yes. Ad accounts, Google Analytics, Search Console, the website code and all creative files are set up in your name. If you ever leave, everything stays with you.",
      },
    ],
    ctaHeading: "Get a free marketing audit",
    ctaText: "Tell us about your business and we will review your website, ads and search presence, then send you a short list of what to fix first.",
    areaServed: { type: "Country", name: "India" },
    serviceType: "Digital marketing",
  },

  "web-development-company-india": {
    path: "/web-development-company-india",
    metaTitle: "Web Development Company in India",
    metaDescription:
      "Custom websites, e-commerce stores and apps built in Next.js and React by Obsidian Six, a web development company in India. Fast, SEO-ready, yours to own.",
    breadcrumb: "Web Development Company India",
    eyebrow: "Custom code · Mumbai · Bhopal",
    h1: "Web Development Company in India",
    intro:
      "Obsidian Six designs and builds custom websites, e-commerce stores and web apps for Indian businesses. We write the code ourselves in Next.js and React, so your site loads fast, ranks well on Google and does exactly what your business needs.",
    sections: [
      {
        heading: "Custom websites instead of heavy templates",
        paragraphs: [
          "Many business websites in India run on page builders and stacks of plugins. They look fine on day one, then slow down, break after updates and become hard to change. We build custom sites instead. Every page is coded for speed, every form goes straight to your inbox or CRM, and there is no plugin bill to renew each year.",
          "Where you need to edit content yourself, we add a simple admin panel for blogs, case studies, products or job listings. Your team updates the site without calling a developer for every change.",
        ],
      },
      {
        heading: "Built to rank and built to convert",
        paragraphs: [
          "Because our team also runs SEO and ads, we build sites the way marketers need them. Clean URLs, correct titles and meta descriptions, structured data, image compression, sitemaps and redirects are part of the build, not an extra. Landing pages are designed around one action, whether that is a call, a WhatsApp message, a form or a purchase.",
          "When we rebuild an existing site, we map every old URL to its new home so your Google rankings carry over. This is where many redesigns lose traffic, and it is the part we check most carefully.",
        ],
      },
      {
        heading: "E-commerce, apps and integrations",
        paragraphs: [
          "For online stores we set up product catalogues, Razorpay or other Indian payment gateways, shipping rules and order emails. For service businesses we connect forms to CRMs, WhatsApp and calling systems so every lead is tracked. For startups we build web apps and mobile apps with a proper backend, admin dashboard and cloud hosting.",
          "At launch you get the source code, hosting logins and domain access in your name. We offer support plans after launch, but you are never locked in.",
        ],
      },
    ],
    servicesHeading: "Web and app development services",
    services: SERVICES_WEB,
    processHeading: "How a website project runs",
    process: PROCESS_WEB,
    industries: ["Hotels and travel", "Schools and colleges", "Ayurveda and wellness brands", "Real estate", "Consulting and finance", "E-commerce and D2C", "Manufacturing", "Startups"],
    caseStudySlugs: ["sweet-protection-custom-tech-ecommerce-performance-gear", "usa-based-ngo", "sportsxcoin"],
    faq: [
      {
        question: "How much does a website cost in India?",
        answer:
          "A business website, an e-commerce store and a custom web app are very different projects. We price each one as a fixed quote after a short scoping call, so you know the full cost and timeline before any work starts.",
      },
      {
        question: "How long does it take to build a website?",
        answer:
          "A focused business website usually takes three to five weeks from approved design to launch. E-commerce stores and web apps take longer depending on features and integrations.",
      },
      {
        question: "Do you use WordPress?",
        answer:
          "We build most sites with custom code in Next.js and React because they are faster, more secure and cheaper to maintain over time. If you already run WordPress, we can improve it or move you off it without losing your SEO.",
      },
      {
        question: "Will my website be SEO-friendly and mobile-friendly?",
        answer:
          "Yes. Every site is designed mobile-first and ships with clean URLs, page titles, meta descriptions, structured data, a sitemap and compressed images. We also connect Google Search Console at launch.",
      },
      {
        question: "Do I own the code and the domain?",
        answer:
          "Yes. The domain, hosting and code are in your name. We hand over the repository and logins at launch.",
      },
    ],
    ctaHeading: "Plan your website with us",
    ctaText: "Share what you need built and we will come back with a clear scope, timeline and fixed price.",
    areaServed: { type: "Country", name: "India" },
    serviceType: "Web development",
  },

  "digital-marketing-agency-mumbai": {
    path: "/digital-marketing-agency-mumbai",
    metaTitle: "Digital Marketing Agency in Mumbai",
    metaDescription:
      "Digital marketing agency in Mumbai, based at Platinum BKC, Bandra. SEO, Google and Meta ads, social media, branding and websites by Obsidian Six.",
    breadcrumb: "Digital Marketing Agency Mumbai",
    eyebrow: "Platinum BKC, Bandra, Mumbai",
    h1: "Digital Marketing Agency in Mumbai",
    intro:
      "Obsidian Six runs SEO, Google Ads, Meta Ads, social media and websites for Mumbai businesses from our office at Platinum BKC in Bandra. We work with founders and marketing teams who want campaigns tied to real leads and sales.",
    sections: [
      {
        heading: "Marketing built for a crowded Mumbai market",
        paragraphs: [
          "Mumbai is one of the most expensive places in India to buy attention online. Cost per click on Google is high, Instagram feeds are crowded and buyers compare five options before they call. Winning here means tight targeting, strong creative and landing pages that make the decision easy.",
          "We start with your numbers: what a customer is worth, what you can pay for a lead and which areas or customer types matter most. Campaigns are built around those limits, and we cut spend quickly on anything that does not pay back.",
        ],
      },
      {
        heading: "Local search for Mumbai neighbourhoods",
        paragraphs: [
          "For clinics, studios, restaurants, real estate projects and service businesses, a large share of enquiries comes from people searching near them. We set up and maintain your Google Business Profile, build location pages for the areas you serve and help you collect genuine reviews from customers.",
          "For brands selling across India from Mumbai, we combine national SEO and performance marketing with content that builds trust, so you are not relying on ads alone.",
        ],
      },
      {
        heading: "One team for strategy, content, ads and web",
        paragraphs: [
          "Our Mumbai clients work with one team that plans the strategy, shoots and edits the content, runs the ads and builds the website. That keeps the message consistent and saves the back-and-forth of managing several vendors.",
          "We are a short drive from most of Bandra, BKC, Andheri and Lower Parel, so in-person reviews, shoots and workshops are easy to arrange.",
        ],
      },
    ],
    servicesHeading: "Services for Mumbai businesses",
    services: SERVICES_MARKETING,
    processHeading: "How we work",
    process: PROCESS_MARKETING,
    industries: ["Real estate", "D2C and e-commerce", "Hospitality and food", "Healthcare and wellness", "Financial services", "B2B and manufacturing"],
    caseStudySlugs: ["sweet-protection-custom-tech-ecommerce-performance-gear", "pachmarhi-ayurveda", "ten-on-ten-stays"],
    faq: [
      {
        question: "Where is your Mumbai office?",
        answer: "Our Mumbai office is at Platinum BKC, 3rd Floor, Bandra, Mumbai 400051. Call +91 80856 52729 to book a meeting.",
      },
      {
        question: "Do you run Google Ads for Mumbai-only targeting?",
        answer:
          "Yes. We can target the whole city, specific areas such as Bandra, Andheri or Thane, or a radius around your store, and adjust bids by location based on which areas bring in paying customers.",
      },
      {
        question: "Can you help my business show up on Google Maps in Mumbai?",
        answer:
          "Yes. We set up or clean up your Google Business Profile, fix your name, address and phone across listings, add photos and posts, and help you ask customers for reviews.",
      },
      {
        question: "What does a digital marketing agency in Mumbai charge?",
        answer:
          "Fees depend on the channels and the amount of content involved. Ad budgets are paid directly to Google or Meta and are separate from our fee. We share a fixed monthly quote after a free audit call.",
      },
    ],
    ctaHeading: "Meet us in Mumbai",
    ctaText: "Tell us about your business and goals. We will audit your current marketing and suggest where to start.",
    areaServed: { type: "City", name: "Mumbai" },
    serviceType: "Digital marketing",
  },

  "digital-marketing-agency-bhopal": {
    path: "/digital-marketing-agency-bhopal",
    metaTitle: "Digital Marketing Agency in Bhopal",
    metaDescription:
      "Digital marketing agency in Bhopal for SEO, Google and Meta ads, social media, branding and websites. Obsidian Six, Hoshangabad Road. Book a free audit.",
    breadcrumb: "Digital Marketing Agency Bhopal",
    eyebrow: "Danish Nagar, Hoshangabad Road, Bhopal",
    h1: "Digital Marketing Agency in Bhopal",
    intro:
      "Obsidian Six helps Bhopal businesses grow online with SEO, Google Ads, Meta Ads, social media, branding and websites. Our Bhopal office on Hoshangabad Road works with colleges, hotels, healthcare and wellness brands, retailers and growing companies across Madhya Pradesh.",
    sections: [
      {
        heading: "A Bhopal team with national-level work",
        paragraphs: [
          "Bhopal businesses often have to choose between a local freelancer and a big-city agency that never visits. We offer a third option: a team based in Bhopal that runs the same strategy, ads and development work we do for clients in Mumbai and Dubai.",
          "Because we are here, we can meet in person, shoot content at your location, coordinate with local creators and understand how customers in Bhopal, Indore, Jabalpur and the rest of Madhya Pradesh search and buy.",
        ],
      },
      {
        heading: "Admissions, bookings and walk-ins",
        paragraphs: [
          "For colleges and institutes, we run admission campaigns on Google and Meta, build landing pages for each course and work on rankings for searches like the best MBA colleges in Bhopal. For hotels, we focus on direct bookings, Google Maps visibility and event packages. For clinics, stores and showrooms, local SEO and lead ads bring in calls and walk-ins.",
          "Every campaign is tracked, so you see how many enquiries came in, what each one cost and which source they came from.",
        ],
      },
      {
        heading: "Websites and branding, built in-house",
        paragraphs: [
          "Our Bhopal team includes designers and developers, so your logo, social creatives and website are made under one roof. We build custom websites that load fast on mobile data, rank on Google and send every enquiry straight to WhatsApp or email.",
          "You own every account, file and line of code we create for you.",
        ],
      },
    ],
    servicesHeading: "Services for Bhopal businesses",
    services: SERVICES_MARKETING,
    processHeading: "How we work",
    process: PROCESS_MARKETING,
    industries: ["Colleges and coaching", "Hotels and hospitality", "Healthcare and Ayurveda", "Retail and showrooms", "Real estate", "Manufacturing"],
    caseStudySlugs: ["pachmarhi-ayurveda", "ten-on-ten-stays", "usa-based-ngo"],
    faq: [
      {
        question: "Where is your Bhopal office?",
        answer: "Our Bhopal office is in Danish Nagar, Hoshangabad Road, Bhopal 462026. Call +91 80856 52729 to book a visit.",
      },
      {
        question: "Do you handle admission campaigns for colleges in Bhopal?",
        answer:
          "Yes. We plan and run Google and Meta admission campaigns, build course landing pages, manage lead follow-up and work on SEO for course and college searches.",
      },
      {
        question: "Can you shoot reels and content at our location in Bhopal?",
        answer:
          "Yes. Our team can plan and shoot on-site content, and coordinate with local creators and influencers for campaigns.",
      },
      {
        question: "Do you work with businesses outside Bhopal?",
        answer:
          "Yes. We work with clients across Madhya Pradesh, the rest of India and the UAE. Bhopal clients simply get the advantage of meeting us in person.",
      },
    ],
    ctaHeading: "Visit our Bhopal office",
    ctaText: "Tell us what you want to grow and we will review your current marketing and suggest the first steps.",
    areaServed: { type: "City", name: "Bhopal" },
    serviceType: "Digital marketing",
  },

  "website-development-company-bhopal": {
    path: "/website-development-company-bhopal",
    metaTitle: "Website Development Company in Bhopal",
    metaDescription:
      "Website development company in Bhopal. Custom, fast, SEO-ready websites and online stores built by Obsidian Six on Hoshangabad Road. Get a fixed quote.",
    breadcrumb: "Website Development Company Bhopal",
    eyebrow: "Danish Nagar, Hoshangabad Road, Bhopal",
    h1: "Website Development Company in Bhopal",
    intro:
      "Obsidian Six builds custom websites, online stores and web apps for businesses in Bhopal and across Madhya Pradesh. Our developers and designers work from our Bhopal office, so you can meet the people who write your code.",
    sections: [
      {
        heading: "A website team you can meet in Bhopal",
        paragraphs: [
          "Most Bhopal businesses get their first website from a freelancer or a template seller. It works for a while, then the freelancer stops answering, the plugins break and nobody knows where the domain login is. We work differently. You get a written scope, a fixed price, a timeline and a team you can visit on Hoshangabad Road.",
          "We build for colleges and coaching institutes, hotels, clinics and hospitals, showrooms, manufacturers and local brands. The same team also builds for clients in Mumbai and Dubai, so a Bhopal project gets the same design and code standards.",
        ],
      },
      {
        heading: "Websites that bring calls, enquiries and walk-ins",
        paragraphs: [
          "A website is only useful if it brings business. Every site we build has click-to-call and WhatsApp buttons, short enquiry forms that reach your phone and email at once, a Google Maps link to your location and pages written around what your customers in Bhopal search for.",
          "Sites are coded to load fast on mobile data, because most local visitors arrive from a phone. We set up Google Search Console and Google Business Profile links at launch so the site can start showing in local searches.",
        ],
      },
      {
        heading: "You own everything",
        paragraphs: [
          "The domain, hosting account and source code are registered in your name. At launch we hand over the logins and show your team how to update content. If you want us to maintain the site, we offer a yearly support plan. If you do not, you are free to take the code anywhere.",
        ],
      },
    ],
    servicesHeading: "Website services for Bhopal businesses",
    services: SERVICES_WEB,
    processHeading: "How a website project runs",
    process: PROCESS_WEB,
    industries: ["Colleges and coaching", "Hotels and restaurants", "Clinics and hospitals", "Retail and showrooms", "Real estate", "Manufacturing"],
    caseStudySlugs: ["sweet-protection-custom-tech-ecommerce-performance-gear", "usa-based-ngo", "sportsxcoin"],
    faq: [
      {
        question: "How much does a website cost in Bhopal?",
        answer:
          "It depends on the number of pages, the design work and features such as online payments or an admin panel. We give a fixed quote after a short call, and you can get a rough range first from our website cost calculator.",
      },
      {
        question: "Can we meet your team in Bhopal?",
        answer: "Yes. Our office is in Danish Nagar, Hoshangabad Road, Bhopal 462026. Call +91 80856 52729 to fix a time.",
      },
      {
        question: "How long does a business website take?",
        answer: "A focused business website usually takes three to five weeks from approved design to launch. Online stores and web apps take longer.",
      },
      {
        question: "Do you also redesign old websites?",
        answer: "Yes. We redesign and rebuild existing sites and redirect every old page to its new address so your Google rankings carry over.",
      },
    ],
    ctaHeading: "Get a website quote in Bhopal",
    ctaText: "Tell us what you need built. We reply within one working day with a scope, timeline and fixed price.",
    areaServed: { type: "City", name: "Bhopal" },
    serviceType: "Web development",
  },

  "website-development-company-mumbai": {
    path: "/website-development-company-mumbai",
    metaTitle: "Website Development Company in Mumbai",
    metaDescription:
      "Website development company in Mumbai. Obsidian Six builds custom Next.js websites, e-commerce stores and web apps that load fast and rank. Get a fixed quote.",
    breadcrumb: "Website Development Company Mumbai",
    eyebrow: "Platinum BKC, Bandra, Mumbai",
    h1: "Website Development Company in Mumbai",
    intro:
      "Obsidian Six designs and builds custom websites, e-commerce stores and web apps for Mumbai businesses. We write the code ourselves in Next.js and React, and the same team handles design, SEO setup and launch.",
    sections: [
      {
        heading: "Built for a market where every competitor has a website",
        paragraphs: [
          "In Mumbai, having a website is not an advantage. Having one that loads in a second, explains your offer clearly and turns a visitor into an enquiry is. We build sites around that one job, for D2C brands, finance and consulting firms, real estate developers, clinics and startups.",
          "We avoid heavy page builders and stacks of plugins. Custom code keeps the site fast, secure and cheap to run, and it means the design is yours and not a template three other firms in your category are using.",
        ],
      },
      {
        heading: "Design, development and marketing in one team",
        paragraphs: [
          "Because our team also runs SEO and paid campaigns, your site is built the way marketers need it: clean URLs, correct titles, structured data, conversion tracking and landing pages designed around one action. You do not need a second agency to fix the site before ads can run.",
          "For online stores we set up catalogues, Razorpay and other Indian payment gateways, shipping rules and order emails. For service firms we connect forms to your CRM and WhatsApp so no lead is lost.",
        ],
      },
      {
        heading: "Clear scope, fixed price, full ownership",
        paragraphs: [
          "You approve every screen in Figma before development starts, and the price is fixed against that scope. At launch the domain, hosting and source code are in your name, with logins handed over.",
        ],
      },
    ],
    servicesHeading: "Website services for Mumbai businesses",
    services: SERVICES_WEB,
    processHeading: "How a website project runs",
    process: PROCESS_WEB,
    industries: ["E-commerce and D2C", "Finance and consulting", "Real estate", "Healthcare", "Hospitality", "Startups"],
    caseStudySlugs: ["sweet-protection-custom-tech-ecommerce-performance-gear", "usa-based-ngo", "sportsxcoin"],
    faq: [
      {
        question: "What does website development cost in Mumbai?",
        answer:
          "A business website, an online store and a custom web app are priced very differently. We share a fixed quote after a short scoping call. Our website cost calculator gives a rough range in a minute.",
      },
      {
        question: "Do you build on WordPress or Shopify?",
        answer:
          "We build most sites in custom Next.js and React code. For stores where Shopify is the better fit, we build on Shopify. If you already run WordPress, we can improve it or move you off it without losing SEO.",
      },
      {
        question: "Can you take over a half-finished website?",
        answer: "Yes. We review the existing code and design first, then tell you honestly whether to finish it or rebuild it.",
      },
      {
        question: "Where is your Mumbai office?",
        answer: "Platinum BKC, 3rd Floor, Bandra, Mumbai 400051. Call +91 80856 52729 to book a meeting.",
      },
    ],
    ctaHeading: "Get a website quote in Mumbai",
    ctaText: "Share what you need built and we will come back within one working day with a scope, timeline and fixed price.",
    areaServed: { type: "City", name: "Mumbai" },
    serviceType: "Web development",
  },

  "website-development-company-indore": {
    path: "/website-development-company-indore",
    metaTitle: "Website Development Company for Indore",
    metaDescription:
      "Website development for Indore businesses by Obsidian Six. Custom, fast, SEO-ready websites and online stores from our Madhya Pradesh team. Fixed quotes.",
    breadcrumb: "Website Development Company Indore",
    eyebrow: "Serving Indore from our Bhopal office",
    h1: "Website Development Company for Indore Businesses",
    intro:
      "Obsidian Six builds custom websites, online stores and web apps for businesses in Indore. Our Madhya Pradesh team is based in Bhopal, a few hours away, and works with Indore clients over calls, video and on-site visits when a project needs them.",
    sections: [
      {
        heading: "For Indore's traders, manufacturers, institutes and startups",
        paragraphs: [
          "Indore businesses sell across India: namkeen and food brands, pharma and packaging manufacturers, garment wholesalers, coaching institutes and a growing startup scene. A good website lets a buyer in another state check your products, trust your company and send an enquiry without a phone call.",
          "We build product catalogues with enquiry and price-request forms for B2B sellers, online stores with payment gateways for consumer brands, and course and admission pages for institutes.",
        ],
      },
      {
        heading: "Fast, simple to update, easy to find",
        paragraphs: [
          "Every site is coded to load quickly on mobile and built with clean URLs, titles and structured data so Google can read it properly. Where you need to add products, blogs or results yourself, we include a simple admin panel.",
          "Enquiries go straight to your WhatsApp and email, and can be connected to a CRM or a Google Sheet so your sales team sees every lead.",
        ],
      },
      {
        heading: "A fixed quote and full ownership",
        paragraphs: [
          "We scope the project in writing, fix the price and timeline, and show designs before any code is written. The domain, hosting and code stay in your name.",
        ],
      },
    ],
    servicesHeading: "Website services for Indore businesses",
    services: SERVICES_WEB,
    processHeading: "How a website project runs",
    process: PROCESS_WEB,
    industries: ["Food and FMCG brands", "Manufacturing and pharma", "Wholesale and B2B", "Coaching and education", "Retail", "Startups"],
    caseStudySlugs: ["sweet-protection-custom-tech-ecommerce-performance-gear", "usa-based-ngo", "sportsxcoin"],
    faq: [
      {
        question: "Do you have an office in Indore?",
        answer: "No. Our Madhya Pradesh office is in Bhopal. We work with Indore clients remotely and visit for kick-offs, shoots and handovers when needed.",
      },
      {
        question: "How much does a website cost for an Indore business?",
        answer: "The price depends on pages, design and features. We give a fixed quote after a short call, and our website cost calculator shows a rough range.",
      },
      {
        question: "Can you build a B2B catalogue website with enquiry forms?",
        answer: "Yes. We build product catalogues with categories, specifications, price-request forms and WhatsApp enquiry buttons.",
      },
    ],
    ctaHeading: "Get a website quote for your Indore business",
    ctaText: "Tell us what you sell and what you need the website to do. We reply within one working day.",
    areaServed: { type: "City", name: "Indore" },
    serviceType: "Web development",
  },

  "hotel-website-development": {
    path: "/hotel-website-development",
    metaTitle: "Hotel Website Development Company",
    metaDescription:
      "Hotel website development by Obsidian Six. Fast hotel and resort websites with booking engine links, room pages and local SEO, built for direct bookings.",
    breadcrumb: "Hotel Website Development",
    eyebrow: "Websites for hotels, resorts and homestays",
    h1: "Hotel Website Development for More Direct Bookings",
    intro:
      "Obsidian Six builds websites for hotels, resorts and homestays that are designed to win direct bookings. We combine fast custom code, clear room pages and booking engine integration, built by a team that also runs hotel marketing.",
    sections: [
      {
        heading: "Why hotels need their own strong website",
        paragraphs: [
          "Every booking that comes through an online travel agency costs a commission. Guests often find a hotel on an OTA, then search its name on Google to check the official site. If that site is slow, dated or hard to book on, they go back and book through the OTA.",
          "A good hotel website gives those guests a reason to book direct: clear room details, real photos, visible rates or a best-rate promise, and a booking button that is never more than one tap away.",
        ],
      },
      {
        heading: "What we build into a hotel website",
        paragraphs: [
          "Room and suite pages with photos, amenities and occupancy details. A booking button linked to your booking engine or channel manager. Pages for banquets, weddings and conferences with their own enquiry forms. Restaurant and menu pages. A location page with map, distances and how to reach you. Click-to-call and WhatsApp on every screen.",
          "We also set up hotel structured data, Google Business Profile links and tracking, so you can see how many visitors clicked to book, call or enquire.",
        ],
      },
      {
        heading: "Built by people who market hotels",
        paragraphs: [
          "Our team runs SEO and paid campaigns for hospitality brands, so the website is planned around how guests actually search and book. You own the domain, hosting and code.",
        ],
      },
    ],
    servicesHeading: "Services for hotels",
    services: SERVICES_WEB,
    processHeading: "How a hotel website project runs",
    process: PROCESS_WEB,
    industries: ["Business hotels", "Resorts", "Boutique hotels", "Homestays and villas", "Banquet and wedding venues", "Restaurants"],
    caseStudySlugs: ["ten-on-ten-stays", "pachmarhi-ayurveda", "usa-based-ngo"],
    faq: [
      {
        question: "Can you connect the website to our booking engine?",
        answer: "Yes. We link the booking buttons and room pages to the booking engine or channel manager you already use, or help you choose one.",
      },
      {
        question: "Will the website help us reduce OTA commissions?",
        answer: "A fast website with clear rooms and an easy booking path gives guests who search your hotel by name a reason to book direct. How much it shifts depends on your rates, photos and marketing.",
      },
      {
        question: "Do you also handle hotel SEO and ads?",
        answer: "Yes. The same team runs local SEO, Google Business Profile work and paid campaigns for hotels.",
      },
    ],
    ctaHeading: "Plan your hotel website",
    ctaText: "Tell us about your property and current website. We reply within one working day with a scope and fixed price.",
    areaServed: { type: "Country", name: "India" },
    serviceType: "Hotel website development",
  },

  "clinic-website-development": {
    path: "/clinic-website-development",
    metaTitle: "Website Development for Clinics & Hospitals",
    metaDescription:
      "Website development for clinics, hospitals and doctors by Obsidian Six. Fast, trustworthy websites with appointment forms, doctor pages and local SEO.",
    breadcrumb: "Clinic Website Development",
    eyebrow: "Websites for clinics, hospitals and doctors",
    h1: "Website Development for Clinics and Hospitals",
    intro:
      "Obsidian Six builds websites for clinics, hospitals, diagnostic centres and individual doctors. The goal is simple: a patient who searches for a treatment or a doctor near them should find you, trust you and book an appointment.",
    sections: [
      {
        heading: "What patients look for before they call",
        paragraphs: [
          "Patients check a few things quickly: which doctor they will see and their qualifications, whether the clinic treats their problem, where it is, when it is open and how to book. A website that answers these in the first screen gets the call. One that hides them behind sliders and stock photos does not.",
          "We build doctor profile pages, treatment and department pages written in plain language, a clear timings and location block, and appointment buttons that work by phone, WhatsApp or form.",
        ],
      },
      {
        heading: "Local search and trust",
        paragraphs: [
          "Most healthcare searches are local. We structure the site so each treatment and each location has its own page, add medical organisation and physician structured data, and connect your Google Business Profile.",
          "Health content has to be accurate and responsible. We keep claims factual, avoid promises about outcomes and leave room for your doctors to review every page before launch.",
        ],
      },
      {
        heading: "Appointments without the phone tag",
        paragraphs: [
          "Appointment requests reach your front desk by WhatsApp and email at once, and can be logged in a sheet or CRM. Patient details are collected only where needed and sent over a secure connection. You own the domain, hosting and code.",
        ],
      },
    ],
    servicesHeading: "Services for healthcare providers",
    services: SERVICES_WEB,
    processHeading: "How a clinic website project runs",
    process: PROCESS_WEB,
    industries: ["Multi-speciality hospitals", "Dental clinics", "Skin and hair clinics", "Eye care", "Diagnostic centres", "Ayurveda and wellness centres"],
    caseStudySlugs: ["pachmarhi-ayurveda", "usa-based-ngo", "sweet-protection-custom-tech-ecommerce-performance-gear"],
    faq: [
      {
        question: "Can patients book appointments on the website?",
        answer: "Yes. We add appointment forms and WhatsApp booking, and can connect an online scheduling tool if you use one.",
      },
      {
        question: "Can each doctor and treatment have its own page?",
        answer: "Yes. Separate pages for doctors, treatments and locations help patients and help the site appear for specific searches.",
      },
      {
        question: "Who writes the medical content?",
        answer: "We draft the pages in plain language from your inputs, and your doctors review and approve them before launch.",
      },
    ],
    ctaHeading: "Plan your clinic or hospital website",
    ctaText: "Tell us about your practice. We reply within one working day with a scope, timeline and fixed price.",
    areaServed: { type: "Country", name: "India" },
    serviceType: "Healthcare website development",
  },

  "school-college-website-development": {
    path: "/school-college-website-development",
    metaTitle: "School, College & Coaching Website Development",
    metaDescription:
      "Website development for colleges, schools and coaching institutes by Obsidian Six. Course pages, admission enquiry forms and SEO built to bring admissions.",
    breadcrumb: "College Website Development",
    eyebrow: "Websites for colleges, schools and coaching institutes",
    h1: "Website Development for Colleges, Schools and Coaching Institutes",
    intro:
      "Obsidian Six builds websites for colleges, schools and coaching institutes that are designed around one outcome: more admission enquiries from the right students and parents.",
    sections: [
      {
        heading: "Built around the admission decision",
        paragraphs: [
          "Students and parents compare several institutes before they enquire. They look for courses and fees, placements or results, faculty, campus and how to apply. We give each course its own page with eligibility, duration, fees where you choose to show them and a short enquiry form, so a visitor never has to hunt for the next step.",
          "Results, placements and student stories are shown with real names and numbers you supply. We do not invent figures.",
        ],
      },
      {
        heading: "Enquiries your counsellors can act on",
        paragraphs: [
          "Every enquiry form asks only what a counsellor needs: name, phone, course and city. Leads reach your team on WhatsApp and email immediately and are saved in a sheet or CRM, so follow-up starts the same day.",
          "Course pages double as landing pages for Google and Meta admission campaigns, with tracking in place to show which course and which source brought each enquiry.",
        ],
      },
      {
        heading: "Easy for your staff to update",
        paragraphs: [
          "Notices, events, results and blog posts can be added by your own staff from a simple admin panel. The domain, hosting and code stay in your institution's name.",
        ],
      },
    ],
    servicesHeading: "Services for education",
    services: SERVICES_WEB,
    processHeading: "How an education website project runs",
    process: PROCESS_WEB,
    industries: ["MBA and engineering colleges", "Universities", "Schools", "Coaching institutes", "Skill and training centres", "EdTech startups"],
    caseStudySlugs: ["shim-bhopal-mba-admissions", "usa-based-ngo", "sweet-protection-custom-tech-ecommerce-performance-gear"],
    faq: [
      {
        question: "Can each course have its own admission enquiry form?",
        answer: "Yes. Each course page has its own form, so you know which course every enquiry is for.",
      },
      {
        question: "Can our staff update notices and results themselves?",
        answer: "Yes. We add a simple admin panel for notices, events, results and blogs.",
      },
      {
        question: "Do you also run admission campaigns?",
        answer: "Yes. The same team plans and runs Google and Meta admission campaigns and SEO for course searches.",
      },
    ],
    ctaHeading: "Plan your institute's website",
    ctaText: "Tell us about your courses and admission goals. We reply within one working day with a scope and fixed price.",
    areaServed: { type: "Country", name: "India" },
    serviceType: "Education website development",
  },

  "ca-firm-website-development": {
    path: "/ca-firm-website-development",
    metaTitle: "Website Development for CA & Consulting Firms",
    metaDescription:
      "Website development for CA firms, tax consultants and business advisors in India and the UAE by Obsidian Six. Clear service pages that bring enquiries.",
    breadcrumb: "CA Firm Website Development",
    eyebrow: "Websites for CA, tax and consulting firms",
    h1: "Website Development for CA and Consulting Firms",
    intro:
      "Obsidian Six builds websites for chartered accountants, tax and compliance consultants, business setup advisors and consulting firms in India and the UAE. The site should make a prospect confident enough to book a call.",
    sections: [
      {
        heading: "Clear services, visible expertise",
        paragraphs: [
          "People looking for an accountant or advisor want to know three things: do you handle my exact problem, are you qualified, and how do I talk to someone. We give each service its own page, such as GST, audit, company registration, corporate tax or business setup, written in plain language with a clear next step.",
          "Partner and team pages show qualifications and experience. Articles on rule changes and deadlines show you are current, and bring search visitors who need exactly that help.",
        ],
      },
      {
        heading: "Professional, accurate and compliant",
        paragraphs: [
          "Professional bodies place limits on how members can advertise. We keep the site informational, avoid superlatives and unverifiable claims, and leave final wording to your review so it stays within the rules that apply to your firm.",
          "For UAE firms we build in English with room for Arabic, and structure pages around the services and free zones clients search for.",
        ],
      },
      {
        heading: "Enquiries that reach a partner",
        paragraphs: [
          "Consultation forms and WhatsApp buttons send enquiries to the right person immediately and log them in a sheet or CRM. The domain, hosting and code are in your firm's name.",
        ],
      },
    ],
    servicesHeading: "Services for professional firms",
    services: SERVICES_WEB,
    processHeading: "How a firm website project runs",
    process: PROCESS_WEB,
    industries: ["Chartered accountants", "Tax and GST consultants", "Business setup advisors", "Audit firms", "Legal and compliance firms", "Financial advisors"],
    caseStudySlugs: ["ab-capital-lead-generation", "usa-based-ngo", "sweet-protection-custom-tech-ecommerce-performance-gear"],
    faq: [
      {
        question: "Can you build a website that follows professional advertising rules?",
        answer: "We keep the content informational and factual, and your firm reviews every page before launch so it meets the rules that apply to you. This is general guidance, not legal advice.",
      },
      {
        question: "Can we publish articles and updates ourselves?",
        answer: "Yes. We add an admin panel so your team can post articles on deadlines and rule changes.",
      },
      {
        question: "Do you work with firms in the UAE?",
        answer: "Yes. We build for consulting and business setup firms in Dubai and the wider UAE as well as India.",
      },
    ],
    ctaHeading: "Plan your firm's website",
    ctaText: "Tell us about your practice and services. We reply within one working day with a scope and fixed price.",
    areaServed: { type: "Country", name: "India" },
    serviceType: "Professional services website development",
  },

  "real-estate-website-development": {
    path: "/real-estate-website-development",
    metaTitle: "Real Estate Website Development Company",
    metaDescription:
      "Real estate website development by Obsidian Six. Project and listing pages, lead forms, WhatsApp and CRM integration for developers and brokers.",
    breadcrumb: "Real Estate Website Development",
    eyebrow: "Websites for developers, builders and brokers",
    h1: "Real Estate Website Development for Developers and Brokers",
    intro:
      "Obsidian Six builds websites for real estate developers, builders and brokerages in India and the UAE. Each project or listing gets a page built to capture a serious buyer's enquiry and pass it to your sales team in seconds.",
    sections: [
      {
        heading: "Project pages that answer a buyer's questions",
        paragraphs: [
          "A buyer wants location, configuration, price range, floor plans, amenities, possession date and approvals. We lay these out on one fast page per project, with gallery, map, downloadable brochure and an enquiry form that stays in reach as they scroll.",
          "Registration and approval details such as RERA numbers are shown where the rules require them. We publish only the details you confirm.",
        ],
      },
      {
        heading: "Leads into your CRM, not a forgotten inbox",
        paragraphs: [
          "Speed of follow-up decides most property sales. Enquiries go to your sales team on WhatsApp and email immediately and into your CRM or a lead sheet with the project name and source attached.",
          "Project pages work as landing pages for Google and Meta campaigns, with tracking set up so you can see cost per enquiry by project and channel.",
        ],
      },
      {
        heading: "For brokerages: listings your team can manage",
        paragraphs: [
          "Brokerages get a listings section with filters for location, type and budget, managed from an admin panel so agents can add and remove properties themselves. The domain, hosting and code are in your name.",
        ],
      },
    ],
    servicesHeading: "Services for real estate",
    services: SERVICES_WEB,
    processHeading: "How a real estate website project runs",
    process: PROCESS_WEB,
    industries: ["Residential developers", "Commercial projects", "Plotted developments", "Brokerages", "Dubai off-plan agencies", "Interior and construction firms"],
    caseStudySlugs: ["usa-based-ngo", "sweet-protection-custom-tech-ecommerce-performance-gear", "sportsxcoin"],
    faq: [
      {
        question: "Can each project have its own page and lead form?",
        answer: "Yes. Each project gets its own page and form, so every enquiry is tagged with the project it came from.",
      },
      {
        question: "Can the website send leads to our CRM?",
        answer: "Yes. We connect forms to common CRMs, WhatsApp and Google Sheets so leads reach your sales team immediately.",
      },
      {
        question: "Can our team add and remove listings?",
        answer: "Yes. Brokerage sites include an admin panel for adding, editing and removing listings.",
      },
    ],
    ctaHeading: "Plan your real estate website",
    ctaText: "Tell us about your projects or listings. We reply within one working day with a scope and fixed price.",
    areaServed: { type: "Country", name: "India" },
    serviceType: "Real estate website development",
  },
};

export const landingPageSlugs = Object.keys(landingPages);
