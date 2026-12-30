import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
	TUTORIAL_LESSONS,
	advanceTutorialStep,
	createTutorialState,
	evaluateTutorialEvent,
	getCurrentLesson,
	getCurrentStep,
	previousTutorialStep,
	startTutorial,
} from "./tutorialEngine";

describe("tutorialEngine", () => {
	it("defines 6 bite-sized lessons covering all major game mechanics", () => {
		assert.equal(TUTORIAL_LESSONS.length, 6);
		for (const lesson of TUTORIAL_LESSONS) {
			assert.ok(lesson.steps.length >= 2 && lesson.steps.length <= 4);
		}
	});

	it("marks step complete only when the matching gameplay event fires", () => {
		let state = startTutorial(createTutorialState(), 0);
		assert.equal(getCurrentStep(state).targetEvent, "PIECE_SELECTED");
		assert.equal(state.stepCompleted, false);

		// Unrelated event does not complete step
		state = evaluateTutorialEvent(state, "SLICE_SHIFTED");
		assert.equal(state.stepCompleted, false);

		// Matching event completes step
		state = evaluateTutorialEvent(state, "PIECE_SELECTED");
		assert.equal(state.stepCompleted, true);
	});

	it("advances steps, marks lessons complete, and finishes cleanly on final step", () => {
		let state = startTutorial(createTutorialState(), 0);
		// Lesson 1 has 2 steps
		state = advanceTutorialStep(state);
		assert.equal(state.lessonIndex, 0);
		assert.equal(state.stepIndex, 1);

		// Advancing past last step of lesson 1 marks lesson 1 complete & enters lesson 2
		state = advanceTutorialStep(state);
		assert.equal(state.lessonIndex, 1);
		assert.equal(state.stepIndex, 0);
		assert.ok(state.completedLessonIds.includes("basics_movement"));

		// Jump to last lesson and finish it
		state = startTutorial(state, TUTORIAL_LESSONS.length - 1);
		const lastLesson = getCurrentLesson(state);
		for (let i = 0; i < lastLesson.steps.length; i++) {
			state = advanceTutorialStep(state);
		}
		assert.equal(state.active, false);
		assert.ok(state.completedLessonIds.includes(lastLesson.id));
	});

	it("steps backward safely across lesson boundaries", () => {
		let state = startTutorial(createTutorialState(), 1);
		state = previousTutorialStep(state);
		assert.equal(state.lessonIndex, 0);
		assert.equal(state.stepIndex, TUTORIAL_LESSONS[0].steps.length - 1);

		// At lesson 0 step 0 stays at 0
		state = startTutorial(createTutorialState(), 0);
		state = previousTutorialStep(state);
		assert.equal(state.lessonIndex, 0);
		assert.equal(state.stepIndex, 0);
	});
});
