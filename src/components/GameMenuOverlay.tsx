import { BookOpen, GraduationCap, Play, Volume2, VolumeX } from "lucide-react";
import type React from "react";
import { TUTORIAL_LESSONS } from "../game/tutorialEngine";

interface GameMenuOverlayProps {
	completedTutorialCount: number;
	muted: boolean;
	onStartMatch: () => void;
	onStartTutorial: () => void;
	onOpenCodex: () => void;
	onToggleMute: () => void;
	onReplayIntro: () => void;
}

export const GameMenuOverlay: React.FC<GameMenuOverlayProps> = ({
	completedTutorialCount,
	muted,
	onStartMatch,
	onStartTutorial,
	onOpenCodex,
	onToggleMute,
	onReplayIntro,
}) => {
	return (
		<div className="fixed inset-0 z-40 pointer-events-none flex flex-col justify-between p-8 md:p-12 select-none bg-linear-to-r from-[#07090F]/88 via-[#07090F]/38 to-transparent">
			{/* Top row: subtle utility controls only (no marketing navbar) */}
			<div className="flex items-center justify-between">
				<button
					type="button"
					onClick={onReplayIntro}
					className="pointer-events-auto flex items-center gap-2.5 text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
					title="Replay The Ape Machine 3D Intro"
				>
					<img
						src="/assets/aistudio/TheApeMachine_1fc24c4d.png"
						alt="The Ape Machine"
						className="w-7 h-7 object-contain rounded-sm border border-zinc-800 bg-black"
					/>
					<span className="font-mono text-[10px] uppercase tracking-[0.26em]">
						The Ape Machine
					</span>
				</button>

				<button
					type="button"
					onClick={onToggleMute}
					className="pointer-events-auto px-3 py-2 rounded-md bg-[#0E121D]/90 border border-slate-700/70 text-slate-300 hover:text-white hover:border-amber-400/60 transition-colors cursor-pointer flex items-center gap-2 font-mono text-xs"
				>
					{muted ? (
						<VolumeX className="w-4 h-4 text-rose-400" />
					) : (
						<Volume2 className="w-4 h-4 text-amber-300" />
					)}
					<span>{muted ? "Muted" : "Audio"}</span>
				</button>
			</div>

			{/* Main Menu focal column anchored left so the live 3D board & Cosmic Watch shine on the right */}
			<div className="max-w-lg my-auto pointer-events-auto">
				{/* Custom inline SVG Crownbreaker crest */}
				<div className="flex items-center gap-3 mb-4">
					<svg
						width="36"
						height="36"
						viewBox="0 0 36 36"
						fill="none"
						aria-hidden="true"
						className="shrink-0"
					>
						<path
							d="M18 3L23 13L33 10L28 24H8L3 10L13 13L18 3Z"
							stroke="#F59E0B"
							strokeWidth="1.8"
							fill="#F59E0B"
							fillOpacity="0.14"
						/>
						<path d="M8 28H28V31H8V28Z" fill="#F59E0B" />
						<circle cx="18" cy="17" r="2.2" fill="#FDE68A" />
					</svg>
					<span className="font-mono text-[11px] uppercase tracking-[0.34em] text-amber-300/90">
						4D Tactical Martial Chess
					</span>
				</div>

				<h1 className="font-serif text-5xl sm:text-6xl font-extrabold tracking-tight text-white leading-[0.98]">
					CROWNBREAKER
				</h1>
				<p className="mt-3 text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
					Command your army across four spatial dimensions, settle every capture
					in real-time 3D martial combat, and fracture rival timelines.
				</p>

				{/* Primary & Secondary Actions (clean 3-action hierarchy) */}
				<div className="mt-8 flex flex-col gap-3 max-w-xs">
					<button
						type="button"
						data-start="true"
						onClick={onStartMatch}
						className="w-full px-6 py-3.5 rounded-md bg-amber-400 hover:bg-amber-300 text-slate-950 font-mono font-extrabold text-sm tracking-wider uppercase flex items-center justify-between transition-all cursor-pointer shadow-[0_10px_30px_rgba(245,158,11,0.28)]"
					>
						<span>Play Match</span>
						<Play className="w-4 h-4 fill-slate-950" />
					</button>

					<button
						type="button"
						onClick={onStartTutorial}
						className="w-full px-5 py-3 rounded-md bg-[#111726]/95 hover:bg-[#192238] border border-sky-400/50 text-sky-100 font-mono font-bold text-xs tracking-wider uppercase flex items-center justify-between transition-all cursor-pointer"
					>
						<span className="flex items-center gap-2.5">
							<GraduationCap className="w-4 h-4 text-sky-300" />
							<span>Tutorial Mode</span>
						</span>
						<span className="text-[11px] text-sky-300/90">
							{completedTutorialCount}/{TUTORIAL_LESSONS.length}
						</span>
					</button>

					<button
						type="button"
						onClick={onOpenCodex}
						className="w-full px-5 py-3 rounded-md bg-[#0E1320]/92 hover:bg-[#161E31] border border-slate-700/80 text-slate-200 font-mono font-bold text-xs tracking-wider uppercase flex items-center justify-between transition-all cursor-pointer"
					>
						<span className="flex items-center gap-2.5">
							<BookOpen className="w-4 h-4 text-amber-300" />
							<span>Warrior Codex</span>
						</span>
						<span className="text-[11px] text-slate-400">6 Archetypes</span>
					</button>
				</div>
			</div>

			{/* Bottom subtle keybind cue */}
			<div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
				<span>Press Enter to Start · New players: begin with Tutorial Mode</span>
				<span className="hidden sm:inline">v1.0 · Ready for Battle</span>
			</div>
		</div>
	);
};
