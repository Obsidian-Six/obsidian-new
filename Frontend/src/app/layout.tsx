import FloatingWhatsapp from "./_components/floating-whatsapp";
import ContactClickTracker from "./_components/contact-click-tracker";
import Footer from "./_components/footer";

import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import type { ReactNode } from "react";
// import TabBlurProtection from "./_components/tab-blur-protection";
import HeaderToggle from "./_components/HeaderToggle";
import SmoothScroll from "./_components/SmoothScroll";
import ScrollToTop from "./_components/ScrollTop";
import SplashCursor from "./_components/SplashCursor";
import localFont from "next/font/local";
import type { Metadata } from "next";
import { SITE_URL, organizationSchema, jsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Digital Marketing & Web Agency in India | Obsidian Six",
    template: "%s | Obsidian Six",
  },
  description:
    "Obsidian Six is a digital marketing and web development agency in India, with offices in Mumbai and Bhopal. SEO, Meta and Google ads, branding and websites.",
  applicationName: "Obsidian Six",
  //FAVICON
  icons: {
    icon: [
      {
        url: "/favicon/favicon.ico",
        type: "image/x-icon",
      },
      {
        url: "/favicon/favicon-32x32.png",
        type: "image/png",
        sizes: "32x32",
      },
      {
        url: "/favicon/favicon-16x16.png",
        type: "image/png",
        sizes: "16x16",
      },
    ],
    apple: "/favicon/apple-touch-icon.png",
  },

  manifest: "/favicon/site.webmanifest",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  // Canonical is set per page (see src/lib/seo.ts). A canonical here would be
  // inherited by every page and tell Google they are all the homepage.
  openGraph: {
    type: "website",
    siteName: "Obsidian Six",
    locale: "en_IN",
    url: SITE_URL + "/",
    images: [{ url: "/images/logo/logo2.png" }],
  },
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const sfProRounded = localFont({
  src: "../../public/fonts/SFNSRounded.ttf",
  variable: "--font-sf-rounded",
  display: "swap",
  preload: true,
});

export default function RootLayout({ children }: { children: ReactNode }) {
  const orgSchema = organizationSchema();

  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} ${sfProRounded.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Injecting Organization Schema sitewide */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(orgSchema) }}
        />
        {/* Microsoft Clarity Script */}
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "vhbmu4dqla");
            `,
          }}
        />
        {/* Meta Pixel Code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1366919888153937');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1366919888153937&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel Code */}
      </head>
      <body className="antialiased" cz-shortcut-listen="true">
        <div className="hidden md:block">
          <SplashCursor DYE_RESOLUTION={720} PRESSURE_ITERATIONS={10} />
        </div>
        <ScrollToTop />
        <SmoothScroll />
        <HeaderToggle />
        <main>{children}</main>
        <footer>
          <Footer />
        </footer>
        <FloatingWhatsapp />
        <ContactClickTracker />
        {/* <TabBlurProtection /> */}
      </body>
    </html>
  );
}
