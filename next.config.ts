import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // The homepage review used to live at the root; keep the links shared with the client working.
  async redirects() {
    return [
      { source: "/modern", destination: "/review/modern", permanent: false },
      { source: "/elegant", destination: "/review/elegant", permanent: false },
    ];
  },
};

export default nextConfig;
