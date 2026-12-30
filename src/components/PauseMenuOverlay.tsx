import {
	BookOpen,
	GraduationCap,
	Home,
	Play,
	RotateCcw,
	Volume2,
	VolumeX,
} from "lucide-react";
import type React from "react";

interface PauseMenuOverlayProps {
	muted: boolean;
	onResume: () => void;
	onStartTutorial: () => void;
	onOpenCodex: () => void;
	onToggleMute: () => void;
	onRestartMatch: () => void;
	onReturnToMainMenu: () => void;
}

export const PauseMenuOverlay: React.FC<PauseMenuOverlayProps> = ({
	muted,
	onResume,
	onStartTutorial,
	onOpenCodex,
	onToggleMute,
	onRestartMatch,
	onReturnToMainMenu,
}) => {
	return (
		<div className="fixed inset-0 z-50 bg-[#05070D]/82 flex items-center justify-center p-4 select-none">
			<div className="w-full max-w-sm rounded-xl bg-[#0D121E] border border-amber-500/35 shadow-2xl p-6 flex flex-col gap-3">
				<div className="border-b border-slate-800 pb-3 mb-1">
					<div className="font-mono text-[10px] uppercase tracking-[0.28em] text-amber-400">
						Game Paused
					</div>
					<h2 className="font-serif text-2xl font-bold text-white mt-0.5">
						CROWNBREAKER
					</h2>
				</div>

				<button
					type="button"
					onClick={onResume}
					className="w-full px-4 py-3 rounded-md bg-amber-400 hover:bg-amber-300 text-slate-950 font-mono font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
				>
					<Play className="w-4 h-4 fill-slate-950" />
					<span>Resume Match</span>
				</button>

				<button
					type="button"
					onClick={onStartTutorial}
					className="w-full px-4 py-2.5 rounded-md bg-slate-900 hover:bg-slate-800 border border-sky-500/40 text-sky-200 font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
				>
					<GraduationCap className="w-4 h-4 text-sky-300" />
					<span>Tutorial Mode</span>
				</button>

				<button
					type="button"
					onClick={onOpenCodex}
					className="w-full px-4 py-2.5 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
				>
					<BookOpen className="w-4 h-4 text-amber-300" />
					<span>Warrior Codex</span>
				</button>

				<button
					type="button"
					onClick={onToggleMute}
					className="w-full px-4 py-2.5 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
				>
					{muted ? (
						<VolumeX className="w-4 h-4 text-rose-400" />
					) : (
						<Volume2 className="w-4 h-4 text-amber-300" />
					)}
					<span>{muted ? "Unmute Audio" : "Mute Audio"}</span>
				</button>

				<div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
					<button
						type="button"
						onClick={onRestartMatch}
						className="px-3 py-2.5 rounded-md bg-slate-900 hover:bg-rose-950/60 border border-slate-700 hover:border-rose-500/50 text-slate-300 hover:text-rose-200 font-mono text-xs flex items-center justify-center gap-1.5 cursor-pointer"
					>
						<RotateCcw className="w-3.5 h-3.5" />
						<span>Restart</span>
					</button>

					<button
						type="button"
						onClick={onReturnToMainMenu}
						className="px-3 py-2.5 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white font-mono text-xs flex items-center justify-center gap-1.5 cursor-pointer"
					>
						<Home className="w-3.5 h-3.5" />
						<span>Main Menu</span>
					</button>
				</div>
			</div>
		</div>
	);
};
