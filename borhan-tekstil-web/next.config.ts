import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Placeholder görseller — gerçek ürün fotoğrafları gelince değiştirilecek.
    remotePatterns: [
      { protocol: "https", hostname: "loremflickr.com" },
      { protocol: "https", hostname: "live.staticflickr.com" },
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
