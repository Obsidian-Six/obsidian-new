import Link from "next/link";
import { pageMeta, breadcrumbSchema, faqSchema, jsonLd } from "@/lib/seo";
import WebsiteCostCalculator from "./WebsiteCostCalculator";

const PATH = "/website-cost-calculator";

export const metadata = pageMeta({
  path: PATH,
  title: "Website Cost Calculator India",
  description:
    "Free website cost calculator for India. Pick your website type, pages and features to see an indicative price range and yearly running cost in a minute.",
});

const faq = [
  {
    question: "How accurate is this website cost estimate?",
    answer:
      "It is an indicative range based on the kind of projects we quote for. Your final price depends on design depth, content and integrations, and we confirm it as a fixed quote after a short scoping call.",
  },
  {
    question: "Does the estimate include GST?",
    answer: "No. GST at 18% applies to website development services in India and is added to the quote.",
  },
  {
    question: "What yearly costs should I plan for after launch?",
    answer:
      "Hosting, domain renewal, business email and a maintenance plan for updates and backups. E-commerce stores also pay payment gateway and platform fees.",
  },
];

export default function Page() {
  return (
    <main className="bg-white min-h-screen font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Website Cost Calculator", path: PATH }])),
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema(faq)) }} />

      <section className="pt-32 md:pt-44 pb-10 bg-[#E6F0F9]">
        <div className="max-w-5xl mx-auto px-4 md:px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#052D69]">Free tool</p>
          <h1 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tighter text-slate-900">Website Cost Calculator</h1>
          <p className="mt-5 text-lg leading-8 text-slate-700 max-w-3xl mx-auto">
            Choose the kind of website you need and the features you want. You get an indicative price range for India and the
            yearly running cost, in about a minute. No sign-up needed to see the number.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <WebsiteCostCalculator />
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-3xl mx-auto px-4 md:px-6 space-y-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">How we arrive at the range</h2>
            <p className="mt-4 text-base leading-8 text-slate-700">
              The base price comes from the type of website. Pages, custom design and each feature add design and development
              time on top. The ranges match what we explain in our guide to{" "}
              <Link href="/blogs/website-development-cost-india/" className="text-[#052D69] underline">
                website development cost in India
              </Link>
              . If you are still choosing a platform, read{" "}
              <Link href="/blogs/custom-website-vs-wordpress/" className="text-[#052D69] underline">
                custom website vs WordPress
              </Link>{" "}
              first. For a fixed quote, talk to our{" "}
              <Link href="/web-development-company-india/" className="text-[#052D69] underline">
                web development team
              </Link>
              .
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Frequently asked questions</h2>
            <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
              {faq.map((f) => (
                <details key={f.question} className="group py-5">
                  <summary className="cursor-pointer list-none text-lg font-semibold text-slate-900">{f.question}</summary>
                  <p className="mt-3 text-base leading-8 text-slate-700">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
