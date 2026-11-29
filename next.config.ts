import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_SITE_URL: "https://natsarchitects.com",
  },
};

export default nextConfig;
