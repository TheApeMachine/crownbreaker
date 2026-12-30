import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
	KONAMI_CODE_SEQUENCE,
	SECRET_PASSPHRASE,
	createCheatBuffer,
	isEditableTarget,
	pushCheatKey,
} from "./cheatCodes";

describe("cheatCodes", () => {
	it("unlocks when the full Konami sequence is entered", () => {
		let state = createCheatBuffer();
		let triggered = false;
		let matchedName: string | null = null;

		for (const code of KONAMI_CODE_SEQUENCE) {
			const res = pushCheatKey(state, { key: code, code });
			state = res.nextState;
			triggered = res.triggered;
			matchedName = res.matchedName;
		}

		assert.equal(triggered, true);
		assert.equal(matchedName, "KONAMI");
		assert.equal(state.unlocked, true);
	});

	it("unlocks when typing the secret studio passphrase even after noisy keys", () => {
		let state = createCheatBuffer();
		for (const ch of ["x", "q", "z", ...SECRET_PASSPHRASE.split("")]) {
			const res = pushCheatKey(state, {
				key: ch,
				code: `Key${ch.toUpperCase()}`,
			});
			state = res.nextState;
		}

		assert.equal(state.unlocked, true);
		assert.equal(state.lastMatchedCode, "APEMACHINE");
	});

	it("toggles unlocked state back off when entered a second time", () => {
		let state = createCheatBuffer();
		for (const ch of SECRET_PASSPHRASE.split("")) {
			state = pushCheatKey(state, {
				key: ch,
				code: `Key${ch.toUpperCase()}`,
			}).nextState;
		}
		assert.equal(state.unlocked, true);

		for (const ch of SECRET_PASSPHRASE.split("")) {
			state = pushCheatKey(state, {
				key: ch,
				code: `Key${ch.toUpperCase()}`,
			}).nextState;
		}
		assert.equal(state.unlocked, false);
	});

	it("does not trigger on partial or wrong sequences", () => {
		let state = createCheatBuffer();
		for (const code of KONAMI_CODE_SEQUENCE.slice(0, -1)) {
			const res = pushCheatKey(state, { key: code, code });
			assert.equal(res.triggered, false);
			state = res.nextState;
		}
		assert.equal(state.unlocked, false);
	});

	it("identifies editable targets so typing inside inputs does not trigger cheats", () => {
		assert.equal(isEditableTarget({ tagName: "INPUT" } as unknown as EventTarget), true);
		assert.equal(isEditableTarget({ tagName: "textarea" } as unknown as EventTarget), true);
		assert.equal(
			isEditableTarget({ tagName: "DIV", isContentEditable: true } as unknown as EventTarget),
			true,
		);
		assert.equal(isEditableTarget({ tagName: "BODY" } as unknown as EventTarget), false);
		assert.equal(isEditableTarget(null), false);
	});
});
