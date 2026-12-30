import {
	Clock,
	GraduationCap,
	Lock,
	Orbit,
	Pause,
	Play,
	Sparkles,
	Terminal,
	X,
	Zap,
} from "lucide-react";
import type React from "react";

export interface CheatDrawerModalProps {
	isOpen: boolean;
	autoPlayDemo: boolean;
	watchShowcaseStep: number;
	onClose: () => void;
	onLockConsole: () => void;
	onToggleAutoPlayDemo: () => void;
	onTriggerGuidedAssassinationDemo: () => void;
	onTriggerRealmShowcase: () => void;
	onAscendToPocketWatchDuel: () => void;
	onCheckmateYesterdayShowcase: (publishedTheorem: boolean) => void;
	onTrigger4DHyperScenario: () => void;
	onAdvanceWatchShowcase: () => void;
	onTeleportAcademicLocation: (
		dest: "CAMPUS_QUAD" | "PAWN_HOUSE" | "DRY_CLEANER",
	) => void;
}

export const CheatDrawerModal: React.FC<CheatDrawerModalProps> = ({
	isOpen,
	autoPlayDemo,
	watchShowcaseStep,
	onClose,
	onLockConsole,
	onToggleAutoPlayDemo,
	onTriggerGuidedAssassinationDemo,
	onTriggerRealmShowcase,
	onAscendToPocketWatchDuel,
	onCheckmateYesterdayShowcase,
	onTrigger4DHyperScenario,
	onAdvanceWatchShowcase,
	onTeleportAcademicLocation,
}) => {
	if (!isOpen) return null;

	const runAndClose = (fn: () => void) => {
		onClose();
		fn();
	};

	return (
		<div
			role="dialog"
			aria-modal="true"
			aria-label="Scenario Testing Console"
			className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 select-none"
		>
			<div className="w-full max-w-2xl rounded-2xl bg-[#090D16] border border-amber-500/45 shadow-2xl overflow-hidden">
				<div className="px-5 py-4 bg-[#0D1322] border-b border-slate-800 flex items-center justify-between gap-3">
					<div className="flex items-center gap-2.5">
						<div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-400/40 flex items-center justify-center">
							<Terminal className="w-4 h-4 text-amber-300" />
						</div>
						<div>
							<p className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-400">
								THE APE MACHINE · UNLOCKED QA SANDBOX
							</p>
							<h2 className="font-display text-base font-bold text-white">
								Scenario Jump &amp; Testing Console
							</h2>
						</div>
					</div>

					<div className="flex items-center gap-2">
						<button
							type="button"
							onClick={onLockConsole}
							className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-rose-950/80 border border-slate-700 hover:border-rose-500/50 text-xs font-mono text-slate-300 hover:text-rose-200 flex items-center gap-1.5 cursor-pointer transition-colors"
							title="Re-lock developer console until cheat code is entered again"
						>
							<Lock className="w-3.5 h-3.5" />
							<span>Lock</span>
						</button>
						<button
							type="button"
							onClick={onClose}
							aria-label="Close Scenario Console"
							className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white cursor-pointer"
						>
							<X className="w-4 h-4" />
						</button>
					</div>
				</div>

				<div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
					<button
						type="button"
						onClick={() => runAndClose(onToggleAutoPlayDemo)}
						className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
							autoPlayDemo
								? "bg-emerald-500/20 border-emerald-400 text-emerald-100"
								: "bg-slate-900/90 hover:bg-slate-800 border-slate-800 text-slate-100"
						}`}
					>
						<div className="flex items-center gap-2 font-mono text-xs font-bold text-emerald-300">
							{autoPlayDemo ? (
								<Pause className="w-4 h-4" />
							) : (
								<Play className="w-4 h-4" />
							)}
							<span>
								{autoPlayDemo
									? "Stop Auto-Play AI Showcase"
									: "Launch Auto-Play AI Showcase"}
							</span>
						</div>
						<p className="mt-1 text-[11px] text-slate-400">
							Autonomous AI-vs-AI match cycling across chess, duels, and 4D
							slices.
						</p>
					</button>

					<button
						type="button"
						onClick={() => runAndClose(onTriggerGuidedAssassinationDemo)}
						className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/90 hover:bg-slate-800 text-left transition-colors cursor-pointer"
					>
						<div className="flex items-center gap-2 font-mono text-xs font-bold text-rose-300">
							<Zap className="w-4 h-4" />
							<span>Causal Assassination (Ω-1 → Prime)</span>
						</div>
						<p className="mt-1 text-[11px] text-slate-400">
							Jump straight to Timeline Ω-1 to assassinate the exposed Obsidian
							Queen.
						</p>
					</button>

					<button
						type="button"
						onClick={() => runAndClose(onTriggerRealmShowcase)}
						className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/90 hover:bg-slate-800 text-left transition-colors cursor-pointer"
					>
						<div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-300">
							<Sparkles className="w-4 h-4" />
							<span>Descend Into Subterranean Realms</span>
						</div>
						<p className="mt-1 text-[11px] text-slate-400">
							Drop a warrior immediately into the Shattered Mirror subterranean
							realm.
						</p>
					</button>

					<button
						type="button"
						onClick={() => runAndClose(onAscendToPocketWatchDuel)}
						className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/90 hover:bg-slate-800 text-left transition-colors cursor-pointer"
					>
						<div className="flex items-center gap-2 font-mono text-xs font-bold text-amber-300">
							<Clock className="w-4 h-4" />
							<span>Pocket Watch Ascension Duel</span>
						</div>
						<p className="mt-1 text-[11px] text-slate-400">
							Trigger an immediate sky-arena duel atop the spinning cosmic watch
							gears.
						</p>
					</button>

					<button
						type="button"
						onClick={() =>
							runAndClose(() => onCheckmateYesterdayShowcase(false))
						}
						className="p-3.5 rounded-xl border border-sky-500/40 bg-sky-950/35 hover:bg-sky-900/45 text-left transition-colors cursor-pointer"
					>
						<div className="flex items-center gap-2 font-mono text-xs font-bold text-sky-300">
							<GraduationCap className="w-4 h-4" />
							<span>Jump to 6-Year Academic Timeline</span>
						</div>
						<p className="mt-1 text-[11px] text-slate-300">
							Enter University of Greater Andromeda open-world city &amp; Peano
							Hall.
						</p>
					</button>

					<div className="sm:col-span-2 grid grid-cols-3 gap-2">
						<button
							type="button"
							onClick={() =>
								runAndClose(() => onTeleportAcademicLocation("CAMPUS_QUAD"))
							}
							className="px-3 py-2 rounded-lg border border-sky-500/30 bg-slate-900/90 hover:bg-slate-800 font-mono text-[11px] text-sky-200 transition-colors cursor-pointer"
						>
							Warp: Peano Quad
						</button>
						<button
							type="button"
							onClick={() =>
								runAndClose(() => onTeleportAcademicLocation("PAWN_HOUSE"))
							}
							className="px-3 py-2 rounded-lg border border-amber-500/30 bg-slate-900/90 hover:bg-slate-800 font-mono text-[11px] text-amber-200 transition-colors cursor-pointer"
						>
							Warp: Pawn 5-Room Home
						</button>
						<button
							type="button"
							onClick={() =>
								runAndClose(() => onTeleportAcademicLocation("DRY_CLEANER"))
							}
							className="px-3 py-2 rounded-lg border border-teal-500/30 bg-slate-900/90 hover:bg-slate-800 font-mono text-[11px] text-teal-200 transition-colors cursor-pointer"
						>
							Warp: Dry Cleaners
						</button>
					</div>

					<button
						type="button"
						onClick={() => runAndClose(onTrigger4DHyperScenario)}
						className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/90 hover:bg-slate-800 text-left transition-colors cursor-pointer"
					>
						<div className="flex items-center gap-2 font-mono text-xs font-bold text-purple-300">
							<Orbit className="w-4 h-4" />
							<span>4D Hyper-Ambush Scenario</span>
						</div>
						<p className="mt-1 text-[11px] text-slate-400">
							Stage cross-dimensional Ana (+W) and Kata (-W) unseen threat
							vectors.
						</p>
					</button>

					<button
						type="button"
						onClick={() => runAndClose(onAdvanceWatchShowcase)}
						className="sm:col-span-2 p-3 rounded-xl border border-slate-800 bg-slate-900/80 hover:bg-slate-800 text-left transition-colors cursor-pointer flex items-center justify-between"
					>
						<div className="flex items-center gap-2 font-mono text-xs font-bold text-amber-200">
							<Clock className="w-4 h-4 text-amber-400" />
							<span>
								Advance Cosmic Pocket Watch Showcase (Stage{" "}
								{watchShowcaseStep}/5)
							</span>
						</div>
						<span className="text-[11px] font-mono text-slate-400">
							Step →
						</span>
					</button>
				</div>
			</div>
		</div>
	);
};
