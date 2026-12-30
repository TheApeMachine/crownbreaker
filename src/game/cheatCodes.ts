export interface CheatBufferState {
	keyHistory: string[];
	codeHistory: string[];
	unlocked: boolean;
	lastMatchedCode: string | null;
}

export const KONAMI_CODE_SEQUENCE = [
	"ArrowUp",
	"ArrowUp",
	"ArrowDown",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight",
	"ArrowLeft",
	"ArrowRight",
	"KeyB",
	"KeyA",
] as const;

export const SECRET_PASSPHRASE = "apemachine";

const MAX_HISTORY_LENGTH = 16;

export function createCheatBuffer(): CheatBufferState {
	return {
		keyHistory: [],
		codeHistory: [],
		unlocked: false,
		lastMatchedCode: null,
	};
}

export function isEditableTarget(target: EventTarget | null): boolean {
	if (!target || typeof target !== "object") return false;
	const el = target as { tagName?: string; isContentEditable?: boolean };
	if (el.isContentEditable) return true;
	const tag = (el.tagName || "").toUpperCase();
	return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
}

export function pushCheatKey(
	state: CheatBufferState,
	event: { key: string; code: string },
): { nextState: CheatBufferState; triggered: boolean; matchedName: string | null } {
	const normalizedKey = (event.key || "").toLowerCase();
	const normalizedCode = event.code || "";

	const nextCodeHistory = [...state.codeHistory, normalizedCode].slice(
		-MAX_HISTORY_LENGTH,
	);
	const nextKeyHistory =
		normalizedKey.length === 1 && /[a-z0-9]/.test(normalizedKey)
			? [...state.keyHistory, normalizedKey].slice(-MAX_HISTORY_LENGTH)
			: state.keyHistory;

	const konamiMatched =
		nextCodeHistory.length >= KONAMI_CODE_SEQUENCE.length &&
		KONAMI_CODE_SEQUENCE.every(
			(expected, idx) =>
				nextCodeHistory[
					nextCodeHistory.length - KONAMI_CODE_SEQUENCE.length + idx
				] === expected,
		);

	const passphraseMatched = nextKeyHistory
		.join("")
		.endsWith(SECRET_PASSPHRASE);

	if (konamiMatched || passphraseMatched) {
		const matchedName = konamiMatched ? "KONAMI" : "APEMACHINE";
		return {
			nextState: {
				keyHistory: [],
				codeHistory: [],
				unlocked: !state.unlocked,
				lastMatchedCode: matchedName,
			},
			triggered: true,
			matchedName,
		};
	}

	return {
		nextState: {
			...state,
			keyHistory: nextKeyHistory,
			codeHistory: nextCodeHistory,
		},
		triggered: false,
		matchedName: null,
	};
}
