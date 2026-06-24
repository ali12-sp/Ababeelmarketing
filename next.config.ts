import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "starmarketing-public-bucket.s3.ap-south-1.amazonaws.com" },
      { protocol: "https", hostname: "content-cdn.zameen.com" },
    ],
  },
};

export default nextConfig;
