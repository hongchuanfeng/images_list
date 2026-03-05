import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
      {
        protocol: 'https',
        hostname: '*.tencentcloudapis.com',
      },
      {
        protocol: 'https',
        hostname: '*.cloud.tencent.com',
      },
      {
        protocol: 'https',
        hostname: '*.cos.*.myqcloud.com',
      },
    ],
  },
};

export default nextConfig;
