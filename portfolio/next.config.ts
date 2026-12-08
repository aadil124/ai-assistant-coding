import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    '/api/resume': ['./resume/**/*'],
  },
};

export default nextConfig;
