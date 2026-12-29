/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  trailingSlash: true,
  // Old case-study URLs (e.g. /case-study/4dgc) are still in Google's index.
  // Send them to the current /case-studies/ pages so their ranking carries over.
  async redirects() {
    return [
      // One address only: www.obsidiansix.com was showing in Google next to obsidiansix.com.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.obsidiansix.com" }],
        destination: "https://obsidiansix.com/:path*",
        permanent: true,
      },
      { source: "/case-study/4dgc/", destination: "/case-studies/", permanent: true },
      { source: "/case-study/", destination: "/case-studies/", permanent: true },
      { source: "/case-study/:slug/", destination: "/case-studies/:slug/", permanent: true },
    ];
  },
  images: {
    unoptimized: true,

    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.wordpress.com',
      },
      { protocol: "https", hostname: "www.claimsnidan.com", pathname: "/**" },
      { protocol: "https", hostname: "sdg.esa.int", pathname: "/**" },
      { protocol: "https", hostname: "boxxinsurance.com", pathname: "/**" },
      {
        protocol: "https",
        hostname: "associationoflearning.com",
        pathname: "/**",
      },
      { protocol: "https", hostname: "5.imimg.com", pathname: "/**" },
      { protocol: "https", hostname: "www.igrowmybiz.com", pathname: "/**" },
      { protocol: "https", hostname: "animationvisarts.com", pathname: "/**" },
      { protocol: "https", hostname: "logos-world.net", pathname: "/**" },
      { protocol: "https", hostname: "pachmarhiayurveda.com", pathname: "/**" },
      { protocol: "https", hostname: "funnel.io", pathname: "/**" },
      { protocol: "https", hostname: "www.tenontenstays.com", pathname: "/**" },
      { protocol: "https", hostname: "www.rezmytour.com", pathname: "/**" },
      {
        protocol: "https",
        hostname: "www.truevalueventures.in",
        pathname: "/**",
      },
      {
        protocol: 'https',
        hostname: '**.wp.com', // Covers i0.wp.com, i1.wp.com, etc.
      },
      { protocol: "https", hostname: "www.shim.co.in", pathname: "/**" },
      { protocol: "https", hostname: "upload.wikimedia.org", pathname: "/**" },
      { protocol: "http", hostname: "tenontenstays.com", pathname: "/**" },
      { protocol: "https", hostname: "connectfz.com", pathname: "/**" },
      { protocol: "https", hostname: "azbigmedia.com", pathname: "/**" },
      { protocol: "https", hostname: "img.freepik.com", pathname: "/**" },
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
        pathname: "/**",
      },
      { protocol: "https", hostname: "www.thegyef.com", pathname: "/**" },
      { protocol: "https", hostname: "sportxcoins.com", pathname: "/**" },
      { protocol: "https", hostname: "www.4dgcc.com", pathname: "/**" },
      // Added for services/reviews original assets
      { protocol: "https", hostname: "images.pexels.com", pathname: "/**" },
      { protocol: "https", hostname: "media.licdn.com", pathname: "/**" },
      {
        protocol: "https",
        hostname: "content.jdmagicbox.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "encrypted-tbn2.gstatic.com",
        pathname: "/**",
      },
      { protocol: "https", hostname: "www.khonshnaw.com", pathname: "/**" },
      { protocol: "https", hostname: "rehabmasters.in", pathname: "/**" },
      { protocol: "http", hostname: "localhost", port: "5000", pathname: "/**" },
      { protocol: "http", hostname: "127.0.0.1", port: "5000", pathname: "/**" },
      { protocol: "http", hostname: "localhost", pathname: "/**" },
    ],
  },
};

export default nextConfig;
