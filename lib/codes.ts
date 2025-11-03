export function generateCode(length = 10): string {
	const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // exclude ambiguous chars
	let out = "";
	for (let i = 0; i < length; i++) {
		out += alphabet[Math.floor(Math.random() * alphabet.length)];
	}
	return out;
}

export function toISODateString(date: Date): string {
	return date.toISOString();
}


