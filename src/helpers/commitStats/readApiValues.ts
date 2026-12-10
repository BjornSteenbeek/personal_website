export function readDate(value: unknown, description: string) {
	const date = new Date(String(value));
	if (Number.isNaN(date.getTime())) {
		throw new Error(`Expected ${description} to be a date.`);
	}
	return date;
}

export function readCount(value: unknown, description: string) {
	if (!Number.isInteger(value) || Number(value) < 0) {
		throw new Error(`Expected ${description} to be a count.`);
	}
	return Number(value);
}
