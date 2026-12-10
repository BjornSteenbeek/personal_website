type RequestHeaders = {
	get(name: string): string | null;
};

const unknownIpAddress = "unknown";

function lastForwardedAddress(forwardedFor: string | null) {
	const addresses = (forwardedFor ?? "")
		.split(",")
		.map((address) => address.trim())
		.filter((address) => address !== "");
	return addresses.at(-1);
}

export function clientIpAddress(requestHeaders: RequestHeaders) {
	return (
		lastForwardedAddress(requestHeaders.get("x-forwarded-for")) ??
		requestHeaders.get("x-real-ip")?.trim() ??
		unknownIpAddress
	);
}
