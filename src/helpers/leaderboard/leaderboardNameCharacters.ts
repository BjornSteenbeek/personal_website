export const maxLeaderboardNameLength = 12;

export const allowedNamePattern = /^[A-Za-z0-9 _.-]*$/;

const disallowedNameCharacters = /[^A-Za-z0-9 _.-]/g;

export function keepAllowedNameCharacters(typedName: string) {
	return typedName
		.replace(disallowedNameCharacters, "")
		.slice(0, maxLeaderboardNameLength);
}
