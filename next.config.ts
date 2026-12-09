import type { NextConfig } from "next";
import { buildContentSecurityPolicy } from "./src/helpers/contentSecurityPolicy";

const LOCAL_DEVELOPMENT_HOSTNAME = "bjornsteenbeek.local";

const isDevelopment = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
	output: "standalone",
	allowedDevOrigins: [LOCAL_DEVELOPMENT_HOSTNAME],
	async headers() {
		return [
			{
				source: "/:path*",
				headers: [
					{
						key: "Content-Security-Policy",
						value: buildContentSecurityPolicy(isDevelopment),
					},
				],
			},
		];
	},
	experimental: {
		optimizePackageImports: ["@chakra-ui/react"],
	},
};

export default nextConfig;
