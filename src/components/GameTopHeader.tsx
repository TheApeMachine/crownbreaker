import {
	BookOpen,
	Clock,
	GitBranch,
	Menu,
	Terminal,
	Volume2,
	VolumeX,
} from "lucide-react";
import type { CameraPreset } from "../types/appCamera";
import type { MultiverseState } from "../types/game";

interface GameTopHeaderProps {
	multiverseState: MultiverseState;
	cameraPreset: CameraPreset;
	muted: boolean;
	tutorialActive: boolean;
	cheatUnlocked: boolean;
	onOpenPauseMenu: () => void;
	onToggleTutorial: () => void;
	onOpenMultiverse: () => void;
	onToggleWatchCamera: () => void;
	onOpenCodex: () => void;
	onToggleMute: () => void;
	onOpenCheatDrawer: () => void;
}

export function GameTopHeader({
	multiverseState,
	cameraPreset,
	muted,
	tutorialActive,
	cheatUnlocked,
	onOpenPauseMenu,
	onToggleTutorial,
	onOpenMultiverse,
	onToggleWatchCamera,
	onOpenCodex,
	onToggleMute,
	onOpenCheatDrawer,
}: GameTopHeaderProps) {
	return (
		<header className="relative z-30 flex items-center justify-between gap-6 px-5 py-3 bg-[#07090E] border-b border-slate-800/90">
			<div className="flex items-center gap-3 shrink-0">
				<button
					type="button"
					onClick={onOpenPauseMenu}
					aria-label="Open Pause Menu"
					title="Pause & Game Menu (Esc)"
					className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
				>
					<Menu className="w-4 h-4" />
				</button>
				<span className="font-display text-base sm:text-lg font-bold tracking-wider text-amber-400 whitespace-nowrap">
					CROWNBREAKER 4D
				</span>
			</div>

			<nav
				aria-label="Match Navigation"
				className="hidden md:flex items-center gap-5 text-xs font-medium text-slate-300"
			>
				<button
					type="button"
					onClick={onOpenMultiverse}
					className="text-fuchsia-300 hover:text-fuchsia-200 font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5"
				>
					<GitBranch className="w-3.5 h-3.5 text-fuchsia-400" />
					Multiverse ({multiverseState.timelines.size})
				</button>
				<button
					type="button"
					onClick={onToggleWatchCamera}
					className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 font-semibold ${
						cameraPreset === "pocket_watch"
							? "text-amber-300 underline"
							: "text-amber-400 hover:text-amber-200"
					}`}
					title="Inspect the Colossal Multiversal Pocket Watch above the chessboard (C Key)"
				>
					<Clock className="w-3.5 h-3.5 text-amber-400" />
					{cameraPreset === "pocket_watch"
						? "Return to Board (C)"
						: `Cosmic Watch (${multiverseState.visitedTimelineIds.length})`}
				</button>
				<button
					type="button"
					onClick={onToggleTutorial}
					className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 font-semibold ${
						tutorialActive
							? "text-emerald-300 underline"
							: "text-slate-300 hover:text-amber-200"
					}`}
				>
					<BookOpen className="w-3.5 h-3.5 text-amber-400" />
					{tutorialActive ? "Tutorial Active" : "Tutorial"}
				</button>
			</nav>

			<div className="flex items-center gap-2.5 shrink-0">
				{cheatUnlocked && (
					<button
						type="button"
						onClick={onOpenCheatDrawer}
						className="px-2.5 py-2 text-xs font-mono font-semibold text-amber-300 bg-amber-950/70 hover:bg-amber-900/70 border border-amber-500/50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5"
						title="Open Unlocked Scenario Console"
					>
						<Terminal className="w-3.5 h-3.5" />
						<span>Sandbox</span>
					</button>
				)}
				<button
					type="button"
					onClick={onToggleMute}
					aria-label={muted ? "Unmute Audio" : "Mute Audio"}
					title={muted ? "Unmute Audio" : "Mute Audio"}
					className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
				>
					{muted ? (
						<VolumeX className="w-4 h-4" />
					) : (
						<Volume2 className="w-4 h-4" />
					)}
				</button>
				<button
					type="button"
					onClick={onOpenCodex}
					className="px-3.5 py-2 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
				>
					Warrior Codex
				</button>
			</div>
		</header>
	);
}
