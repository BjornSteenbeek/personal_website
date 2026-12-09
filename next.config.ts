import type { NextConfig } from "next";

const LOCAL_DEVELOPMENT_HOSTNAME = "bjornsteenbeek.local";

const isDevelopment = process.env.NODE_ENV === "development";

const contentSecurityPolicy = `
	default-src 'self';
	script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""};
	style-src 'self' 'unsafe-inline';
	img-src 'self' blob: data:;
	font-src 'self';
	object-src 'none';
	base-uri 'self';
	form-action 'self';
	frame-ancestors 'none';
	${isDevelopment ? "" : "upgrade-insecure-requests;"}
`;

const nextConfig: NextConfig = {
	output: "standalone",
	allowedDevOrigins: [LOCAL_DEVELOPMENT_HOSTNAME],
	async headers() {
		return [
			{
				source: "/(.*)",
				headers: [
					{
						key: "Content-Security-Policy",
						value: contentSecurityPolicy.replace(/\s{2,}/g, " ").trim(),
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
