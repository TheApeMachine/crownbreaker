import {
	BookOpen,
	CheckCircle2,
	ChevronLeft,
	ChevronRight,
	Compass,
	Sparkles,
	X,
} from "lucide-react";
import type React from "react";
import { useState } from "react";
import {
	TUTORIAL_LESSONS,
	type TutorialState,
	type TutorialStep,
	getCurrentLesson,
	getCurrentStep,
} from "../game/tutorialEngine";

export type TutorialActionId = NonNullable<TutorialStep["actionId"]>;

export interface TutorialOverlayProps {
	tutorial: TutorialState;
	onSelectLesson: (lessonIndex: number) => void;
	onNextStep: () => void;
	onPrevStep: () => void;
	onTriggerAction: (actionId: TutorialActionId) => void;
	onExitTutorial: () => void;
}

export const TutorialOverlay: React.FC<TutorialOverlayProps> = ({
	tutorial,
	onSelectLesson,
	onNextStep,
	onPrevStep,
	onTriggerAction,
	onExitTutorial,
}) => {
	const [pickerOpen, setPickerOpen] = useState(false);

	if (!tutorial.active) return null;

	const lesson = getCurrentLesson(tutorial);
	const step = getCurrentStep(tutorial);
	const totalLessons = TUTORIAL_LESSONS.length;
	const isFirstOverall =
		tutorial.lessonIndex === 0 && tutorial.stepIndex === 0;
	const isLastOverall =
		tutorial.lessonIndex === totalLessons - 1 &&
		tutorial.stepIndex === lesson.steps.length - 1;

	return (
		<aside
			aria-label="Interactive Tutorial Guide"
			className="pointer-events-auto fixed top-16.5 right-5 z-30 w-[min(396px,92vw)] rounded-2xl bg-[#090D16]/96 border border-amber-400/50 shadow-2xl overflow-hidden"
		>
			{/* Header */}
			<div className="px-4 py-3 bg-[#0E1525] border-b border-slate-800 flex items-center justify-between gap-2">
				<div className="flex items-center gap-2 min-w-0">
					<BookOpen className="w-4 h-4 text-amber-400 shrink-0" />
					<div className="min-w-0">
						<div className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-300">
							Lesson {tutorial.lessonIndex + 1} of {totalLessons} · Step{" "}
							{tutorial.stepIndex + 1}/{lesson.steps.length}
						</div>
						<h2 className="font-display text-sm font-bold text-white leading-snug">
							{lesson.title}
						</h2>
					</div>
				</div>

				<div className="flex items-center gap-1 shrink-0">
					<button
						type="button"
						onClick={() => setPickerOpen((v) => !v)}
						className="px-2 py-1 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[10px] font-mono text-slate-300 hover:text-white cursor-pointer"
						aria-expanded={pickerOpen}
					>
						Lessons
					</button>
					<button
						type="button"
						onClick={onExitTutorial}
						aria-label="Exit Tutorial"
						className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
					>
						<X className="w-4 h-4" />
					</button>
				</div>
			</div>

			{/* Lesson Picker Dropdown */}
			{pickerOpen && (
				<div className="border-b border-slate-800 bg-[#070B13] p-2 max-h-56 overflow-y-auto space-y-1">
					{TUTORIAL_LESSONS.map((item, idx) => {
						const done = tutorial.completedLessonIds.includes(item.id);
						const active = idx === tutorial.lessonIndex;
						return (
							<button
								key={item.id}
								type="button"
								onClick={() => {
									onSelectLesson(idx);
									setPickerOpen(false);
								}}
								className={`w-full px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer flex items-center justify-between gap-2 ${
									active
										? "bg-amber-500/20 border border-amber-400/60 text-amber-100"
										: "hover:bg-slate-800/80 text-slate-300"
								}`}
							>
								<div className="min-w-0">
									<div className="text-xs font-semibold truncate">
										{idx + 1}. {item.title}{" "}
										<span className="font-mono text-[10px] text-slate-400">
											({item.durationLabel})
										</span>
									</div>
									<div className="text-[10px] text-slate-400 truncate">
										{item.summary}
									</div>
								</div>
								{done && (
									<CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
								)}
							</button>
						);
					})}
				</div>
			)}

			{/* Progress Bar */}
			<div className="h-1 bg-slate-900 w-full">
				<div
					className="h-full bg-amber-400 transition-all duration-300"
					style={{
						width: `${Math.round(
							((tutorial.stepIndex + (tutorial.stepCompleted ? 1 : 0.35)) /
								lesson.steps.length) *
								100,
						)}%`,
					}}
				/>
			</div>

			{/* Step Body */}
			<div className="p-4 space-y-3">
				<div className="flex items-start justify-between gap-2">
					<h3 className="text-sm font-semibold text-white">{step.title}</h3>
					{tutorial.stepCompleted && (
						<span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 font-mono text-[10px] font-bold flex items-center gap-1 shrink-0">
							<CheckCircle2 className="w-3 h-3" />
							Done
						</span>
					)}
				</div>

				<p className="text-xs leading-relaxed text-slate-300">
					{step.instruction}
				</p>

				{step.hintKey && (
					<div className="px-2.5 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 text-[11px] font-mono text-amber-200 flex items-center gap-2">
						<Compass className="w-3.5 h-3.5 text-amber-400 shrink-0" />
						<span>{step.hintKey}</span>
					</div>
				)}

				{step.actionId && step.actionButtonLabel && (
					<button
						type="button"
						onClick={() => onTriggerAction(step.actionId!)}
						className="w-full py-2 px-3 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
					>
						<Sparkles className="w-3.5 h-3.5" />
						<span>{step.actionButtonLabel}</span>
					</button>
				)}
			</div>

			{/* Footer Nav */}
			<div className="px-4 py-2.5 bg-[#070A12] border-t border-slate-800 flex items-center justify-between gap-2">
				<button
					type="button"
					onClick={onPrevStep}
					disabled={isFirstOverall}
					className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed border border-slate-800 text-xs font-medium text-slate-300 flex items-center gap-1 cursor-pointer"
				>
					<ChevronLeft className="w-3.5 h-3.5" />
					<span>Back</span>
				</button>

				<span className="font-mono text-[10px] text-slate-400">
					{tutorial.completedLessonIds.length}/{totalLessons} completed
				</span>

				<button
					type="button"
					onClick={isLastOverall ? onExitTutorial : onNextStep}
					className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-amber-400 hover:text-slate-950 border border-slate-700 text-xs font-semibold text-white flex items-center gap-1 cursor-pointer transition-colors"
				>
					<span>
						{isLastOverall
							? "Finish Tutorial"
							: tutorial.stepCompleted
								? "Continue"
								: "Next"}
					</span>
					<ChevronRight className="w-3.5 h-3.5" />
				</button>
			</div>
		</aside>
	);
};
