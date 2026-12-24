---json
{
  "title": "Schema Markup for AI Search: What Indian Business Websites Should Add",
  "slug": "schema-markup-for-ai-search",
  "publishAt": "2026-12-24T09:30:00+05:30",
  "excerpt": "Google says no special schema is needed for AI search, and one large 2026 test found no real lift in citations. Here is the short list of markup still worth adding, and what to skip.",
  "category": "SEO",
  "tags": ["schema markup for ai search", "structured data", "json-ld", "aeo", "technical seo"],
  "author": "Obsidian Six",
  "coverImage": "https://images.unsplash.com/photo-1607706189992-eae578626c86?auto=format&fit=crop&w=1200&h=630&q=80",
  "coverImageAlt": "Computer screen displaying HTML code for a website, where schema markup for search engines is added",
  "seo": {
    "metaTitle": "Schema Markup for AI Search: What to Add | Obsidian Six",
    "metaDescription": "Schema markup for AI search is oversold. See what Google says as of December 2026, which types Indian businesses should add, and how to test them.",
    "focusKeyword": "schema markup for ai search"
  },
  "faq": [
    {
      "question": "Is schema markup required for Google AI Overviews?",
      "answer": "No. Google's AI optimization guide says structured data isn't required for generative AI search and there is no special schema.org markup to add. Google still recommends it because it helps pages qualify for rich results."
    },
    {
      "question": "Should I remove FAQ schema from my website?",
      "answer": "There is no urgent need. Google stopped showing FAQ rich results in May 2026, so the markup no longer earns extra space in Google Search. Keep it if the questions are visible on the page, but do not pay anyone to add it for rankings."
    },
    {
      "question": "Does ChatGPT read schema markup?",
      "answer": "Do not rely on it. In an October 2025 test by searchVIU, ChatGPT and four other assistants did not name any price that existed only in JSON-LD. Put every important fact in the visible text of the page as well."
    },
    {
      "question": "Which schema type should a local business add first?",
      "answer": "Start with LocalBusiness, using the most specific subtype that fits, such as Restaurant or DaySpa. Google requires the name and address, and recommends phone, opening hours, location coordinates and URL."
    }
  ]
}
---
Somebody has probably sent you this proposal already: "AI-ready schema package, all pages, so that ChatGPT and Google start recommending you." It comes with a one-time fee, a screenshot of some code, and no clear answer on what will change in your enquiries.

Schema markup for AI search is one of the most oversold items in SEO right now. It is also not useless. A few types of markup are worth an afternoon of your developer's time, and some businesses, mainly online stores, need more than that.

So here is what Google says as of December 2026, what the tests found, and a short list of what to add to your website.

## Schema markup for AI search: the quick answer

You do not need special schema for AI search. Add the types that describe your real business: Organization on the home page, LocalBusiness for each branch, Product for items you sell online, plus Breadcrumb and Article. Match every value to the visible page. Schema helps search engines read facts correctly. It does not buy AI mentions.

## What schema markup is, in plain words

Schema markup, also called structured data, is a small block of code that labels the facts on a page. A visitor sees "Open 10 to 8, Arera Colony". The code tells a search engine: this is a business, this is its address, these are its opening hours. Most sites use a format called JSON-LD, which sits in the page's HTML and is invisible to visitors.

Its proven job is rich results: the extra details Google can show under a listing, such as price, stock or star ratings.

## What Google says about schema and AI answers

Google's position is clear. Its [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), last updated on 2 December 2026, says structured data "isn't required for generative AI search, and there's no special schema.org markup you need to add." The same guide suggests you keep using it as part of your overall SEO, because it helps with eligibility for rich results.

Two days later, slides at Google's Search Central Live event in Zurich added useful detail. As [Search Engine Journal reported](https://www.searchenginejournal.com/google-shows-how-structured-data-reaches-ai-mode-answers/600308/), one slide called it a myth that AI Mode reads a page's raw code while it writes an answer. Instead, the markup is cleaned and filtered during indexing, and AI features draw on that index. The slides also argued that structured data is more dependable than guessing from text for exact values such as prices, currencies and offer end dates.

Treat the second part with some care. It comes from photos of slides, not from Google's documentation.

Put together, the two statements agree: **schema is not a ticket into AI answers, but it can help Google hold the right facts about you.**

## What the tests found

In May 2026, Ahrefs published a study of [1,885 pages that added JSON-LD](https://ahrefs.com/blog/schema-ai-citations/), compared with similar pages that did not. It looked at AI citations 30 days before and after.

| Platform | Change in citations after adding schema | How to read it |
|---|---|---|
| Google AI Mode | +2.4% | Too small to separate from chance |
| ChatGPT | +2.2% | Too small to separate from chance |
| Google AI Overviews | −4.6% | A small drop that Ahrefs could not explain |

This is also where many sales pitches go wrong. The same study found that pages cited by AI were almost three times more likely to have JSON-LD. It sounds like proof. But well-run websites tend to have schema and good content, and when Ahrefs isolated the schema, the advantage disappeared.

The study has limits. Every page in it was already being cited often, so it cannot tell us what happens to a site that AI tools do not see at all.

A smaller test by searchVIU, a vendor of SEO tools, [hid prices in different parts of one page](https://www.searchviu.com/en/schema-markup-and-ai-in-2025-what-chatgpt-claude-perplexity-gemini-really-see/) and asked five AI assistants for them. None of the five named a price that existed only in JSON-LD. It was one page on one day in October 2025, so do not over-read it. The practical lesson is still sound: if a fact matters, write it on the page where people can see it.

## Which schema types should you add?

Google's [list of supported markup](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) has 25 features. Most small businesses need three or four.

| Your business | Add this | Skip this |
|---|---|---|
| Any business | Organization on the home or about page, Breadcrumb | Organization code repeated on every page |
| Clinic, cafe, salon, showroom, coaching centre | LocalBusiness on each branch page | Star ratings for your own business |
| Online store | Product with price, currency and availability | Product markup on category pages |
| Blog or news section | Article with author and dates | FAQ markup sold as a ranking trick |
| Homestay or holiday villa | LocalBusiness first; ask your developer about Vacation rental | Markup for rooms or offers not shown on the page |

### Organization

Google's [Organization guide](https://developers.google.com/search/docs/appearance/structured-data/organization) says it helps Google tell your organisation apart from others. That matters if you are called "Shree Ganesh Enterprises". Nothing is strictly required, but fill in name, alternate name, URL, logo, and address or phone. Use `sameAs` to link your real profiles, such as LinkedIn and Instagram. It belongs on one page, not all of them.

### LocalBusiness

[Google requires only the name and address](https://developers.google.com/search/docs/appearance/structured-data/local-business) here, and recommends phone, opening hours, coordinates and URL. Pick the most specific type available, such as Restaurant or DaySpa, instead of the general one. If you have several branches, each needs its own page and its own markup. Our guide to [local SEO for multiple locations](/blogs/local-seo-multiple-locations/) covers how to build those pages.

### Product

This is where schema earns its keep. For the fuller [merchant listing](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) result, customers must be able to buy on that page, and you need a name, an image, a price above zero and a currency code (INR, not ₹). Google also advises placing this code in the initial HTML, because markup added later by JavaScript can make its shopping crawls less frequent and less reliable. Ask your developer about this one directly.

### FAQ: the rule changed this year

If your site has FAQ markup, someone probably added it for the expandable questions that used to appear under Google listings. Those are gone. Google's [documentation log](https://developers.google.com/search/updates) says FAQ rich results stopped appearing from 7 May 2026, and the help page itself was removed in June.

You do not have to rush to delete the code. Our own blog still carries it, because the questions are visible on the page and the labels are accurate. We just would not charge a client to add it, and we would question anyone who does.

Keep writing the questions and answers themselves. Customers read them, and clear answers in visible text are useful wherever they are read.

### A template you can hand to your developer

This is an example for a made-up clinic in Bhopal. Replace every value with your own, and delete any line you cannot fill in truthfully.

```json
{
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": "Example Dental Clinic",
  "url": "https://www.example.com/arera-colony/",
  "telephone": "+91-00000-00000",
  "image": "https://www.example.com/images/clinic.jpg",
  "priceRange": "₹₹",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Shop 1, Example Complex, Arera Colony",
    "addressLocality": "Bhopal",
    "addressRegion": "Madhya Pradesh",
    "postalCode": "462016",
    "addressCountry": "IN"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    "opens": "10:00",
    "closes": "20:00"
  }
}
```

It goes inside a `<script type="application/ld+json">` tag on that branch's page. On WordPress, your SEO plugin may already produce something similar, so check before adding a second copy.

## How to test it in ten minutes

1. Paste your page address into Google's [Rich Results Test](https://search.google.com/test/rich-results). It shows which rich results the page can qualify for.
2. Run the same address through the [Schema Markup Validator](https://validator.schema.org/). It checks all schema.org markup, including types Google does not use for rich results.
3. Open the page next to the results and compare them line by line. Phone, hours, price and address should be identical.
4. Look for duplicates. Two plugins often create two business entries with different phone numbers.

Passing the test is not a promise. Google's [structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) say correct markup is still not guaranteed to show in results.

## Mistakes that can hurt you

**Marking up things visitors cannot see.** Google's guidelines forbid it. If the offer is not on the page, it does not belong in the code.

**Giving yourself five stars.** Pages are [not eligible for star ratings](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) when a business marks up reviews about itself on its own site, even through a review widget. Fake reviews, and paid ones that are not disclosed, are also banned.

**Forgetting to update it.** You change Sunday hours on the page and the code still says closed. Now you have published two versions of the truth.

**Buying schema before fixing the page.** If your service page does not say what you do, where, and for what price, code will not save it. Work on the text first. Our post on [appearing in AI Overviews](/blogs/how-to-appear-in-ai-overviews/) explains how.

If Google finds a serious violation, it can take a manual action. The page then loses its rich results, although Google says its ordinary ranking is not affected.

## What to do this week

1. Run your home page, one service page and one product or branch page through both testing tools.
2. Fix wrong or duplicate business details before adding anything new.
3. Add Organization to the home page and LocalBusiness to each branch page.
4. If you sell online, ask your developer whether Product markup is in the initial HTML.
5. Remove star ratings your business has given itself.
6. Put a reminder in your calendar to recheck the code whenever hours, prices or phone numbers change.

For most small business websites this is a one-time job of modest size, not a monthly retainer. If you want it checked, our [SEO team](/services/search-engine-optimisation/) can review your markup along with the pages behind it, and our [web development team](/services/web-development/) can build it into the site's templates so that it stays in step with your content. [Send us your website address](/contactus/) and we will tell you what is missing, and what you can safely ignore.
