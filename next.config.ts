import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 1. ENABLE PPR & CACHING MODEL HERE
  cacheComponents: true, 

  images: {
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*",
      },
    ],
  },
  devIndicators: {
    position: 'bottom-right', 
  },
  experimental: {}, 
};

export default nextConfig;




// import type { NextConfig } from "next";
// //import { hostname } from "os";

// const nextConfig: NextConfig = {
//   /* config options here */
//   images: {
//     remotePatterns: [
//       {
//       protocol: "https",
//       hostname: '**'
//       }
//     ]
//   },
//   experimental: {
//     ppr: 'incremental', // Keep your partial pre-rendering enabled
//   },
//   devIndicators: {
//     // 15+ consolidated layout uses 'position' directly
//     position: 'bottom-right', 
//   },
// };

// export default nextConfig;
