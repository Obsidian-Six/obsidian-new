
// import { MotionDiv } from "@/lib/motion";
// import Link from "next/link";
// import Image from "next/image";
// import type CaseStudy from "@/lib/models/case-study.types";
// import caseStudiesData from "@/lib/store/case-studies";
// import { normalizeMediaUrls, getSlug, cleanSlug } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/case-studies",
  title: "Case Studies – Marketing & Web Projects",
  description:
    "See how Obsidian Six grew brands in healthcare, education, e-commerce, travel and B2B with SEO, ads, branding and custom websites. Real projects, real work.",
});


// export const dynamic = 'force-dynamic';
// export const revalidate = 0;

// export default async function Page() {
//   const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
//   let dynamicCaseStudies: CaseStudy[] = [];

//   try {
//     const res = await fetch(`${apiBase}/api/case-studies`, { cache: "no-store" });
//     const data = await res.json();
//     if (res.ok && data.success && Array.isArray(data.data)) {
//       dynamicCaseStudies = normalizeMediaUrls(data.data, apiBase);
//     }
//   } catch (err) {
//     console.error("Failed to fetch dynamic case studies:", err);
//   }

//   // Combine dynamic case studies with static ones, preventing duplicate slugs
//   const combinedCaseStudies: CaseStudy[] = [...dynamicCaseStudies];
//   const dynamicSlugs = new Set(dynamicCaseStudies.map((cs) => cs.slug));

//   for (const staticCase of caseStudiesData) {
//     if (!dynamicSlugs.has(staticCase.slug)) {
//       // Cast static ID if missing to keep types happy
//       combinedCaseStudies.push(staticCase as CaseStudy);
//     }
//   }

//   return (
//     <div>
//       <p className="p-10 w-full bg-white"></p>
//       <div className="md:text-6xl sm:text-4xl text-3xl text-main font-light poppins  my-10 w-[80%] mx-auto">
//         CASE STUDIES
//       </div>
//       <div className="grid md:grid-cols-3 sm:grid-cols-2 w-[80%] mx-auto gap-14 my-10">
//         {combinedCaseStudies.map((caseStudy: CaseStudy, index: number) => (
//           <MotionDiv
//             key={index}
//             whileTap={{ scale: 0.85 }}
//             className="text-main cursor-pointer"
//           >
//             <Link href={`/case-studies/${getSlug(caseStudy.slug)}`}>
//               <div className="text-xs text-[#052D69] flex items-center gap-2 uppercase">
//                 <p className="h-2.5 w-2.5 bg-[#052D69]" /> {caseStudy.name}
//               </div>
//               <p className="my-1.5 text-xl max-md:text-lg">
//                 {caseStudy.category}
//               </p>
//               <Image
//                 src={caseStudy.image}
//                 alt={caseStudy.name}
//                 width={800}
//                 height={320}
//                 className="my-2.5 w-full rounded-md md:h-80 h-52 object-cover"
//                 unoptimized
//               />
//               <div className="flex flex-wrap items-center gap-2 md:gap-3 text-xs text-main">
//                 {caseStudy.tags.map((tag: string, index: number) => (
//                   <span
//                     key={index}
//                     className="px-3 py-1 border border-main rounded-full whitespace-nowrap inline-block"
//                   >
//                     {tag}
//                   </span>
//                 ))}
//               </div>
//               <p className="text-main mt-8 inter opacity-60 max-md:mt-4 max-md:text-sm line-clamp-3 overflow-hidden text-ellipsis">
//                 {caseStudy.details}
//               </p>
//             </Link>
//           </MotionDiv>
//         ))}
//       </div>
//     </div>
//   );
// }

import { MotionDiv } from "@/lib/motion";
import Link from "next/link";
import Image from "next/image";
import type CaseStudy from "@/lib/models/case-study.types";
import caseStudiesData from "@/lib/store/case-studies";
import { normalizeMediaUrls, getSlug, cleanSlug } from "@/lib/utils";

// Re-fetch case studies at most once a minute instead of on every click.
// New case studies from the admin panel still show up within a minute.
export const revalidate = 60;

// Case study shown first on this page
const FEATURED_SLUG = "aia-india-website";

export default async function Page() {
  const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  let dynamicCaseStudies: CaseStudy[] = [];

  try {
    const res = await fetch(`${apiBase}/api/case-studies`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(4000),
    });
    const data = await res.json();
    if (res.ok && data.success && Array.isArray(data.data)) {
      dynamicCaseStudies = normalizeMediaUrls(data.data, apiBase);
    }
  } catch (err) {
    console.error("Failed to fetch dynamic case studies:", err);
  }

  // Combine dynamic case studies with static ones, preventing duplicate slugs
  const combinedCaseStudies: CaseStudy[] = [...dynamicCaseStudies];
  // Match on clean slug AND on name, so the same project is never listed twice
  const dynamicSlugs = new Set(dynamicCaseStudies.map((cs) => cleanSlug(cs.slug)));
  const dynamicNames = new Set(dynamicCaseStudies.map((cs) => cleanSlug(cs.name || "")));

  for (const staticCase of caseStudiesData) {
    if (!dynamicSlugs.has(cleanSlug(staticCase.slug)) && !dynamicNames.has(cleanSlug(staticCase.name || ""))) {
      // Cast static ID if missing to keep types happy
      combinedCaseStudies.push(staticCase as CaseStudy);
    }
  }

  // Newest work goes first; everything else keeps its order
  const isFeatured = (cs: CaseStudy) => cleanSlug(cs.slug) === FEATURED_SLUG;
  combinedCaseStudies.sort((a, b) => Number(isFeatured(b)) - Number(isFeatured(a)));

  return (
    <div className="px-5 md:px-14">
      <p className="p-10 w-full bg-white"></p>
      {/* <div className="md:text-6xl sm:text-4xl text-3xl text-main font-light poppins my-10 w-[80%] mx-auto"> */}
      <h1 className="md:text-6xl sm:text-4xl text-3xl text-main font-light poppins my-10 w-[100%] mx-auto">
        CASE STUDIES
        <span className="sr-only"> – digital marketing, branding and web development projects</span>
      </h1>
      {/* <div className="grid md:grid-cols-3 sm:grid-cols-2 w-[80%] mx-auto gap-14 my-10"> */}
      <div className="grid md:grid-cols-2 sm:grid-cols-1 lg:grid-cols-3 w-[100%] mx-auto gap-x-10 gap-y-10 md:gap-x-6 md:gap-y-6 lg:gap-x-10 lg:gap-y-10 my-10 content-stretch">
        {combinedCaseStudies.map((caseStudy: CaseStudy, index: number) => (
          <MotionDiv
            key={index}
            // whileTap={{ scale: 0.85 }}
            className="text-main cursor-pointer grid content-stretch"
          >
            <Link
              href={`/case-studies/${getSlug(caseStudy.slug)}`}
              className="flex flex-col"
            >
              <div className="text-xs text-[#052D69] flex items-center gap-2 uppercase">
                <p className="h-2.5 w-2.5 bg-[#052D69]" /> {caseStudy.name}
              </div>
              <div className="my-1.5 text-xl max-md:text-lg">
                <p className="">{caseStudy.category}</p>
              </div>
              <div className="relative my-2.5 h-50 md:h-80 aspect-square overflow-hidden">
                <Image
                  // src={caseStudy.image}
                  // alt={caseStudy.name}
                  // width={800}
                  // height={320}
                  // className="my-2.5 w-full rounded-md md:h-80 h-52 object-cover"
                  // className="w-full h-full rounded-md object-cover"
                  // unoptimized
                  src={caseStudy.image}
                  alt={caseStudy.name}
                  fill /* Parent ki exact height (h-52 / md:h-80) ko force karega */
                  className="object-cover" /* Sabhi images uniformly crop hongi aur bilkul barabar dikhengi */
                  // sizes="(max-width: 768px) 100vw, 33vw"
                  sizes="300px"
                  loading={index < 3 ? "eager" : "lazy"}
                  unoptimized
                />
              </div>
              <div className="flex flex-wrap items-center gap-2 md:gap-3 text-xs text-main">
                {caseStudy.tags.map((tag: string, index: number) => (
                  <span
                    key={index}
                    className="px-3 py-1 border border-main rounded-full whitespace-nowrap inline-block"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-main mt-8 inter opacity-60 max-md:mt-4 max-md:text-sm line-clamp-2 overflow-hidden text-ellipsis">
                {caseStudy.details}
              </p>
            </Link>
          </MotionDiv>
        ))}
      </div>
    </div>
  );
}
