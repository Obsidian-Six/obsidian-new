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

  "website-development-company-dubai": {
    path: "/website-development-company-dubai",
    metaTitle: "Website Development Company in Dubai",
    metaDescription:
      "Website development for Dubai and UAE businesses by Obsidian Six. Custom, fast, SEO-ready websites and stores in English and Arabic. Fixed quotes in AED.",
    breadcrumb: "Website Development Company Dubai",
    eyebrow: "Websites for Dubai and UAE businesses",
    h1: "Website Development Company for Dubai Businesses",
    intro:
      "Obsidian Six builds custom websites, online stores and web apps for businesses in Dubai and across the UAE. We already run marketing for UAE clients, so we build sites around how customers in the Emirates search, compare and enquire.",
    sections: [
      {
        heading: "Built for a crowded, high-cost market",
        paragraphs: [
          "Clicks are expensive in Dubai, so a slow or unclear website wastes real money. We build fast custom sites where the offer, the proof and the next step are visible on the first screen, with WhatsApp and call buttons that work the way UAE customers prefer to enquire.",
          "We work with business setup and consulting firms, real estate brokerages, travel and tourism operators, clinics and service companies.",
        ],
      },
      {
        heading: "English and Arabic, built properly",
        paragraphs: [
          "Where you need Arabic, we build true right-to-left layouts with separate URLs for each language so Google can index both. Pages are structured around the services, free zones and areas your customers search for.",
          "Forms connect to your CRM, WhatsApp and email so every enquiry reaches your team in seconds, tagged with its source.",
        ],
      },
      {
        heading: "A senior team at a sensible price",
        paragraphs: [
          "Our designers and developers are based in India and work UAE hours, with a 1.5 hour time difference. You get a written scope, a fixed quote in AED and designs to approve before any code is written. The domain, hosting and code stay in your company's name.",
        ],
      },
    ],
    servicesHeading: "Website services for UAE businesses",
    services: SERVICES_WEB,
    processHeading: "How a website project runs",
    process: PROCESS_WEB,
    industries: ["Business setup and consulting", "Real estate", "Travel and tourism", "Healthcare", "Finance", "E-commerce"],
    caseStudySlugs: ["ab-capital-lead-generation", "usa-based-ngo", "sportsxcoin"],
    faq: [
      {
        question: "Do you have an office in Dubai?",
        answer: "Our teams are based in Mumbai and Bhopal, India. We work with UAE clients over calls, video and WhatsApp during UAE business hours.",
      },
      {
        question: "Can you build the website in Arabic and English?",
        answer: "Yes. We build right-to-left Arabic layouts alongside English, each with its own URLs so both can rank.",
      },
      {
        question: "How do you price a website for a UAE business?",
        answer: "We give a fixed quote in AED after a short scoping call. The price depends on pages, design, languages and integrations.",
      },
      {
        question: "Do you also run marketing in the UAE?",
        answer: "Yes. The same team runs SEO and paid campaigns for UAE clients. See our digital marketing agency UAE page.",
      },
    ],
    ctaHeading: "Get a website quote for your UAE business",
    ctaText: "Tell us what you need built. We reply within one working day with a scope, timeline and fixed price.",
    areaServed: { type: "City", name: "Dubai" },
    serviceType: "Web development",
  },

  "website-development-company-london": {
    path: "/website-development-company-london",
    metaTitle: "Website Development for London Businesses",
    metaDescription:
      "Website development for London and UK businesses by Obsidian Six, a senior Next.js and React team in India. Fixed quotes in GBP, UK-hours overlap, you own the code.",
    breadcrumb: "Website Development Company London",
    eyebrow: "Websites for London and UK businesses",
    h1: "Website Development Company for London Businesses",
    intro:
      "Obsidian Six builds custom websites, online stores and web apps for London and UK businesses and agencies. You work with a senior design and development team in India, with a clear scope, a fixed price in pounds and daily overlap with UK working hours.",
    sections: [
      {
        heading: "The doubts UK clients have, answered",
        paragraphs: [
          "Hiring an overseas team raises fair questions about quality, communication and control. So we keep it simple. One named project lead. Designs approved in Figma before development. A staging link you can check at any time. Weekly calls in UK hours and written updates in between.",
          "The repository, hosting and domain are in your name from the first day, so you are never locked in.",
        ],
      },
      {
        heading: "Built for speed, search and data protection",
        paragraphs: [
          "We write custom code in Next.js and React, which keeps pages fast and Core Web Vitals healthy. Sites ship with clean URLs, structured data, redirects and analytics in place.",
          "For UK projects we build cookie consent and form consent with UK GDPR in mind, collect only the data you need and sign a data processing agreement where one is required. This is general information, not legal advice.",
        ],
      },
      {
        heading: "For businesses and for agencies",
        paragraphs: [
          "Founders and marketing teams use us to design and build the whole site. UK agencies use us as a white-label development partner for builds, Shopify work and overflow. Either way you get a fixed quote and a start date in writing.",
        ],
      },
    ],
    servicesHeading: "Website services for UK businesses",
    services: SERVICES_WEB,
    processHeading: "How a website project runs",
    process: PROCESS_WEB,
    industries: ["Professional services", "E-commerce and D2C", "SaaS and startups", "Agencies", "Charities and non-profits", "Hospitality"],
    caseStudySlugs: ["usa-based-ngo", "sportsxcoin", "ab-capital-lead-generation"],
    faq: [
      {
        question: "Do you have an office in London?",
        answer: "No. Our teams are in Mumbai and Bhopal, India. We work with UK clients remotely, with calls during UK working hours.",
      },
      {
        question: "How much overlap is there with UK hours?",
        answer: "India is 4.5 to 5.5 hours ahead of the UK, so UK mornings and early afternoons overlap with our working day.",
      },
      {
        question: "Who owns the code?",
        answer: "You do. The repository, hosting and domain are in your name, and we hand over all logins.",
      },
      {
        question: "Can we start with a small project?",
        answer: "Yes. Many clients start with a small paid pilot, such as one landing page or a speed fix, before a full build.",
      },
    ],
    ctaHeading: "Get a website quote in pounds",
    ctaText: "Tell us what you need built. We reply within one working day with a scope, timeline and fixed price.",
    areaServed: { type: "City", name: "London" },
    serviceType: "Web development",
  },

  "website-development-company-bangalore": {
    path: "/website-development-company-bangalore",
    metaTitle: "Website Development Company for Bangalore",
    metaDescription:
      "Website development for Bangalore startups and businesses by Obsidian Six. Custom Next.js websites, web apps and stores that load fast and convert.",
    breadcrumb: "Website Development Company Bangalore",
    eyebrow: "Websites for Bangalore startups and businesses",
    h1: "Website Development Company for Bangalore Businesses",
    intro:
      "Obsidian Six builds custom websites, web apps and online stores for startups and established businesses in Bangalore. We write the code ourselves in Next.js and React and plan every site around the action you want a visitor to take.",
    sections: [
      {
        heading: "For startups that need more than a template",
        paragraphs: [
          "A Bangalore startup's website has to explain a new product quickly, capture demo requests and keep up as the company changes. We design clear product and pricing pages, build them in fast custom code and add an admin panel so your team can publish updates without a developer.",
          "For SaaS and B2B companies we connect forms to your CRM and set up conversion tracking from day one.",
        ],
      },
      {
        heading: "For established businesses",
        paragraphs: [
          "Clinics, institutes, real estate firms, manufacturers and service companies use us to replace slow, dated sites with ones that bring calls and enquiries. We rebuild without losing your Google rankings by redirecting every old URL to its new page.",
          "For brands that sell online we build stores with Indian payment gateways, shipping rules and order emails.",
        ],
      },
      {
        heading: "Clear scope and full ownership",
        paragraphs: [
          "You get a written scope, a fixed price and designs to approve before development. We work with Bangalore clients over calls and video. The domain, hosting and code are in your name.",
        ],
      },
    ],
    servicesHeading: "Website services for Bangalore businesses",
    services: SERVICES_WEB,
    processHeading: "How a website project runs",
    process: PROCESS_WEB,
    industries: ["SaaS and startups", "B2B technology", "Healthcare", "Education", "Real estate", "E-commerce and D2C"],
    caseStudySlugs: ["sportsxcoin", "usa-based-ngo", "pachmarhi-ayurveda"],
    faq: [
      {
        question: "Do you have an office in Bangalore?",
        answer: "Our offices are in Mumbai and Bhopal. We work with Bangalore clients remotely over calls and video.",
      },
      {
        question: "Can you build a web app as well as a marketing website?",
        answer: "Yes. We build marketing sites, web apps with logins and dashboards, and the backend and hosting they need.",
      },
      {
        question: "How much does a website cost?",
        answer: "We give a fixed quote after a short call. Our website cost calculator shows a rough range in a minute.",
      },
    ],
    ctaHeading: "Get a website quote for your Bangalore business",
    ctaText: "Tell us what you need built. We reply within one working day with a scope, timeline and fixed price.",
    areaServed: { type: "City", name: "Bengaluru" },
    serviceType: "Web development",
  },

  "website-development-company-chennai": {
    path: "/website-development-company-chennai",
    metaTitle: "Website Development Company for Chennai",
    metaDescription:
      "Website development for Chennai businesses by Obsidian Six. Custom, fast, SEO-ready websites, B2B catalogues and online stores with fixed quotes.",
    breadcrumb: "Website Development Company Chennai",
    eyebrow: "Websites for Chennai businesses",
    h1: "Website Development Company for Chennai Businesses",
    intro:
      "Obsidian Six builds custom websites, product catalogues and online stores for businesses in Chennai. Every site is coded for speed, set up for Google and built to turn visitors into enquiries.",
    sections: [
      {
        heading: "For manufacturers, exporters and B2B companies",
        paragraphs: [
          "Chennai's manufacturing, automotive and export businesses are often judged by buyers who have never visited the plant. We build websites that show capability clearly: product and capability pages, certifications, industries served and a request-for-quote form that reaches your sales team immediately.",
          "Catalogues can be managed from an admin panel so your team adds products and specifications without a developer.",
        ],
      },
      {
        heading: "For hospitals, institutes and service businesses",
        paragraphs: [
          "We build doctor and treatment pages for healthcare providers, course and admission pages for institutes, and service pages for professional firms, each with a short enquiry form and WhatsApp button.",
          "Sites load fast on mobile data and ship with clean URLs, structured data and Search Console connected, so they can start appearing for local searches.",
        ],
      },
      {
        heading: "Fixed price, your ownership",
        paragraphs: [
          "We agree the scope and price in writing and show designs before building. We work with Chennai clients over calls and video. The domain, hosting and code stay in your name.",
        ],
      },
    ],
    servicesHeading: "Website services for Chennai businesses",
    services: SERVICES_WEB,
    processHeading: "How a website project runs",
    process: PROCESS_WEB,
    industries: ["Manufacturing and automotive", "Exporters", "Healthcare", "Education", "IT services", "Retail and D2C"],
    caseStudySlugs: ["usa-based-ngo", "sportsxcoin", "shim-bhopal-mba-admissions"],
    faq: [
      {
        question: "Do you have an office in Chennai?",
        answer: "Our offices are in Mumbai and Bhopal. We work with Chennai clients remotely over calls and video.",
      },
      {
        question: "Can you build a product catalogue with quote requests?",
        answer: "Yes. We build catalogues with categories, specifications and request-for-quote forms that go straight to your sales team.",
      },
      {
        question: "How much does a website cost?",
        answer: "We give a fixed quote after a short call. Our website cost calculator shows a rough range in a minute.",
      },
    ],
    ctaHeading: "Get a website quote for your Chennai business",
    ctaText: "Tell us what you need built. We reply within one working day with a scope, timeline and fixed price.",
    areaServed: { type: "City", name: "Chennai" },
    serviceType: "Web development",
  },

  "website-development-company-las-vegas": {
    path: "/website-development-company-las-vegas",
    metaTitle: "Website Development for Las Vegas Businesses",
    metaDescription:
      "Website development for Las Vegas businesses by Obsidian Six. Custom, fast websites and stores built by a senior team in India. Fixed USD quotes.",
    breadcrumb: "Website Development Company Las Vegas",
    eyebrow: "Websites for Las Vegas businesses",
    h1: "Website Development for Las Vegas Businesses",
    intro:
      "Obsidian Six builds custom websites, online stores and web apps for businesses in Las Vegas. We currently work with a Las Vegas client, and deliver from our studios in India with a fixed price in US dollars and scheduled calls in Pacific time.",
    sections: [
      {
        heading: "Websites for a city that sells experiences",
        paragraphs: [
          "Las Vegas businesses compete for visitors and locals who decide fast and mostly on a phone. Hospitality and events, real estate, home services, clinics and local retailers all need a site that loads quickly, shows the offer and makes booking or calling one tap away.",
          "We design around that single action and build in custom code so the site stays fast when traffic spikes.",
        ],
      },
      {
        heading: "How working with an overseas team actually goes",
        paragraphs: [
          "You get one project lead, a written scope and a fixed quote. You approve designs in Figma before development and can open a staging link at any time. We hold calls in your morning and send written updates while you are offline, so work moves while you sleep.",
          "The repository, hosting and domain are in your name. You are never locked in.",
        ],
      },
      {
        heading: "Ready for search and ads",
        paragraphs: [
          "Sites ship with clean URLs, local business structured data, Google Business Profile links, analytics and conversion tracking, so local SEO and paid campaigns can start on launch day.",
        ],
      },
    ],
    servicesHeading: "Website services for Las Vegas businesses",
    services: SERVICES_WEB,
    processHeading: "How a website project runs",
    process: PROCESS_WEB,
    industries: ["Hospitality and events", "Real estate", "Home services", "Healthcare and wellness", "Retail and e-commerce", "Professional services"],
    caseStudySlugs: ["usa-based-ngo", "sportsxcoin", "ten-on-ten-stays"],
    faq: [
      {
        question: "Are you based in Las Vegas?",
        answer: "No. Our teams are in Mumbai and Bhopal, India. We work with our Las Vegas client remotely, with calls scheduled in Pacific time.",
      },
      {
        question: "How do calls work across time zones?",
        answer: "We schedule calls in your morning, which is our evening, and keep written updates flowing in between.",
      },
      {
        question: "Who owns the website and code?",
        answer: "You do. The domain, hosting and repository are in your name and we hand over all logins.",
      },
    ],
    ctaHeading: "Get a website quote in US dollars",
    ctaText: "Tell us what you need built. We reply within one working day with a scope, timeline and fixed price.",
    areaServed: { type: "City", name: "Las Vegas" },
    serviceType: "Web development",
  },

  "web-development-company-usa": {
    path: "/web-development-company-usa",
    metaTitle: "Web Development Team for US Businesses",
    metaDescription:
      "Web development for US businesses and agencies by Obsidian Six. A senior Next.js, React and Shopify team in India. Fixed USD quotes. You own the code.",
    breadcrumb: "Web Development Company USA",
    eyebrow: "For US businesses, startups and agencies",
    h1: "Web Development Company for US Businesses",
    intro:
      "Obsidian Six is a web development team in India that builds custom websites, Shopify and e-commerce stores and web apps for US businesses, startups and agencies. You get senior people, a fixed price in dollars and full ownership of the code.",
    sections: [
      {
        heading: "Why US companies work with us",
        paragraphs: [
          "The usual worries about offshore development are quality, communication and control. We handle each one directly: a named project lead, designs approved before development, a staging site you can open at any time, and calls in your morning with written updates in between.",
          "We have delivered for a US-based non-profit and currently work with a client in Las Vegas.",
        ],
      },
      {
        heading: "What we build",
        paragraphs: [
          "Marketing websites in Next.js and React that load fast and rank. Shopify and custom stores. Web apps with logins, dashboards and integrations. For agencies, white-label builds and overflow development under your brand.",
          "Every build includes clean URLs, structured data, analytics and conversion tracking, and accessibility basics such as contrast, labels and keyboard navigation.",
        ],
      },
      {
        heading: "Simple commercial terms",
        paragraphs: [
          "A written scope and fixed quote in USD, milestone payments, and a contract that assigns the code and designs to you. The repository, hosting and domain are in your name from day one. Many clients start with a small paid pilot before a full project.",
        ],
      },
    ],
    servicesHeading: "Web development services for US clients",
    services: SERVICES_WEB,
    processHeading: "How a project runs",
    process: PROCESS_WEB,
    industries: ["Startups and SaaS", "E-commerce and D2C", "Agencies", "Non-profits", "Hospitality", "Professional services"],
    caseStudySlugs: ["usa-based-ngo", "sportsxcoin", "ab-capital-lead-generation"],
    faq: [
      {
        question: "Do you have a US office?",
        answer: "No. Our teams are in Mumbai and Bhopal, India. We work with US clients remotely and schedule calls in US morning hours.",
      },
      {
        question: "Who owns the code and designs?",
        answer: "You do. Ownership is assigned to you in the contract, and the repository, hosting and domain are in your name.",
      },
      {
        question: "Can we start with a small pilot?",
        answer: "Yes. A landing page, a speed fix or a single feature is a common first project.",
      },
      {
        question: "Do you work white-label for agencies?",
        answer: "Yes. We build under your brand and stay behind the scenes.",
      },
    ],
    ctaHeading: "Get a fixed quote in US dollars",
    ctaText: "Tell us what you need built. We reply within one working day with a scope, timeline and fixed price.",
    areaServed: { type: "Country", name: "United States" },
    serviceType: "Web development",
  },
};

export const landingPageSlugs = Object.keys(landingPages);
