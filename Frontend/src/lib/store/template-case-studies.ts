import type { TemplateCaseStudy } from "@/lib/models/case-study.types";

const templateCaseStudiesData: TemplateCaseStudy[] = [
  {
    "id": "aia-india",
    "name": "AIA India",
    "slug": "aia-india-website",
    "category": "Industry Association",
    "pageType": "template",
    "details": "An information and CRM website for India's automation industry body, with a member directory, searchable library and connected forms.",
    "image": "/case-studies/aia-india/01-card-image.jpg",
    "tags": [
      "Custom CMS",
      "CRM",
      "Next.js",
      "Google Sheets"
    ],
    "heroImage": "/case-studies/aia-india/02-hero-image.jpg",
    "heroVideo": "",
    "overviewVideo": "",
    "ChallengeVideo": "",
    "ApproachVideo": "",
    "ResultVideo": "",
    "caseSection": {
      "data": "An information website that captures every enquiry for",
      "highlight": "India's automation industry"
    },
    "overview": "The Automation Industry Association (AIA) brings together companies that build, sell and maintain automation technology in India. Obsidian Six built its website in partnership with Steady Pebbles. Visitors find information quickly, and the AIA team manages content and enquiries in one place.",
    "gallery": [
      {
        "img": "/case-studies/aia-india/07-gallery-search.jpg",
        "text": "One search across pages, members, events, articles and news"
      },
      {
        "img": "/case-studies/aia-india/08-gallery-membership-form.jpg",
        "text": "Membership application form"
      },
      {
        "img": "/case-studies/aia-india/09-gallery-contact-form.jpg",
        "text": "Contact form with privacy consent"
      },
      {
        "img": "/case-studies/aia-india/10-gallery-newsletter-signup.jpg",
        "text": "Newsletter sign-up"
      },
      {
        "img": "/case-studies/aia-india/11-gallery-add-event.jpg",
        "text": "Adding an event from the admin panel"
      }
    ],
    "twoImage": {
      "leftPanel": {
        "bgImage": "/case-studies/aia-india/05-two-image-left-mobile-home.jpg",
        "topLabel": "AIA India",
        "bottomLabel": "Mobile website"
      },
      "rightPanel": {
        "bgImage": "/case-studies/aia-india/06-two-image-right-mobile-directory.jpg"
      }
    },
    "challenge": {
      "data": "AIA had years of articles and events to organise, and four kinds of visitors, each with a different question.",
      "image1": "/case-studies/aia-india/03-challenge-events-library.jpg",
      "image2": "/case-studies/aia-india/04-challenge-self-assessment.jpg",
      "point": [
        {
          "name": "Different visitors",
          "detail": "Technology providers, service providers, manufacturers and institutes each needed their own path through the site."
        },
        {
          "name": "A large library",
          "detail": "81 articles, 11 news posts and 43 events had to be easy to browse and search."
        },
        {
          "name": "Many types of enquiry",
          "detail": "Membership, self-assessment, brochure and general enquiries needed separate forms and one place to track them."
        }
      ]
    },
    "approaches": [
      {
        "name": "Clear structure",
        "detail": "Six main sections cover About AIA, Membership, Industry Insights, Talent Connect, Events and Contact."
      },
      {
        "name": "Member directory",
        "detail": "Visitors filter companies by manufacturing sector, technology or service. Every member has its own page."
      },
      {
        "name": "Site-wide search",
        "detail": "One search box covers pages, members, events, articles, news and leadership."
      },
      {
        "name": "Connected forms",
        "detail": "Enquiries are saved in the admin panel, the visitor gets a thank-you email, and a copy goes to Google Sheets."
      },
      {
        "name": "Enquiry tracking",
        "detail": "The team marks each enquiry New, Contacted or Closed, and can see what the visitor read or downloaded."
      },
      {
        "name": "Privacy",
        "detail": "Forms carry a consent notice, and analytics runs only after a visitor accepts cookies."
      }
    ],
    "results": [
      {
        "img": "/case-studies/aia-india/12-result-article-library.jpg",
        "title": "92 articles and news posts",
        "highlight": "in one library",
        "data": "Visitors filter articles and news by type, or search the full library by keyword."
      },
      {
        "img": "/case-studies/aia-india/13-result-member-directory.jpg",
        "title": "19 member companies",
        "highlight": "in one directory",
        "data": "Three filters and a keyword search help visitors find the right automation company."
      },
      {
        "img": "/case-studies/aia-india/14-result-enquiry-panel-sample-data.jpg",
        "title": "Every form enquiry",
        "highlight": "saved with a status",
        "data": "The team sees who enquired, what they read and who needs a follow-up. Shown with sample data."
      },
      {
        "img": "/case-studies/aia-india/15-result-admin-dashboard.jpg",
        "title": "Content updates",
        "highlight": "without a developer",
        "data": "The AIA team updates articles, events, members, FAQs and banners from one admin panel."
      }
    ],
    "impacts": [
      {
        "name": "Easier to explore",
        "detail": "Visitors reach articles, events and member details through one menu and one search."
      },
      {
        "name": "Organised follow-up",
        "detail": "Form enquiries and assessments sit in one panel with a status, so the team knows whom to contact next."
      },
      {
        "name": "Ready to grow",
        "detail": "New articles, events and members are added to the sitemap automatically, so search engines can find them."
      }
    ],
    "detail": "AIA now has an information website and an enquiry system working together. Visitors find what they need, the right form captures their interest, and the AIA team manages content and follow-ups from one admin panel."
  },


  // {
  //   "id": "luxury_car_investment",
  //   "name": "Luxury Car Investment",
  //   "slug": "luxury-car-tokenization-blockchain-marketplace",
  //   "category": "Fintech & Automotive",
  //   "gallery": [
  //     { "img": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2Fyc3xlbnwwfHwwfHx8MA%3D%3D", "text": "The Vault: Secure blockchain-based tokenization of rare collectible vehicles." },
  //     { "img": "https://plus.unsplash.com/premium_photo-1682125845754-9a4b0d77a66a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2Fyc3xlbnwwfHwwfHx8MA%3D%3D", "text": "Interactive 3D car customization tool blending digital and physical sales." },
  //     { "img": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y2Fyc3xlbnwwfHwwfHx8MA%3D%3D", "text": "Blockchain infrastructure for transparent fractional ownership and profit distribution." },
  //     { "img": "https://images.unsplash.com/photo-1542362567-b07e54358753?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y2Fyc3xlbnwwfHwwfHx8MA%3D%3D", "text": "Advanced microservices architecture for global scalability and secure transactions." },
  //     { "img": "https://images.unsplash.com/photo-1513036191774-b2badb8fcb76?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNhcnN8ZW58MHx8MHx8fDA%3D", "text": "AI-powered real-time assistance and investment monitoring dashboard." }
  //   ],
  //   "details": "Revolutionized luxury automotive investment by combining blockchain tokenization with a high-end marketplace, enabling fractional ownership and increasing user engagement by 200%.",
  //   "image": "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=1170&auto=format&fit=crop",
  //   "tags": ["Blockchain", "Tokenization", "Fintech", "Next.js", "AI Integration"],
  //   "heroImage": "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=1170&auto=format&fit=crop",
  //   "heroVideo": "/videos/Eurotech/eurotech.mp4",
  //   "overviewVideo": "/videos/Eurotech/eurotech2.mp4",
  //   "ChallengeVideo": "/videos/Eurotech/Video2.mp4",
  //   "ApproachVideo": "",
  //   "ResultVideo": "",


  //   "caseSection": {
  //     "data": "Luxury Car Ownership Through Blockchain &",
  //     "highlight": "Tokenization"
  //   },
  //   "overview": "Luxury Car Investment is a digital ecosystem combining automotive excellence and financial innovation. It allows collectors and investors to buy, sell, and customize luxury vehicles while introducing a fractional ownership model through tokenized auctions. By utilizing blockchain for transparency and AI for support, the platform opens access to premium automotive assets for a global audience.",
  //   "twoImage": {
  //     "leftPanel": {
  //       "bgImage": "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1400",
  //       "topLabel": "Platform",
  //       "bottomLabel": "Token Vault"
  //     },
  //     "rightPanel": {
  //       "bgImage": "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=1400"
  //     }
  //   },
  //   "challenge": {
  //     "data": "Building a digital asset ecosystem for the luxury automotive market involved overcoming high barriers to entry and technical complexity:",
  //     "image1": "https://plus.unsplash.com/premium_photo-1664303847960-586318f59035?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  //     "image2": "https://images.unsplash.com/photo-1554223090-7e482851df45?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTh8fGNhcnN8ZW58MHx8MHx8fDA%3D",
  //     "point": [
  //       {
  //         "name": "Complex Payment Integration",
  //         "detail": "Integrating secure infrastructure to handle both fiat and cryptocurrency transactions in real time for high-value assets."
  //       },
  //       {
  //         "name": "Fractional Ownership Hurdles",
  //         "detail": "Enabling tokenization required secure backend systems for token minting, distribution, and automated profit sharing."
  //       },
  //       {
  //         "name": "Dual Audience Engagement",
  //         "detail": "Catering simultaneously to traditional luxury car buyers and modern crypto investors within a unified user experience."
  //       },
  //       {
  //         "name": "Technical Scalability",
  //         "detail": "Developing a microservices architecture capable of global scaling with integrated AI support and deep CRM functionality."
  //       }
  //     ]
  //   },
  //   "approaches": [
  //     {
  //       "name": "MICROSERVICES & HYBRID PAYMENTS",
  //       "detail": "Built a TypeScript/Next.js architecture separating marketplace operations from crypto processing to ensure stability and secure hybrid payment gateways."
  //     },
  //     {
  //       "name": "BLOCKCHAIN-BASED 'THE VAULT'",
  //       "detail": "Developed a system for tokenizing collectible vehicles, allowing users to buy participation tokens and receive automated profit distributions."
  //     },
  //     {
  //       "name": "AI & INTERACTIVE CUSTOMIZATION",
  //       "detail": "Implemented an AI-powered chatbot for real-time support and an interactive configuration tool to increase emotional investment and engagement."
  //     }
  //   ],
  //   "results": [
  //     {
  //       "img": "https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTJ8fGNhcnN8ZW58MHx8MHx8fDA%3D",
  //       "title": "200% Increase in ",
  //       "highlight": "User Engagement",
  //       "data": "The customization tool and tokenization model led to a massive surge in time spent on the platform."
  //     },
  //     {
  //       "img": "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  //       "title": "Global Market ",
  //       "highlight": "Expansion",
  //       "data": "Offering crypto payments removed cross-border barriers, significantly broadening the investor pool."
  //     },
  //     {
  //       "img": "https://images.unsplash.com/photo-1593544340816-93d84a106415?q=80&w=1195&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  //       "title": "Frictionless ",
  //       "highlight": "Buyer Journey",
  //       "data": "AI interactions and a custom CRM reduced support response times and improved retention rates."
  //     },
  //     {
  //       "img": "https://plus.unsplash.com/premium_photo-1736592234354-9b9b5807d801?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTd8fGNhcnN8ZW58MHx8MHx8fDA%3D",
  //       "title": "New Asset ",
  //       "highlight": "Liquidity",
  //       "data": "Tokenization lowered entry barriers, turning multi-million dollar cars into accessible, liquid digital assets."
  //     }
  //   ],
  //   "impacts": [
  //     {
  //       "name": "Pioneering Fintech Innovation",
  //       "detail": "Successfully merged luxury automotive assets with blockchain, creating a new digitally tradable asset class."
  //     },
  //     {
  //       "name": "Automated Investment Cycles",
  //       "detail": "Established transparent, automated profit distribution systems that build trust in high-stakes investments."
  //     },
  //     {
  //       "name": "Scalable Future-Ready Platform",
  //       "detail": "Created a path for global expansion with a stack ready to onboard manufacturers and dealers worldwide."
  //     }
  //   ],
  //   "detail": "By integrating a sophisticated blockchain tokenization engine with a high-performance luxury marketplace, we transformed rare vehicles into accessible digital investments. The platform successfully combined TypeScript, Next.js, and secure smart contract logic to deliver a 200% boost in engagement and a scalable growth engine that bridges the gap between traditional collectors and modern crypto investors.",
  //   "pageType": "template"
  // },

{
    id: "pachmarhi",
    name: "Pachmarhi Ayurveda",
    slug: "pachmarhi-ayurveda",
    category: "Healthcare",
    "gallery": [
      {
        "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "text": "LinkedIn engagement strategies targeting project heads."
      },
      {
        "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "text": "Streamlining the B2B sales cycle by 30% through automation."
      },
      {
        "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "text": "Authority-driven content creation for industrial buyers."
      },
      {
        "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "text": "Reducing manual handling of leads by 40% via CRM integration."
      },
      {
        "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "text": "Establishing long-term digital authority in heavy engineering."
      }
    ],

    "twoImage": {

      "leftPanel": {
        "bgImage": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "topLabel": "Platform",
        "bottomLabel": "Token Vault"
      },
      "rightPanel": {
        "bgImage": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80"
      }
    },

    details:
      "A comprehensive digital marketing strategy that increased organic traffic by 150% and boosted online sales by 80% within six months.",
    image:
      "/images/pachmarhi-ayurveda.png",
    tags: ["Website", "Branding", "Marketing"],
    heroImage: "/images/case-study/pach.png",
    "heroVideo": "",  
    "overviewVideo": "",
    "ChallengeVideo": "",
    "ApproachVideo": "",
    "ResultVideo": "",


    caseSection: {
      data: "How We Transformed a Legacy Ayurveda Brand into a",
      highlight: "Digital Success",
    },

    overview:
      "Pachmarhi Ayurveda is a well-established Ayurvedic brand rooted in the heart of Madhya Pradesh. Known for its pure and effective natural oils and remedies, the brand has built a loyal customer base through offline sales and word-of-mouth marketing. However, in an increasingly digital world, their lack of an online presence limited their growth potential. In 2022, we partnered with them to take their brand digital, establish a strong online identity, and unlock nationwide sales opportunities.",
    challenge: {
      "image1": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
      "image2": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
      data: "Despite their strong offline reputation, Pachmarhi Ayurveda faced several hurdles in the digital space:",
      point: [
        {
          name: "Limited Digital Presence",
          detail: "No significant reach or branding across online platforms.",
        },
        {
          name: "No Social Media Strategy",
          detail: "Struggled with organic reach and lacked engaging content.",
        },
        {
          name: "Skepticism About Digital Marketing ",
          detail:
            "Initially, the client did not believe in the power of digital platforms.",
        },
        {
          name: "No E-commerce Website",
          detail:
            "Without an online store, their sales were restricted to offline retail.",
        },
        {
          name: "Trust Issues in the Ayurveda Industry",
          detail:
            "Many fake brands existed in the market, making credibility a key factor.",
        },
      ],
    },
    approaches: [
      {
        name: "REBRANDING DIGITAL PRESENCE",
        detail:
          "Established Pachmarhi Ayurveda as a credible and trustworthy brand in the online market.",
      },
      {
        name: "ORGANIC SOCIAL MEDIA GROWTH",
        detail:
          "Developed engaging and educational content that resonated with Ayurveda audiences.",
      },
      {
        name: "TARGETED PAID AD CAMPAIGNS",
        detail:
          "Established Pachmarhi Ayurveda as a credible and trustworthy brand in the online market.",
      },
      {
        name: "E-COMMERCE WEBSITE DEVELOPMENT",
        detail:
          "Designed and launched a user-friendly, conversion-optimized website within one month.",
      },
      {
        name: "PR & BRAND AWARENESS INITIATIVES",
        detail:
          "Built credibility through media coverage and online trust-building efforts.",
      },
    ],
    results: [
      {
        img: "https://storage.googleapis.com/a1aa/image/T_kWvK97-hQhiFsMJMEb_8cUyB7ANVyRZ8LC0_H3BS4.jpg",
        title: "DOMINATING ",
        highlight: "DIGITAL PRESENCE",
        data: "Became one of the top Ayurvedic brands online with a strong following",
      },
      {
        img: "https://storage.googleapis.com/a1aa/image/T_kWvK97-hQhiFsMJMEb_8cUyB7ANVyRZ8LC0_H3BS4.jpg",
        title: "Successful ",
        highlight: "E-commerce Launch",
        data: "Enabled nationwide online sales, increasing accessibility.",
      },
      {
        img: "https://storage.googleapis.com/a1aa/image/T_kWvK97-hQhiFsMJMEb_8cUyB7ANVyRZ8LC0_H3BS4.jpg",
        title: "5-7X Monthly ",
        highlight: "Growth",
        data: "Online sales increased month over month (MoM) by 5-7X",
      },
      {
        img: "https://storage.googleapis.com/a1aa/image/T_kWvK97-hQhiFsMJMEb_8cUyB7ANVyRZ8LC0_H3BS4.jpg",
        title: "Expanded",
        highlight: "Customer Base",
        data: "Enabled nationwide online sales, increasing accessibility.",
      },
    ],
    impacts: [
      {
        name: "Stronger Brand Credibility",
        detail:
          "Established Pachmarhi Ayurveda as a trusted name in the Ayurvedic industry",
      },
      {
        name: "Revenue Growth",
        detail:
          "Online sales now contribute significantly to their overall revenue.",
      },
      {
        name: "Sustained Online Engagement",
        detail:
          "Ongoing social media and digital marketing ensure long-term success.",
      },
    ],
    detail:
      "With a powerful digital presence and consistent online growth, Pachmarhi Ayurveda has successfully expanded beyond its offline roots, proving that even traditional brands can thrive in the digital age.",
    pageType: "custom",
  },

{
    "id": "sweet_protection_ecommerce",
    "name": "Prime play",
    "slug": "sweet-protection-custom-tech-ecommerce-performance-gear",
    "category": "E-commerce & Sports Technology",
    "gallery": [
      { "img": "/SweetProtection/image3.png", "text": "Custom-built backend infrastructure supporting real-time inventory and global scaling." },
      { "img": "/SweetProtection/image1.png", "text": "Premium product discovery interface for high-performance sports helmets and gear." },
      { "img": "/SweetProtection/image4.png", "text": "Advanced filtering systems for navigating complex product catalogs and variants." },
      { "img": "/SweetProtection/image2.png", "text": "Seamless mobile-first shopping experience optimized for global cycling enthusiasts." },
      { "img": "/SweetProtection/image5.png", "text": "Integrated CRM and CMS dashboard giving internal teams full operational control." }
    ],
    "details": "Transformed Sweet Protection's digital presence by building a custom ReactJS-driven ecosystem that combines high-speed performance with a premium brand experience, significantly increasing conversion rates and global accessibility.",
    "image": "/SweetProtection/image2.png",
    "tags": ["ReactJS", "AWS Cloud", "Custom CMS", "Mobile-First", "SEO Optimization"],
    "heroImage": "/SweetProtection/image2.png",
    "heroVideo": "/SweetProtection/topVideo.mp4",
    "overviewVideo": "/SweetProtection/ProductQualityVideo.mp4",
    "ChallengeVideo": "/SweetProtection/productsSectionVideo.mp4",
    "ApproachVideo": "/SweetProtection/EndOfCaseVideo.mp4",
    "ResultVideo": "/SweetProtection/results.mp4",
    "caseSection": {
      "data": "Building a Tech-Driven E-commerce Experience for",
      "highlight": "High-Performance Gear"
    },
    "overview": "Sweet Protection is a globally recognized brand specializing in high-performance helmets and technical apparel. To support its international growth, we built a powerful digital ecosystem. By combining a ReactJS frontend with a custom-built backend on AWS, the platform delivers fast performance, seamless product discovery, and a premium brand experience that supports both operational efficiency and global customer expectations.",
    "twoImage": {
      "leftPanel": {
        "bgImage": "/SweetProtection/image6.png",
        "topLabel": "Commerce",
        "bottomLabel": "Performance Hub"
      },
      "rightPanel": {
        "bgImage": "/SweetProtection/image2.png"
      }
    },
    "challenge": {
      "data": "Managing a complex product ecosystem while maintaining speed and premium brand identity presented several key obstacles:",
      "image1": "/SweetProtection/image8.png",
      "image2": "/SweetProtection/image3.png",
      "point": [
        {
          "name": "Catalog Complexity",
          "detail": "Managing multiple categories (helmets, cycling, apparel) with numerous variants and high-res visuals without sacrificing speed."
        },
        {
          "name": "Global Performance",
          "detail": "Ensuring smooth user experiences across multiple regions and devices while handling high-resolution media delivery."
        },
        {
          "name": "Operational Bottlenecks",
          "detail": "Internal teams lacked the ability to manage products and content easily without constant technical assistance."
        },
        {
          "name": "Brand Identity Tension",
          "detail": "The need to balance functional e-commerce features with a high-end, premium lifestyle brand aesthetic."
        }
      ]
    },
    "approaches": [
      {
        "name": "DYNAMIC FRONTEND & CUSTOM BACKEND",
        "detail": "Developed a responsive ReactJS frontend paired with a custom backend infrastructure designed specifically to match Sweet Protection’s internal workflows."
      },
      {
        "name": "BESPOKE CMS & CRM SYSTEMS",
        "detail": "Built an intuitive management dashboard giving the internal team complete control over product listings, real-time inventory, and content updates."
      },
      {
        "name": "AWS INFRASTRUCTURE & MEDIA OPTIMIZATION",
        "detail": "Hosted the platform on AWS for high availability and implemented image optimization techniques to ensure rapid loading of premium visual content."
      }
    ],
    "results": [
      {
        "img": "/SweetProtection/result1.png",
        "title": "Improved ",
        "highlight": "Conversion Rates",
        "data": "Streamlined navigation and a friction-free checkout process led to a significant increase in customer purchases."
      },
      {
        "img": "/SweetProtection/result2.png",
        "title": "Operational ",
        "highlight": "Autonomy",
        "data": "The custom CRM/CMS reduced dependency on developers, allowing marketing teams to update content in real-time."
      },
      {
        "img": "/SweetProtection/image1.png",
        "title": "Seamless Global ",
        "highlight": "Scalability",
        "data": "Multi-currency and location-based settings allowed the brand to easily expand its reach into new international markets."
      },
      {
        "img": "/SweetProtection/result1.png",
        "title": "Search & Mobile ",
        "highlight": "Dominance",
        "data": "An SEO-friendly architecture and mobile-first design improved search visibility and cross-device engagement."
      }
    ],
    "impacts": [
      {
        "name": "Strengthened Digital Presence",
        "detail": "Transitioned from a traditional store to a powerful commerce hub that reflects the brand's premium market position."
      },
      {
        "name": "Effortless Catalog Expansion",
        "detail": "Created a scalable foundation that allows the brand to onboard new product innovations and categories without technical friction."
      },
      {
        "name": "Direct-to-Consumer Growth",
        "detail": "Empowered the brand to grow its D2C business alongside retail partnerships through a superior online customer journey."
      }
    ],
    "detail": "By integrating a dynamic ReactJS frontend with a custom backend and specialized CMS, we built a digital foundation that supports Sweet Protection's global ambitions. The platform successfully balanced high-resolution media with lightning-fast performance, delivering an optimized buyer journey that bridges the gap between technical sports performance and premium e-commerce.",
    "pageType": "template"
  },



// {
//     id: "ab_capital",
//     name: "AB Capital",
//     slug: "ab-capital-lead-generation",
//     category: "Lead Generation",
//     "gallery": [
//       {
//         "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
//         "text": "LinkedIn engagement strategies targeting project heads."
//       },
//       {
//         "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
//         "text": "Streamlining the B2B sales cycle by 30% through automation."
//       },
//       {
//         "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
//         "text": "Authority-driven content creation for industrial buyers."
//       },
//       {
//         "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
//         "text": "Reducing manual handling of leads by 40% via CRM integration."
//       },
//       {
//         "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
//         "text": "Establishing long-term digital authority in heavy engineering."
//       }
//     ],
//     "twoImage": {

//       "leftPanel": {
//         "bgImage": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
//         "topLabel": "Brand",
//         "bottomLabel": "Showcase"
//       },
//       "rightPanel": {
//         "bgImage": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80"
//       }
//     },

//     details:
//       "Transformed a compromised digital presence into a lead-generation powerhouse, generating 1.8M AED revenue with 30,000+ qualified leads.",
//     image:
//       "/ab/thumbnail.jpeg",
//     tags: ["Performance Marketing", "Website Recovery", "SEO", "Lead Generation"],
//     heroImage:
//       "https://plus.unsplash.com/premium_photo-1733306503329-7a8c701fa9ad?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//     "heroVideo": "",
//     "overviewVideo": "",
//     "ChallengeVideo": "",
//     "ApproachVideo": "",
//     "ResultVideo": "",
//     caseSection: {
//       data: "Transforming Lead Generation for",
//       highlight: "AB Capital Dubai",
//     },

//     overview:
//       "AB Capital is a premier business consultancy in Dubai, UAE, specializing in business setup, audit, and growth. Despite their expertise, they faced severe digital setbacks, including a hacked website and zero organic reach. We re-established their digital authority and implemented a high-scale lead funnel targeting the UAE, Russia, and India.",

//     challenge: {
//       data: "The client faced several critical hurdles that halted their digital growth and lead flow:",
//       "image1": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
//       "image2": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
//       point: [
//         {
//           name: "Compromised Digital Assets",
//           detail:
//             "Their website was hacked and flagged as adult content by Google, destroying their online credibility.",
//         },
//         {
//           name: "Dead Organic Reach",
//           detail:
//             "Zero visibility on search engines or social media, resulting in no engagement or brand presence.",
//         },
//         {
//           name: "Lead Quality Issues",
//           detail:
//             "Previous agencies failed to deliver relevant inquiries, leading to wasted spend and low-quality data.",
//         },
//         {
//           name: "Scalability Constraints",
//           detail:
//             "Needed to generate high-quality global leads under a strict budget with high ROI expectations.",
//         },
//       ],
//     },

//     approaches: [
//       {
//         name: "WEBSITE RECOVERY & SEO",
//         detail:
//           "Audited and fixed the compromised website, removed security threats, and optimized UI/UX for performance.",
//       },
//       {
//         name: "TARGETED AD FUNNELS",
//         detail:
//           "Launched segmented lead-generation campaigns for corporate professionals and foreign investors.",
//       },
//       {
//         name: "SOCIAL MEDIA REVAMP",
//         detail:
//           "Created high-impact content and influencer collaborations to revive brand awareness and trust.",
//       },
//     ],

//     results: [
//       {
//         img: "/ab/image2.png",
//         title: "Massive ",
//         highlight: "Lead Volume",
//         data: "Generated 30,000+ qualified leads in total, with 450+ delivered within the first month.",
//       },
//       {
//         img: "/ab/image1.png",
//         title: "Exceptional ",
//         highlight: "Revenue Growth",
//         data: "Generated 1.8 Million AED in revenue from leads with a 6x+ direct ROI.",
//       },
//       {
//         img: "/ab/image1.png",
//         title: "Lowest ",
//         highlight: "CPL Achieved",
//         data: "Achieved the lowest Cost Per Lead (CPL) at just 2 AED through data-driven optimization.",
//       },
//       {
//         img: "/ab/image2.png",
//         title: "Digital ",
//         highlight: "Revival",
//         data: "Achieved a 30% increase in website traffic and 50% boost in social engagement.",
//       },
//     ],

//     impacts: [
//       {
//         name: "From Risk to Reliability",
//         detail: "Transformed a flagged website into a trusted, high-performing asset for the consultancy.",
//       },
//       {
//         name: "Market Leadership",
//         detail: "Re-established AB Capital as a top-tier choice for business consultancy in the UAE.",
//       },
//       {
//         name: "Revenue Scalability",
//         detail:
//           "Our strategic digital efforts helped turn challenges into growth with a 20x+ ROAS on specific campaigns.",
//       },
//     ],

//     detail:
//       "By recovering a hacked infrastructure and applying hyper-targeted performance marketing, we turned AB Capital's digital crisis into a massive growth engine—delivering over 30,000 qualified leads, 1.8M AED in revenue, and establishing them as a market leader.",
//     pageType: "template",
//   },

// {
//     id: "shim_bhopal",
//     name: "Sant Hirdaram Institute of Management (SHIM)",
//     slug: "shim-bhopal-mba-admissions",
//     category: "Digital Strategy",
//     "gallery": [
//       {
//         "img": "/shim/gallery1.jpg",
//         "text": "LinkedIn engagement strategies targeting project heads."
//       },
//       {
//         "img": "/shim/gallery2.jpg",
//         "text": "Streamlining the B2B sales cycle by 30% through automation."
//       },
//       {
//         "img": "/shim/gallery3.jpg",
//         "text": "Authority-driven content creation for industrial buyers."
//       },
//       {
//         "img": "/shim/gallery4.jpg",
//         "text": "Reducing manual handling of leads by 40% via CRM integration."
//       }
//     ],
//     "twoImage": {
//       "leftPanel": {
//         "bgImage": "/shim/twoimage_left.jpg",
//         "topLabel": "PERFORMANCE MARKETING",
//         "bottomLabel": ""
//       },
//       "rightPanel": {
//         "bgImage": "/shim/twoimage_right.jpg"
//       }
//     },
//     details:
//       "Transformed a premier women's MBA college by filling 100% of seats, generating ₹60 Lakh+ in revenue with a 20x ROAS.",
//     image:
//       "/shim/thumbnail.jpeg",
//     tags: ["Performance Marketing", "Lead Generation", "Admission Strategy"],
//     heroImage:
//       "/shim/hero.jpg",
//     "heroVideo": "",
//     "overviewVideo": "",
//     "ChallengeVideo": "",
//     "ApproachVideo": "",
//     "ResultVideo": "",
//     caseSection: {
//       data: "Transforming SHIM into a",
//       highlight: "Premier Choice for MBA Aspirants",
//     },
//     overview:
//       "SHIM is a premier MBA college for girls in Bhopal, known for academic excellence. Despite their reputation, they struggled with candidate enrollment due to ineffective digital marketing. We implemented a data-driven 360-degree digital transformation to restore their market leadership and fill their admission cycle capacity.",
//     challenge: {
//       data: "SHIM faced critical hurdles that prevented them from reaching their enrollment potential:",
//       "image1": "/shim/challenge1.jpg",
//       "image2": "/shim/challenge2.jpg",
//       point: [
//         {
//           name: "Insufficient Candidate Enrollment",
//           detail:
//             "The institution struggled to fill available MBA seats during peak admission cycles.",
//         },
//         {
//           name: "High Volume of Fake Inquiries",
//           detail:
//             "Low-quality leads and 'junk' inquiries wasted significant administrative time and resources.",
//         },
//         {
//           name: "Stagnant Digital Presence",
//           detail:
//             "Low website traffic and poor social media reach made the brand invisible to modern aspirants.",
//         },
//         {
//           name: "Content & Design Gap",
//           detail:
//             "Existing media lacked a consistent strategy and failed to resonate with student aspirations.",
//         },
//       ],
//     },
//     approaches: [
//       {
//         name: "STRATEGIC REBRANDING",
//         detail:
//           "Refreshed the website and social media aesthetics to appeal to high-achieving female MBA aspirants.",
//       },
//       {
//         name: "INTENT-BASED LEAD GEN",
//         detail:
//           "Shifted focus to high-intent campaigns, delivering 400+ qualified admission leads while filtering junk.",
//       },
//       {
//         name: "CONTENT-FIRST SOCIAL STRATEGY",
//         detail:
//           "Developed viral-ready video content and reels that addressed student placement goals and pain points.",
//       },
//     ],
//     results: [
//       {
//         img: "/shim/image0.png",
//         title: "100% ",
//         highlight: "Enrollment Achieved",
//         data: "Successfully filled all 300 MBA seats, reaching full capacity for the program.",
//       },
//       {
//         img: "/shim/image1.png",
//         title: "Exceptional ",
//         highlight: "Revenue Growth",
//         data: "Optimized ad campaigns delivered a 20x ROAS and generated ₹60 Lakh+ in revenue.",
//       },
//       {
//         img: "/shim/image1.png",
//         title: "Viral ",
//         highlight: "Engagement",
//         data: "Recorded 70K+ views on key campaign reels, deeply resonating with the target audience.",
//       },
//       {
//         img: "/shim/image0.png",
//         title: "Explosive ",
//         highlight: "Platform Growth",
//         data: "Achieved 80% growth on Instagram and 60% on Facebook with 400K+ combined new visitors.",
//       },
//     ],
//     impacts: [
//       {
//         name: "Institutional Transformation",
//         detail: "Pivoted from declining visibility to a model of success in educational marketing.",
//       },
//       {
//         name: "Enhanced Brand Authority",
//         detail: "Established SHIM as the premier choice for female MBA aspirants in the region.",
//       },
//       {
//         name: "Operational Efficiency",
//         detail: "Reduced administrative waste by focusing exclusively on high-intent candidates.",
//       },
//     ],
//     detail:
//       "Our strategic marketing approach and rebranding efforts transformed SHIM’s digital presence. By combining aggressive performance marketing with a complete digital facelift, we achieved full admissions and a 20x ROAS—proving that the right strategy can lead the competitive admission landscape.",
//     pageType: "template"
//   },




{
    id: "ngo_usa",
    name: "USA-Based NGO",
    slug: "usa-based-ngo",
    category: "Non-Profit",
    "gallery": [
      {
        "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "text": "LinkedIn engagement strategies targeting project heads."
      },
      {
        "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "text": "Streamlining the B2B sales cycle by 30% through automation."
      },
      {
        "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "text": "Authority-driven content creation for industrial buyers."
      },
      {
        "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "text": "Reducing manual handling of leads by 40% via CRM integration."
      },
      {
        "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "text": "Establishing long-term digital authority in heavy engineering."
      }
    ],
    "twoImage": {

      "leftPanel": {
        "bgImage": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "topLabel": "Platform",
        "bottomLabel": "Token Vault"
      },
      "rightPanel": {
        "bgImage": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80"
      }
    },

    details:
      "Revamped a USA-based NGO’s digital presence to enhance engagement, drive donations, and improve outreach.",
    image:
      "/USANGOCaseStudy/thumbnail.jpeg",
    tags: ["Website", "Fundraising", "Digital Strategy"],
    heroImage:
      "https://storage.googleapis.com/a1aa/image/T_kWvK97-hQhiFsMJMEb_8cUyB7ANVyRZ8LC0_H3BS4.jpg",
    "heroVideo": "",

    "overviewVideo": "",
    "ChallengeVideo": "",
    "ApproachVideo": "",
    "ResultVideo": "",


    caseSection: {
      data: "Transforming a USA-Based NGO’s",
      highlight: "Digital Presence",
    },

    overview:
      "A USA-based NGO approached us for a modern, impactful website that would strengthen their digital presence, engage supporters, and drive donations. The NGO lacked a clear digital direction and needed a site that reflected their mission while improving outreach and fundraising efforts.",

    challenge: {
      "image1": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
      "image2": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
      data: "The NGO faced multiple digital hurdles that limited its impact:",
      point: [
        {
          name: "Undefined Scope",
          detail:
            "The project lacked a clear vision, requiring us to define objectives from scratch.",
        },
        {
          name: "Engagement Issues",
          detail:
            "The existing website failed to effectively communicate the NGO’s values and engage the audience.",
        },
        {
          name: "Donation Barriers",
          detail:
            "No dedicated, user-friendly donation page, making fundraising difficult.",
        },
        {
          name: "Content Gaps",
          detail:
            "The content did not align with the NGO’s mission, reducing impact and resonance with supporters.",
        },
      ],
    },

    approaches: [
      {
        name: "WEBSITE DESIGN & DEVELOPMENT",
        detail:
          "Built a sleek, dark-themed website with professional appeal, clear CTAs, and streamlined navigation.",
      },
      {
        name: "CONTENT REVAMP",
        detail:
          "Reworked the “About Us” page to be compelling and aligned with the NGO’s values, history, and mission.",
      },
      {
        name: "DONATION PAGE INTEGRATION",
        detail:
          "Developed a secure, user-friendly donation page with multiple payment options for seamless contributions.",
      },
      {
        name: "MOBILE OPTIMIZATION",
        detail:
          "Ensured a fully responsive design for an optimized experience across all devices.",
      },
    ],

    results: [
      {
        img: "https://storage.googleapis.com/a1aa/image/T_kWvK97-hQhiFsMJMEb_8cUyB7ANVyRZ8LC0_H3BS4.jpg",
        title: "Enhanced ",
        highlight: "Digital Presence",
        data: "The new website effectively communicates the NGO’s mission and engages supporters.",
      },
      {
        img: "https://storage.googleapis.com/a1aa/image/T_kWvK97-hQhiFsMJMEb_8cUyB7ANVyRZ8LC0_H3BS4.jpg",
        title: "Stronger ",
        highlight: "Engagement",
        data: "Revamped content led to deeper connections with visitors and potential donors.",
      },
      {
        img: "https://storage.googleapis.com/a1aa/image/T_kWvK97-hQhiFsMJMEb_8cUyB7ANVyRZ8LC0_H3BS4.jpg",
        title: "Increased ",
        highlight: "Donations",
        data: "A user-friendly donation page led to a significant increase in contributions.",
      },
      {
        img: "https://storage.googleapis.com/a1aa/image/T_kWvK97-hQhiFsMJMEb_8cUyB7ANVyRZ8LC0_H3BS4.jpg",
        title: "Optimized ",
        highlight: "Mobile Experience",
        data: "Supporters could now easily access information and donate from any device.",
      },
    ],

    impacts: [
      {
        name: "Stronger Online Presence",
        detail:
          "Positioned the NGO as a credible and impactful organization in the digital space.",
      },
      {
        name: "Higher Fundraising Success",
        detail:
          "The improved donation process resulted in more contributions and donor trust.",
      },
      {
        name: "Sustained Engagement",
        detail:
          "The redesigned content strategy continues to attract and retain supporters.",
      },
    ],

    detail:
      "Through strategic design, improved content, and a focus on functionality, we transformed the NGO's website into a powerful tool for digital engagement and fundraising—leading to more inquiries, increased donations, and a stronger brand presence.",
    pageType: "template",
  },

{
    id: "ten_on_ten_stays",
    name: "Ten On Ten Stays",
    slug: "ten-on-ten-stays",
    category: "Hospitality & Marketing",
    "gallery": [
      {
        "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "text": "LinkedIn engagement strategies targeting project heads."
      },
      {
        "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "text": "Streamlining the B2B sales cycle by 30% through automation."
      },
      {
        "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "text": "Authority-driven content creation for industrial buyers."
      },
      {
        "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "text": "Reducing manual handling of leads by 40% via CRM integration."
      },
      {
        "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "text": "Establishing long-term digital authority in heavy engineering."
      }
    ],
    "twoImage": {

      "leftPanel": {
        "bgImage": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "topLabel": "Platform",
        "bottomLabel": "Token Vault"
      },
      "rightPanel": {
        "bgImage": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80"
      }
    },

    details:
      "Developed a high-converting digital presence for Ten On Ten Stays, positioning them as a 360° revenue growth partner for hotels and resorts.",
    image: "/images/hospitality-marketing.png",
    tags: ["Website", "Branding", "SEO", "UI/UX"],
    heroImage:
      "https://img.freepik.com/free-photo/beautiful-castle-architecture_23-2150754875.jpg?t=st=1743222693~exp=1743226293~hmac=69bb516d07c39aaf4f09a4b6fb7508f3360a038fa9b7d098e6dc996be7687f8b&w=1380",
    "heroVideo": "",
    "overviewVideo": "",
    "ChallengeVideo": "",
    "ApproachVideo": "",
    "ResultVideo": "",


    caseSection: {
      data: "How We Built a Strong Brand Presence for",
      highlight: "Ten On Ten Stays",
    },

    overview:
      "Ten On Ten Stays, a hospitality marketing & management agency, needed a strong brand presence to showcase itself as more than just a service provider—it’s a 360° business growth and revenue management solution for hotels and resorts. We focused on developing a compelling website, strategic content, and engaging visuals to transform their online identity.",

    challenge: {
      data: "The company faced key branding and digital challenges:",
      "image1": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
      "image2": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
      point: [
        {
          name: "Unclear Brand Positioning",
          detail:
            "Perceived only as a marketing agency, not a full-scale growth partner.",
        },
        {
          name: "No Website or Content",
          detail:
            "Lacked an online presence to establish credibility and attract clients.",
        },
        {
          name: "No Storytelling",
          detail:
            "Needed a compelling narrative to connect with hotel owners and investors.",
        },
        {
          name: "No Visual Identity",
          detail:
            "Lacked graphics and animations to showcase expertise and engagement.",
        },
      ],
    },

    approaches: [
      {
        name: "WEBSITE DEVELOPMENT & UI/UX EXCELLENCE",
        detail:
          "Designed a high-conversion website with intuitive navigation, speed optimization, and seamless performance.",
      },
      {
        name: "POWERFUL BRAND STORYTELLING & CONTENT STRATEGY",
        detail:
          "Developed engaging content and persuasive copy to position Ten On Ten Stays as a hospitality revenue growth expert.",
      },
      {
        name: "VISUAL & MOTION GRAPHICS FOR MAXIMUM IMPACT",
        detail:
          "Created compelling brand visuals, integrated animations, and dynamic content to enhance engagement and trust.",
      },
    ],

    results: [
      {
        img: "https://storage.googleapis.com/a1aa/image/T_kWvK97-hQhiFsMJMEb_8cUyB7ANVyRZ8LC0_H3BS4.jpg",
        title: "Clear ",
        highlight: "Brand Positioning",
        data: "Now recognized as a revenue & business growth partner, not just a marketing agency.",
      },
      {
        img: "https://storage.googleapis.com/a1aa/image/T_kWvK97-hQhiFsMJMEb_8cUyB7ANVyRZ8LC0_H3BS4.jpg",
        title: "High ",
        highlight: "Engagement & Conversions",
        data: "The website’s user experience led to increased lead generation and customer trust.",
      },
      {
        img: "https://storage.googleapis.com/a1aa/image/T_kWvK97-hQhiFsMJMEb_8cUyB7ANVyRZ8LC0_H3BS4.jpg",
        title: "Top-Tier ",
        highlight: "UI & Website Trust",
        data: "A sleek, intuitive, and high-performing website that instills confidence in clients.",
      },
      {
        img: "https://storage.googleapis.com/a1aa/image/T_kWvK97-hQhiFsMJMEb_8cUyB7ANVyRZ8LC0_H3BS4.jpg",
        title: "SEO & ",
        highlight: "Ranking Success",
        data: "Positioned among the top hospitality marketing agencies in search results.",
      },
      {
        img: "https://storage.googleapis.com/a1aa/image/T_kWvK97-hQhiFsMJMEb_8cUyB7ANVyRZ8LC0_H3BS4.jpg",
        title: "100% ",
        highlight: "Optimized Performance",
        data: "The website is lightning-fast, mobile-friendly, and user-focused for the best experience.",
      },
    ],

    impacts: [
      {
        name: "Stronger Market Position",
        detail:
          "Ten On Ten Stays is now seen as a top-tier hospitality growth solution.",
      },
      {
        name: "Increased Client Acquisition",
        detail:
          "The revamped digital strategy helped attract more hotel & resort partners.",
      },
      {
        name: "Long-Term SEO Benefits",
        detail:
          "Ongoing content and optimization continue to drive traffic and engagement.",
      },
    ],

    detail:
      "We transformed Ten On Ten Stays from an undefined brand into a powerful, trusted name in hospitality business growth. Now, it not only markets and manages hotels—it drives real revenue and long-term success through strategic branding and digital presence.",
    pageType: "template",
  },

{
    id: "sportsxcoin",
    name: "Sportsxcoin",
    slug: "sportsxcoin",
    category: "Cryptocurrency",
    "gallery": [
      {
        "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "text": "LinkedIn engagement strategies targeting project heads."
      },
      {
        "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "text": "Streamlining the B2B sales cycle by 30% through automation."
      },
      {
        "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "text": "Authority-driven content creation for industrial buyers."
      },
      {
        "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "text": "Reducing manual handling of leads by 40% via CRM integration."
      },
      {
        "img": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "text": "Establishing long-term digital authority in heavy engineering."
      }
    ],
    "twoImage": {

      "leftPanel": {
        "bgImage": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
        "topLabel": "Platform",
        "bottomLabel": "Token Vault"
      },
      "rightPanel": {
        "bgImage": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80"
      }
    },

    details:
      "Developed a bold, engaging website for Sportsxcoin, driving pre-sales and establishing a strong digital presence in the crypto-sports market.",
    image:
      "/SportXcoinCaseStudy/thumbnail.jpeg",
    tags: ["Website", "Crypto Wallet", "Branding", "UI/UX"],
    heroImage:
      "https://images.unsplash.com/photo-1628151015968-3a4429e9ef04?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "heroVideo": "",
    "overviewVideo": "",
    "ChallengeVideo": "",
    "ApproachVideo": "",
    "ResultVideo": "",


    caseSection: {
      data: "How We Built a High-Impact Platform for",
      highlight: "Sportsxcoin",
    },

    overview:
      "Sportsxcoin, a new player in the cryptocurrency market, needed a bold, engaging website to attract a niche audience and drive pre-sales for their sports-themed coins. With no defined scope of work, they required a creative, effective, and technically sound platform that would set them apart from competitors.",

    challenge: {
      data: "Sportsxcoin faced key digital and strategic challenges:",
      "image1": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
      "image2": "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80",
      point: [
        {
          name: "Undefined Scope",
          detail:
            "The client had no clear roadmap for the project, requiring full creative and strategic direction.",
        },
        {
          name: "Niche Audience",
          detail:
            "Needed to attract both crypto enthusiasts and sports fans in a competitive market.",
        },
        {
          name: "Unique Design Requirements",
          detail:
            "Required a comic-themed, dark mode website tailored to their brand identity.",
        },
        {
          name: "Crypto Wallet Integration",
          detail:
            "Essential for seamless pre-sale transactions and user convenience.",
        },
      ],
    },

    approaches: [
      {
        name: "DYNAMIC WEBSITE DEVELOPMENT & DESIGN",
        detail:
          "Created a dark mode, comic-themed UI tailored for the crypto-sports niche, with high-performance optimization.",
      },
      {
        name: "CONVERSION-FOCUSED PRE-SALE LANDING PAGE",
        detail:
          "Designed a persuasive and user-friendly landing page with strategic CTAs to drive immediate action.",
      },
      {
        name: "CUSTOM CONTENT WRITING",
        detail:
          "Developed engaging and educational content to build trust and establish Sportsxcoin as a unique player in the crypto market.",
      },
    ],

    results: [
      {
        img: "https://storage.googleapis.com/a1aa/image/T_kWvK97-hQhiFsMJMEb_8cUyB7ANVyRZ8LC0_H3BS4.jpg",
        title: "Successful ",
        highlight: "First Pre-Sale",
        data: "High conversion rates right from the launch, driving immediate success.",
      },
      {
        img: "https://storage.googleapis.com/a1aa/image/T_kWvK97-hQhiFsMJMEb_8cUyB7ANVyRZ8LC0_H3BS4.jpg",
        title: "Skyrocketing ",
        highlight: "Audience Engagement",
        data: "The unique design and branding resonated with the target crypto-sports community.",
      },
      {
        img: "https://storage.googleapis.com/a1aa/image/T_kWvK97-hQhiFsMJMEb_8cUyB7ANVyRZ8LC0_H3BS4.jpg",
        title: "High ",
        highlight: "Client Satisfaction",
        data: "Personalized theme, smooth functionality, and strategic execution exceeded expectations.",
      },
      {
        img: "https://storage.googleapis.com/a1aa/image/T_kWvK97-hQhiFsMJMEb_8cUyB7ANVyRZ8LC0_H3BS4.jpg",
        title: "Scalable ",
        highlight: "Growth Platform",
        data: "Built with future expansion in mind, ready for ongoing coin sales and community engagement.",
      },
    ],

    impacts: [
      {
        name: "Strong Digital Identity",
        detail:
          "Sportsxcoin now stands out in the crowded crypto space with a unique and memorable brand.",
      },
      {
        name: "Optimized Pre-Sale Strategy",
        detail:
          "Strategic design and marketing ensured a highly successful first launch.",
      },
      {
        name: "Foundation for Future Growth",
        detail:
          "The website is built to scale, supporting continued success in crypto and sports markets.",
      },
    ],

    detail:
      "From an undefined concept to a high-converting, visually striking crypto platform, Sportsxcoin’s website now stands as a testament to innovative design and effective digital strategy. The pre-sale success is just the beginning of their growth in the cryptocurrency space.",
    pageType: "template",
  },

];

export default templateCaseStudiesData;
