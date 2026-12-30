import { Compass, Map as MapIcon, X } from "lucide-react";
import type React from "react";
import { useEffect, useState } from "react";
import {
	CITY_BUILDINGS,
	CITY_ROADS,
	CITY_TRAM_STATIONS,
	CITY_WORLD_BOUNDS,
	PEANO_HALL_FOOTPRINT,
	TRAM_ROUTE_WAYPOINTS,
} from "../academic/cityLayout";
import type { UniversityRoomId } from "../types/game";

export interface CityMinimapWidgetProps {
	getPlayerPos: () => { x: number; z: number; yaw: number };
	currentRoom: UniversityRoomId;
	isRidingTram: boolean;
	isDrivingCar: boolean;
	isOpen: boolean;
	onToggle: () => void;
}

const SVG_W = 240;
const SVG_H = 200;
const PAD = 10;

function toSvgX(worldX: number): number {
	const t =
		(worldX - CITY_WORLD_BOUNDS.minX) /
		(CITY_WORLD_BOUNDS.maxX - CITY_WORLD_BOUNDS.minX);
	return PAD + Math.max(0, Math.min(1, t)) * (SVG_W - PAD * 2);
}

function toSvgY(worldZ: number): number {
	const t =
		(worldZ - CITY_WORLD_BOUNDS.minZ) /
		(CITY_WORLD_BOUNDS.maxZ - CITY_WORLD_BOUNDS.minZ);
	return PAD + Math.max(0, Math.min(1, t)) * (SVG_H - PAD * 2);
}

function toSvgW(worldWidth: number): number {
	return (
		(worldWidth / (CITY_WORLD_BOUNDS.maxX - CITY_WORLD_BOUNDS.minX)) *
		(SVG_W - PAD * 2)
	);
}

function toSvgH(worldDepth: number): number {
	return (
		(worldDepth / (CITY_WORLD_BOUNDS.maxZ - CITY_WORLD_BOUNDS.minZ)) *
		(SVG_H - PAD * 2)
	);
}

function districtForPos(x: number, z: number): string {
	if (z < -62) return "North Observatory Bluff";
	if (z > 64 && x < -45) return "Kepler Suburbs";
	if (z > 64 && x > 45) return "Downtown Perseus";
	if (z > 70) return "Civic Center South";
	return "University Campus District";
}

export const CityMinimapWidget: React.FC<CityMinimapWidgetProps> = ({
	getPlayerPos,
	isRidingTram,
	isDrivingCar,
	isOpen,
	onToggle,
}) => {
	const [pos, setPos] = useState(() => getPlayerPos());

	useEffect(() => {
		if (!isOpen) return;
		setPos(getPlayerPos());
		const id = window.setInterval(() => {
			setPos(getPlayerPos());
		}, 220);
		return () => window.clearInterval(id);
	}, [isOpen, getPlayerPos]);

	if (!isOpen) {
		return (
			<button
				type="button"
				onClick={onToggle}
				className="pointer-events-auto fixed bottom-28 right-4 z-30 px-3 py-2 rounded-xl bg-[#070B14]/92 hover:bg-slate-900 border border-teal-500/50 text-teal-200 font-mono text-xs font-bold flex items-center gap-1.5 shadow-xl cursor-pointer transition-colors"
				aria-label="Open Greater Andromeda City Map"
			>
				<MapIcon className="w-3.5 h-3.5 text-teal-400" />
				<span>City Map</span>
			</button>
		);
	}

	const tramPathPoints = TRAM_ROUTE_WAYPOINTS.map(
		(wp) => `${toSvgX(wp.x).toFixed(1)},${toSvgY(wp.z).toFixed(1)}`,
	).join(" ");

	const px = toSvgX(pos.x);
	const py = toSvgY(pos.z);

	return (
		<aside
			aria-label="Greater Andromeda City Map"
			className="pointer-events-auto fixed bottom-28 right-4 z-30 w-64 rounded-2xl bg-[#070B14]/95 border border-slate-700/90 shadow-2xl overflow-hidden"
		>
			<div className="px-3 py-2 border-b border-slate-800 flex items-center justify-between gap-2">
				<div className="flex items-center gap-1.5 min-w-0">
					<Compass className="w-3.5 h-3.5 text-teal-400 shrink-0" />
					<span className="font-mono text-[10px] font-bold uppercase tracking-wider text-teal-200 truncate">
						{districtForPos(pos.x, pos.z)}
					</span>
				</div>
				<button
					type="button"
					onClick={onToggle}
					aria-label="Hide City Map"
					className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
				>
					<X className="w-3.5 h-3.5" />
				</button>
			</div>

			<div className="p-2 bg-[#060910]">
				<svg
					viewBox={`0 0 ${SVG_W} ${SVG_H}`}
					className="w-full h-auto rounded-lg border border-slate-800/90 bg-[#0A101B]"
					role="img"
					aria-label="Map of University of Greater Andromeda, roads, GAMTA tram loop, and player location"
				>
					{/* Roads */}
					{CITY_ROADS.map((road) => (
						<rect
							key={road.id}
							x={toSvgX(road.x - road.w / 2)}
							y={toSvgY(road.z - road.d / 2)}
							width={Math.max(2, toSvgW(road.w))}
							height={Math.max(2, toSvgH(road.d))}
							fill="#1E293B"
						/>
					))}

					{/* Buildings */}
					{CITY_BUILDINGS.map((b) => (
						<rect
							key={b.id}
							x={toSvgX(b.x - b.w / 2)}
							y={toSvgY(b.z - b.d / 2)}
							width={Math.max(3, toSvgW(b.w))}
							height={Math.max(3, toSvgH(b.d))}
							rx={1}
							fill={
								b.id === "perseus_dry_cleaners"
									? "#0F766E"
									: b.id === "dr_pawn_house"
										? "#B45309"
										: b.style === "OBSERVATORY_DOME"
											? "#4338CA"
											: "#334155"
							}
							opacity={0.9}
						/>
					))}

					{/* Peano Hall */}
					<rect
						x={toSvgX(PEANO_HALL_FOOTPRINT.x - PEANO_HALL_FOOTPRINT.w / 2)}
						y={toSvgY(PEANO_HALL_FOOTPRINT.z - PEANO_HALL_FOOTPRINT.d / 2)}
						width={toSvgW(PEANO_HALL_FOOTPRINT.w)}
						height={toSvgH(PEANO_HALL_FOOTPRINT.d)}
						rx={2}
						fill="#92400E"
						stroke="#F59E0B"
						strokeWidth={1.2}
					/>

					{/* GAMTA Tram Loop */}
					<polygon
						points={tramPathPoints}
						fill="none"
						stroke="#2DD4BF"
						strokeWidth={1.6}
						strokeDasharray="4 2"
						opacity={0.9}
					/>

					{/* Stations */}
					{CITY_TRAM_STATIONS.map((st) => (
						<circle
							key={st.id}
							cx={toSvgX(st.x)}
							cy={toSvgY(st.z)}
							r={3.2}
							fill="#0D9488"
							stroke="#CCFBF1"
							strokeWidth={1}
						/>
					))}

					{/* Landmark Labels */}
					<text
						x={toSvgX(0.8)}
						y={toSvgY(-1.2) - 8}
						textAnchor="middle"
						fill="#FDE68A"
						fontSize="6.5"
						fontFamily="monospace"
						fontWeight="bold"
					>
						PEANO HALL
					</text>
					<text
						x={toSvgX(-92)}
						y={toSvgY(-112)}
						textAnchor="middle"
						fill="#A5B4FC"
						fontSize="6"
						fontFamily="monospace"
					>
						OBSERVATORY
					</text>
					<text
						x={toSvgX(-132)}
						y={toSvgY(156)}
						textAnchor="middle"
						fill="#FCD34D"
						fontSize="6"
						fontFamily="monospace"
					>
						HOME
					</text>
					<text
						x={toSvgX(132)}
						y={toSvgY(156)}
						textAnchor="middle"
						fill="#5EEAD4"
						fontSize="6"
						fontFamily="monospace"
					>
						CLEANERS
					</text>

					{/* Live Player Marker */}
					<circle
						cx={px}
						cy={py}
						r={5.5}
						fill="#F59E0B"
						opacity={0.28}
					/>
					<circle
						cx={px}
						cy={py}
						r={3}
						fill={isRidingTram ? "#2DD4BF" : isDrivingCar ? "#FBBF24" : "#F8FAFC"}
						stroke="#020617"
						strokeWidth={1}
					/>
				</svg>
			</div>

			<div className="px-3 py-1.5 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono text-slate-400">
				<span>
					{isRidingTram
						? "GAMTA Tram Line 1"
						: isDrivingCar
							? "Driving Wagon"
							: `(${Math.round(pos.x)}m, ${Math.round(pos.z)}m)`}
				</span>
				<span className="text-teal-400">{CITY_TRAM_STATIONS.length} Tram Stops</span>
			</div>
		</aside>
	);
};
