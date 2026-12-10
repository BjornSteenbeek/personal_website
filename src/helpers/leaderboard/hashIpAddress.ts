import { createHmac } from "node:crypto";

type HashEnvironment = Record<string, string | undefined>;

export function readIpHashSecret(
	environment: HashEnvironment = process.env,
): string {
	const secret = environment.LEADERBOARD_IP_HASH_SECRET;

	if (!secret) {
		throw new Error(
			"LEADERBOARD_IP_HASH_SECRET is not set, so IP addresses cannot be hashed.",
		);
	}

	return secret;
}

export function hashIpAddress(ipAddress: string, secret: string) {
	return createHmac("sha256", secret).update(ipAddress).digest("hex");
}
