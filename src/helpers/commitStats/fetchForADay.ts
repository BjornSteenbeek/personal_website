const oneDayInSeconds = 86400;

export async function fetchForADay(
	url: string,
	init: RequestInit = {},
): Promise<Response> {
	const response = await fetch(url, {
		...init,
		cache: "force-cache",
		next: { revalidate: oneDayInSeconds },
	});

	if (!response.ok) {
		throw new Error(`${new URL(url).host} answered ${response.status}.`);
	}

	return response;
}
