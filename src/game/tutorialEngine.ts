export type TutorialEventType =
	| "PIECE_SELECTED"
	| "PIECE_MOVED"
	| "DUEL_STARTED"
	| "COMBAT_ATTACK"
	| "COMBAT_DEFEND"
	| "COMBAT_SPECIAL"
	| "SLICE_SHIFTED"
	| "MULTIVERSE_OPENED"
	| "TIMELINE_SWITCHED"
	| "REALM_ENTERED"
	| "SYNOD_USED";

export interface TutorialStep {
	id: string;
	title: string;
	instruction: string;
	hintKey?: string;
	targetEvent?: TutorialEventType;
	actionButtonLabel?: string;
	actionId?:
		| "STAGE_SPARRING_DUEL"
		| "SHIFT_TO_ANA_SLICE"
		| "OPEN_MULTIVERSE"
		| "STAGE_GATEWAY_DESCENT"
		| "SELECT_PAWN_FOR_SYNOD";
}

export interface TutorialLesson {
	id: string;
	number: number;
	title: string;
	durationLabel: string;
	summary: string;
	steps: TutorialStep[];
}

export interface TutorialState {
	active: boolean;
	lessonIndex: number;
	stepIndex: number;
	completedLessonIds: string[];
	stepCompleted: boolean;
	showLessonPicker: boolean;
}

export const TUTORIAL_STORAGE_KEY = "crownbreaker_tutorial_completed_v1";

export const TUTORIAL_LESSONS: TutorialLesson[] = [
	{
		id: "basics_movement",
		number: 1,
		title: "Board Command & First Move",
		durationLabel: "1 min",
		summary:
			"Select your Solaris warriors on the 3D arena board and claim tactical ground.",
		steps: [
			{
				id: "select_piece",
				title: "Select a Solaris Warrior",
				instruction:
					"Click any golden-ivory Solaris piece on the board. Cyan markers show safe moves, crimson markers initiate a 3D capture duel.",
				hintKey: "Left Click",
				targetEvent: "PIECE_SELECTED",
			},
			{
				id: "move_piece",
				title: "Advance Onto a Highlighted Square",
				instruction:
					"Click any highlighted destination tile to move your warrior. Every move builds Special Meter for upcoming duels.",
				hintKey: "Click Tile",
				targetEvent: "PIECE_MOVED",
			},
		],
	},
	{
		id: "realtime_combat",
		number: 2,
		title: "Real-Time 3D Capture Duels",
		durationLabel: "2 min",
		summary:
			"Every capture becomes a live martial clash. Outfight stronger pieces with parries and specials.",
		steps: [
			{
				id: "enter_duel",
				title: "Start a Practice Capture Duel",
				instruction:
					"Capture an enemy piece—or launch a safe practice bout below—to drop straight into the 3D combat arena.",
				actionButtonLabel: "Launch Practice Duel",
				actionId: "STAGE_SPARRING_DUEL",
				targetEvent: "DUEL_STARTED",
			},
			{
				id: "strike_enemy",
				title: "Land a Light or Heavy Strike",
				instruction:
					"Move with A/D (or ←/→), press J for quick Light combos, and K for Armor-Breaking Heavy blows.",
				hintKey: "J / K",
				targetEvent: "COMBAT_ATTACK",
			},
			{
				id: "block_parry",
				title: "Guard & Perfect Parry",
				instruction:
					"Hold S (or ↓) to Guard. Tap S right before an enemy strike lands to trigger a slow-motion Perfect Parry! Press V anytime to switch 1st-Person POV.",
				hintKey: "S / V",
				targetEvent: "COMBAT_DEFEND",
			},
		],
	},
	{
		id: "fourth_dimension",
		number: 3,
		title: "The 4th Dimension (Ana & Kata)",
		durationLabel: "1 min",
		summary:
			"Shift across parallel spatial slices (W = -1 Kata, 0 Prime, +1 Ana) to bypass defenses and spot hidden threats.",
		steps: [
			{
				id: "shift_slice",
				title: "Shift to the Ana (+W) Slice",
				instruction:
					"Use the 4D Slice Bar at the bottom (or press E / Q) to step into the Ana (+W) or Kata (-W) spatial layer.",
				hintKey: "Q / E",
				actionButtonLabel: "Shift to Ana (+W)",
				actionId: "SHIFT_TO_ANA_SLICE",
				targetEvent: "SLICE_SHIFTED",
			},
			{
				id: "understand_4d",
				title: "Project Cross-Dimensional Moves",
				instruction:
					"While a piece is selected, switch the Target Slice to move or ambush across dimensions. Watch the Threat Indicator for enemies attacking from adjacent slices.",
			},
		],
	},
	{
		id: "multiverse_timelines",
		number: 4,
		title: "Parallel Timelines & Convergence",
		durationLabel: "2 min",
		summary:
			"Strike an enemy in a vulnerable parallel timeline to erase their counterpart in Prime Reality.",
		steps: [
			{
				id: "open_nexus",
				title: "Open the Multiverse Nexus",
				instruction:
					"Press M or click the Multiverse button in the top HUD to inspect parallel timelines branching from your match.",
				hintKey: "M",
				actionButtonLabel: "Open Multiverse Nexus",
				actionId: "OPEN_MULTIVERSE",
				targetEvent: "MULTIVERSE_OPENED",
			},
			{
				id: "switch_timeline",
				title: "Switch Into an Alternate Timeline",
				instruction:
					"Select any parallel timeline (such as Ω-1) to step onto that reality's board. Remembered Squares carry paradox danger across worlds!",
				targetEvent: "TIMELINE_SWITCHED",
			},
		],
	},
	{
		id: "subterranean_realms",
		number: 5,
		title: "Subterranean Impossible Realms",
		durationLabel: "1 min",
		summary:
			"Glowing board gateways descend into 3D subterranean dungeons that exit behind enemy lines.",
		steps: [
			{
				id: "enter_realm",
				title: "Descend Through a Board Gateway",
				instruction:
					"Move a piece onto a glowing Gateway tile—or stage a gateway entry below—to explore the subterranean realm in 3D.",
				actionButtonLabel: "Stage Gateway Entry",
				actionId: "STAGE_GATEWAY_DESCENT",
				targetEvent: "REALM_ENTERED",
			},
			{
				id: "navigate_realm",
				title: "Navigate & Re-Emerge",
				instruction:
					"Walk with WASD inside the realm, avoid or duel Sentinels, and step into an Exit Portal to ambush back onto the chessboard.",
				hintKey: "W A S D",
			},
		],
	},
	{
		id: "synod_and_theorem",
		number: 6,
		title: "Synod Fusion & The Secret Theorem",
		durationLabel: "1 min",
		summary:
			"Fuse a warrior with its living parallel-timeline self for Synod power—and discover what happens when a Pawn merges with itself.",
		steps: [
			{
				id: "select_pawn",
				title: "Inspect a Piece's Synod Counterparts",
				instruction:
					"Select any piece (especially a Pawn) to reveal its living counterparts in other timelines in the bottom-left Tactical Card.",
				actionButtonLabel: "Select a Solaris Pawn",
				actionId: "SELECT_PAWN_FOR_SYNOD",
				targetEvent: "PIECE_SELECTED",
			},
			{
				id: "synod_explain",
				title: "Fuse Counterparts (And Beware Pawn Ascension)",
				instruction:
					"Triggering a Synod Transposition empowers Knights, Rooks, Bishops, and Queens with extra HP and L-leaps. If a Pawn fuses with its alternate self, it births a Sentient Mathematical Theorem—collapsing the board into a 6-year life as a mathematics professor.",
			},
		],
	},
];

export function createTutorialState(
	completedLessonIds: string[] = [],
	active = false,
): TutorialState {
	return {
		active,
		lessonIndex: 0,
		stepIndex: 0,
		completedLessonIds: [...completedLessonIds],
		stepCompleted: false,
		showLessonPicker: false,
	};
}

export function getCurrentLesson(state: TutorialState): TutorialLesson {
	return (
		TUTORIAL_LESSONS[state.lessonIndex] ?? TUTORIAL_LESSONS[0]
	);
}

export function getCurrentStep(state: TutorialState): TutorialStep {
	const lesson = getCurrentLesson(state);
	return lesson.steps[state.stepIndex] ?? lesson.steps[0];
}

export function startTutorial(
	state: TutorialState,
	lessonIndex = 0,
): TutorialState {
	const clamped = Math.max(
		0,
		Math.min(TUTORIAL_LESSONS.length - 1, lessonIndex),
	);
	return {
		...state,
		active: true,
		lessonIndex: clamped,
		stepIndex: 0,
		stepCompleted: false,
		showLessonPicker: false,
	};
}

export function exitTutorial(state: TutorialState): TutorialState {
	return {
		...state,
		active: false,
		showLessonPicker: false,
	};
}

export function evaluateTutorialEvent(
	state: TutorialState,
	event: TutorialEventType,
): TutorialState {
	if (!state.active || state.stepCompleted) return state;
	const step = getCurrentStep(state);
	if (step.targetEvent && step.targetEvent === event) {
		return {
			...state,
			stepCompleted: true,
		};
	}
	return state;
}

export function advanceTutorialStep(state: TutorialState): TutorialState {
	if (!state.active) return state;
	const lesson = getCurrentLesson(state);
	const isLastStepInLesson = state.stepIndex >= lesson.steps.length - 1;

	if (!isLastStepInLesson) {
		return {
			...state,
			stepIndex: state.stepIndex + 1,
			stepCompleted: false,
		};
	}

	const completedLessonIds = state.completedLessonIds.includes(lesson.id)
		? state.completedLessonIds
		: [...state.completedLessonIds, lesson.id];

	const isLastLesson = state.lessonIndex >= TUTORIAL_LESSONS.length - 1;
	if (isLastLesson) {
		return {
			...state,
			active: false,
			completedLessonIds,
			stepCompleted: false,
			showLessonPicker: false,
		};
	}

	return {
		...state,
		lessonIndex: state.lessonIndex + 1,
		stepIndex: 0,
		completedLessonIds,
		stepCompleted: false,
		showLessonPicker: false,
	};
}

export function previousTutorialStep(state: TutorialState): TutorialState {
	if (!state.active) return state;
	if (state.stepIndex > 0) {
		return {
			...state,
			stepIndex: state.stepIndex - 1,
			stepCompleted: false,
		};
	}
	if (state.lessonIndex > 0) {
		const prevLesson = TUTORIAL_LESSONS[state.lessonIndex - 1];
		return {
			...state,
			lessonIndex: state.lessonIndex - 1,
			stepIndex: prevLesson.steps.length - 1,
			stepCompleted: false,
		};
	}
	return state;
}

export function loadCompletedTutorialLessons(): string[] {
	try {
		const raw = window.localStorage.getItem(TUTORIAL_STORAGE_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed)
			? parsed.filter((x): x is string => typeof x === "string")
			: [];
	} catch {
		return [];
	}
}

export function saveCompletedTutorialLessons(ids: string[]): void {
	try {
		window.localStorage.setItem(TUTORIAL_STORAGE_KEY, JSON.stringify(ids));
	} catch {
		// Ignore storage quota or privacy-mode errors
	}
}
