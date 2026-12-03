import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { buildFrameAncestorsCsp } from "./src/lib/embed/config";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["three"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: buildFrameAncestorsCsp(),
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
