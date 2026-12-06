import type { NextConfig } from "next";

const LOCAL_DEVELOPMENT_HOSTNAME = "bjornsteenbeek.local";

const nextConfig: NextConfig = {
	allowedDevOrigins: [LOCAL_DEVELOPMENT_HOSTNAME],
	experimental: {
		optimizePackageImports: ["@chakra-ui/react"],
	},
};

export default nextConfig;
