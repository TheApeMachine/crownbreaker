import {
	Eye,
	GitBranch,
	Layers,
	RotateCcw,
	Volume2,
	VolumeX,
} from "lucide-react";
import type { CameraPreset } from "../types/appCamera";
import type { BattleLogEntry } from "../types/game";

export type { CameraPreset } from "../types/appCamera";

export interface ChessBottomControlDockProps {
	dockCollapsed: boolean;
	onToggleDock: () => void;
	cameraPreset: CameraPreset;
	activeSliceW: number;
	activeSliceZ: number;
	battleLogs: BattleLogEntry[];
	muted: boolean;
	onOpenMultiverse: () => void;
	onSelect4DSlice: (newW: number, newZ: number, alsoSetView?: boolean) => void;
	onSelectCameraPreset: (preset: CameraPreset) => void;
	onToggleMute: () => void;
	onResetGame: () => void;
}

export function ChessBottomControlDock({
	dockCollapsed,
	onToggleDock,
	cameraPreset,
	activeSliceW,
	activeSliceZ,
	battleLogs,
	muted,
	onOpenMultiverse,
	onSelect4DSlice,
	onSelectCameraPreset,
	onToggleMute,
	onResetGame,
}: ChessBottomControlDockProps) {
	return (
		<div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-20 w-[min(920px,95vw)] flex flex-col items-center pointer-events-auto">
			<button
				type="button"
				onClick={onToggleDock}
				className="mb-1 px-3 py-1 text-xs font-mono text-slate-300 bg-[#0B0E17]/95 border border-slate-800 rounded-t-lg hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
			>
				{dockCollapsed ? "▴ Show Tactical Controls (H)" : "▾ Hide Controls (H)"}
			</button>

			{!dockCollapsed && (
				<div className="w-full bg-[#0B0E17]/95 border border-slate-800 rounded-xl px-4 py-3 shadow-2xl flex flex-wrap items-center justify-between gap-3">
					<div className="flex items-center gap-2">
						<button
							type="button"
							onClick={onOpenMultiverse}
							className="px-3 py-1.5 bg-fuchsia-950/95 hover:bg-fuchsia-900 border border-fuchsia-400/60 text-fuchsia-200 font-semibold text-xs rounded-lg flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
							title="Open the Multiversal Causal Nexus (M Key)"
						>
							<GitBranch className="w-3.5 h-3.5 text-fuchsia-300" />
							Multiverse (M)
						</button>

						<div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
							<Layers className="w-3.5 h-3.5 text-purple-400 ml-1.5 mr-1" />
							{(
								[
									[-1, 0, "Kata (-W)"],
									[0, 0, "Prime (W=0)"],
									[1, 0, "Ana (+W)"],
									[0, 1, "Astral (+Z)"],
								] as [number, number, string][]
							).map(([wVal, zVal, label]) => (
								<button
									type="button"
									key={`${wVal}_${zVal}`}
									onClick={() => onSelect4DSlice(wVal, zVal, true)}
									className={`px-2.5 py-1 text-xs font-mono rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
										activeSliceW === wVal && activeSliceZ === zVal
											? "bg-purple-900/90 text-purple-200 border border-purple-500/40 shadow-sm"
											: "text-slate-400 hover:text-slate-200"
									}`}
								>
									{label}
								</button>
							))}
						</div>
					</div>

					<div className="flex items-center gap-2">
						<div className="hidden md:flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
							<Eye className="w-3.5 h-3.5 text-slate-400 ml-1.5 mr-1" />
							{(
								[
									["white_orbit", "Orbit"],
									["top_tactical", "Top"],
									["cinematic_angle", "Flank"],
									["pocket_watch", "Watch (C)"],
								] as [CameraPreset, string][]
							).map(([preset, label]) => (
								<button
									type="button"
									key={preset}
									onClick={() => onSelectCameraPreset(preset)}
									className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
										cameraPreset === preset
											? "bg-slate-800 text-amber-400 shadow-sm"
											: "text-slate-400 hover:text-slate-200"
									}`}
								>
									{label}
								</button>
							))}
						</div>

						<button
							type="button"
							onClick={onToggleMute}
							className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-300 hover:text-white transition-colors cursor-pointer"
							aria-label={muted ? "Unmute Audio" : "Mute Audio"}
							title={muted ? "Unmute Audio" : "Mute Audio"}
						>
							{muted ? (
								<VolumeX className="w-4 h-4" />
							) : (
								<Volume2 className="w-4 h-4" />
							)}
						</button>

						<button
							type="button"
							onClick={onResetGame}
							className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-300 hover:text-white transition-colors cursor-pointer"
							aria-label="Restart Match"
							title="Restart Match"
						>
							<RotateCcw className="w-4 h-4" />
						</button>
					</div>

					{battleLogs.length > 0 && (
						<div className="w-full border-t border-slate-800/80 pt-2 flex items-center justify-between text-xs text-slate-400">
							<div className="truncate">
								<span className="font-mono text-amber-400 mr-2">CHRONICLE:</span>
								<span className="text-slate-200 font-medium">
									{battleLogs[0].summary}
								</span>
								<span className="mx-1.5">·</span>
								<span>{battleLogs[0].detail}</span>
							</div>
						</div>
					)}
				</div>
			)}
		</div>
	);
}
