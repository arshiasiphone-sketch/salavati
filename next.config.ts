import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Payload's Postgres adapter loads drizzle-kit/api through createRequire,
  // which Next's output tracer cannot discover from the dynamic call.
  outputFileTracingIncludes: {
    "/*": ["./node_modules/drizzle-kit/**/*"],
  },
};
export default withPayload(nextConfig);
