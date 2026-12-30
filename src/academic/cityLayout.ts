export type CityDistrictId =
	| "CAMPUS"
	| "DOWNTOWN_PERSEUS"
	| "KEPLER_SUBURBS"
	| "CIVIC_SOUTH"
	| "OBSERVATORY_RIDGE";

export interface CityBounds {
	minX: number;
	maxX: number;
	minZ: number;
	maxZ: number;
	groundSize: number;
}

export interface BuildingFootprint {
	id: string;
	label: string;
	district: CityDistrictId;
	/** Center X in meters */
	x: number;
	/** Center Z in meters */
	z: number;
	/** Full width along X */
	w: number;
	/** Full depth along Z */
	d: number;
	/** Height along Y */
	h: number;
	/** Wall primary hex color */
	wallColor: number;
	/** Trim / roof accent hex color */
	roofColor: number;
	style:
		| "ACADEMIC_HALL"
		| "OBSERVATORY_DOME"
		| "DOWNTOWN_MIDRISE"
		| "DOWNTOWN_SHOP"
		| "CIVIC_HALL"
		| "SUBURBAN_HOME";
	/** True when player can walk inside (e.g. Peano Hall, Dry Cleaners, Dr. Pawn's House) */
	walkableInterior?: boolean;
}

export interface RoadSegmentSpec {
	id: string;
	name: string;
	x: number;
	z: number;
	w: number;
	d: number;
	orientation: "EW" | "NS";
}

export interface TramWaypoint2D {
	x: number;
	z: number;
}

export interface CityTramStationSpec {
	id: string;
	name: string;
	shortLabel: string;
	district: CityDistrictId;
	x: number;
	z: number;
	platformX: number;
	platformZ: number;
	facingYaw: number;
	roomTarget: "CAMPUS_QUAD" | "DRY_CLEANER" | "PAWN_HOUSE";
	badge: string;
	description: string;
}

export interface TrafficLaneSpec {
	id: string;
	axis: "X" | "Z";
	fixedCoord: number;
	minCoord: number;
	maxCoord: number;
	speed: number;
	startCoord: number;
	color: number;
}

/**
 * Expanded Open-World City of Greater Andromeda (~440m × 380m navigable world).
 * Peano Hall remains anchored at (0.8, -1.6) so all interior rooms, props,
 * and NPC schedules remain intact.
 */
export const CITY_WORLD_BOUNDS: CityBounds = {
	minX: -215,
	maxX: 215,
	minZ: -145,
	maxZ: 215,
	groundSize: 580,
};

/** Protected exterior envelope of Expanded Peano Hall (Rooms 4B, Seminar 204, Cafeteria, Corridor, West Library Wing, East Faculty Lounge & South Atrium). */
export const PEANO_HALL_FOOTPRINT: BuildingFootprint = {
	id: "peano_hall",
	label: "Peano Hall (Mathematics)",
	district: "CAMPUS",
	x: 0.6,
	z: 0.1,
	w: 44.0,
	d: 15.6,
	h: 11.2,
	wallColor: 0x7c3a2d,
	roofColor: 0x334155,
	style: "ACADEMIC_HALL",
	walkableInterior: true,
};

/** Relocated Downtown Perseus Dry Cleaners & Haberdashery (walk-in interior). */
export const DRY_CLEANER_POS = { x: 136.0, z: 136.0 } as const;

/** Relocated Dr. Pawn's Multi-Room Mortgaged Home — 742 Retrocausal Terrace (walk-in interior). */
export const PAWN_HOUSE_POS = { x: -136.0, z: 136.0 } as const;

/** All solid city buildings & landmarks across the 5 districts of Greater Andromeda. */
export const CITY_BUILDINGS: BuildingFootprint[] = [
	// ── UNIVERSITY OF GREATER ANDROMEDA CAMPUS (NORTH-CENTRAL) ──
	{
		id: "euler_library",
		label: "Euler Mathematics Library",
		district: "CAMPUS",
		x: 42,
		z: -8,
		w: 22,
		d: 16,
		h: 11.5,
		wallColor: 0x8b4c39,
		roofColor: 0x293548,
		style: "ACADEMIC_HALL",
	},
	{
		id: "chiral_labs",
		label: "Chiral Interferometry Labs",
		district: "CAMPUS",
		x: 44,
		z: -36,
		w: 24,
		d: 14,
		h: 10.5,
		wallColor: 0x64748b,
		roofColor: 0x1e293b,
		style: "ACADEMIC_HALL",
	},
	{
		id: "admin_tower",
		label: "Provost Administration Hall",
		district: "CAMPUS",
		x: 2,
		z: -42,
		w: 28,
		d: 14,
		h: 15.0,
		wallColor: 0x7e4234,
		roofColor: 0x1f2937,
		style: "ACADEMIC_HALL",
	},
	{
		id: "student_union",
		label: "Andromeda Student Union",
		district: "CAMPUS",
		x: 46,
		z: 52,
		w: 22,
		d: 15,
		h: 9.5,
		wallColor: 0x92543d,
		roofColor: 0x334155,
		style: "ACADEMIC_HALL",
	},
	{
		id: "grad_dorm_west",
		label: "Noether Graduate Hall",
		district: "CAMPUS",
		x: -44,
		z: 52,
		w: 22,
		d: 14,
		h: 11.0,
		wallColor: 0x785143,
		roofColor: 0x334155,
		style: "ACADEMIC_HALL",
	},
	{
		id: "science_annex_east",
		label: "Faculty Lecture Pavilion",
		district: "CAMPUS",
		x: 94,
		z: -28,
		w: 20,
		d: 16,
		h: 11.0,
		wallColor: 0x57534e,
		roofColor: 0x1e293b,
		style: "ACADEMIC_HALL",
	},

	// ── NORTH OBSERVATORY RIDGE (NORTHWEST) ──
	{
		id: "north_observatory",
		label: "Greater Andromeda Observatory",
		district: "OBSERVATORY_RIDGE",
		x: -92,
		z: -94,
		w: 24,
		d: 24,
		h: 18.0,
		wallColor: 0xd6d3d1,
		roofColor: 0x94a3b8,
		style: "OBSERVATORY_DOME",
	},
	{
		id: "observatory_control",
		label: "Radio Telemetry Annex",
		district: "OBSERVATORY_RIDGE",
		x: -54,
		z: -96,
		w: 18,
		d: 14,
		h: 8.5,
		wallColor: 0x64748b,
		roofColor: 0x334155,
		style: "ACADEMIC_HALL",
	},
	{
		id: "botanical_hall",
		label: "Hillside Botanical Conservatory",
		district: "OBSERVATORY_RIDGE",
		x: -146,
		z: -62,
		w: 22,
		d: 16,
		h: 9.0,
		wallColor: 0x475569,
		roofColor: 0x38bdf8,
		style: "ACADEMIC_HALL",
	},

	// ── DOWNTOWN PERSEUS COMMERCIAL DISTRICT (EAST & SOUTHEAST) ──
	{
		id: "andromeda_bank",
		label: "Andromeda Savings & Loan",
		district: "DOWNTOWN_PERSEUS",
		x: 148,
		z: 92,
		w: 24,
		d: 18,
		h: 20.0,
		wallColor: 0x475569,
		roofColor: 0x1e293b,
		style: "DOWNTOWN_MIDRISE",
	},
	{
		id: "vance_legal_plaza",
		label: "Vance & Assoc. Strip-Mall Suite 2B",
		district: "DOWNTOWN_PERSEUS",
		x: 166,
		z: 132,
		w: 18,
		d: 14,
		h: 7.5,
		wallColor: 0x78716c,
		roofColor: 0x44403c,
		style: "DOWNTOWN_SHOP",
	},
	{
		id: "perseus_bookshop",
		label: "Perseus Academic Bookshop",
		district: "DOWNTOWN_PERSEUS",
		x: 140,
		z: 176,
		w: 22,
		d: 14,
		h: 10.5,
		wallColor: 0x6b4c3b,
		roofColor: 0x292524,
		style: "DOWNTOWN_SHOP",
	},
	{
		id: "perseus_tower_north",
		label: "Perseus Commerce Tower",
		district: "DOWNTOWN_PERSEUS",
		x: 148,
		z: 48,
		w: 22,
		d: 20,
		h: 26.0,
		wallColor: 0x334155,
		roofColor: 0x0f172a,
		style: "DOWNTOWN_MIDRISE",
	},
	{
		id: "perseus_tower_east",
		label: "Meridian Insurance Building",
		district: "DOWNTOWN_PERSEUS",
		x: 182,
		z: 86,
		w: 20,
		d: 22,
		h: 22.0,
		wallColor: 0x3f4f63,
		roofColor: 0x1e293b,
		style: "DOWNTOWN_MIDRISE",
	},
	{
		id: "telegraph_post",
		label: "Municipal Post & Telegraph",
		district: "DOWNTOWN_PERSEUS",
		x: 148,
		z: 6,
		w: 22,
		d: 16,
		h: 13.0,
		wallColor: 0x7c5848,
		roofColor: 0x334155,
		style: "CIVIC_HALL",
	},
	{
		id: "coffee_roastery",
		label: "Lorentz Corner Roastery",
		district: "DOWNTOWN_PERSEUS",
		x: 82,
		z: 100,
		w: 16,
		d: 14,
		h: 9.0,
		wallColor: 0x7c4a3a,
		roofColor: 0x292524,
		style: "DOWNTOWN_SHOP",
	},
	{
		id: "midtown_apartments",
		label: "Hilbert Square Apartments",
		district: "DOWNTOWN_PERSEUS",
		x: 56,
		z: 96,
		w: 18,
		d: 16,
		h: 15.0,
		wallColor: 0x5c4742,
		roofColor: 0x27272a,
		style: "DOWNTOWN_MIDRISE",
	},

	// ── CIVIC CENTER SOUTH ──
	{
		id: "city_hall",
		label: "Greater Andromeda City Hall",
		district: "CIVIC_SOUTH",
		x: 0,
		z: 186,
		w: 36,
		d: 20,
		h: 17.0,
		wallColor: 0x9ca3af,
		roofColor: 0x334155,
		style: "CIVIC_HALL",
	},
	{
		id: "municipal_library",
		label: "Public Archive & Hall of Records",
		district: "CIVIC_SOUTH",
		x: 48,
		z: 184,
		w: 22,
		d: 16,
		h: 12.0,
		wallColor: 0x78716c,
		roofColor: 0x1e293b,
		style: "CIVIC_HALL",
	},
	{
		id: "transit_depot",
		label: "GAMTA Municipal Transit Depot",
		district: "CIVIC_SOUTH",
		x: -52,
		z: 184,
		w: 26,
		d: 16,
		h: 10.0,
		wallColor: 0x3b525c,
		roofColor: 0x1e293b,
		style: "CIVIC_HALL",
	},
	{
		id: "central_plaza_office",
		label: "Euclid Arcade",
		district: "CIVIC_SOUTH",
		x: -44,
		z: 100,
		w: 18,
		d: 14,
		h: 12.5,
		wallColor: 0x64748b,
		roofColor: 0x1f2937,
		style: "DOWNTOWN_SHOP",
	},

	// ── KEPLER SUBURBS (WEST & SOUTHWEST) ──
	{
		id: "suburb_house_1",
		label: "744 Retrocausal Terrace",
		district: "KEPLER_SUBURBS",
		x: -162,
		z: 132,
		w: 13,
		d: 11,
		h: 6.4,
		wallColor: 0xd6c7b2,
		roofColor: 0x5c3a21,
		style: "SUBURBAN_HOME",
	},
	{
		id: "suburb_house_2",
		label: "738 Retrocausal Terrace",
		district: "KEPLER_SUBURBS",
		x: -162,
		z: 96,
		w: 13,
		d: 11,
		h: 6.2,
		wallColor: 0xcbd5e1,
		roofColor: 0x3f4e5c,
		style: "SUBURBAN_HOME",
	},
	{
		id: "suburb_house_3",
		label: "740 Retrocausal Terrace",
		district: "KEPLER_SUBURBS",
		x: -134,
		z: 96,
		w: 13,
		d: 11,
		h: 6.5,
		wallColor: 0xd9cbb8,
		roofColor: 0x6b4226,
		style: "SUBURBAN_HOME",
	},
	{
		id: "suburb_house_4",
		label: "746 Retrocausal Terrace",
		district: "KEPLER_SUBURBS",
		x: -162,
		z: 174,
		w: 13,
		d: 11,
		h: 6.4,
		wallColor: 0xc7d2cb,
		roofColor: 0x3d4c41,
		style: "SUBURBAN_HOME",
	},
	{
		id: "suburb_house_5",
		label: "748 Retrocausal Terrace",
		district: "KEPLER_SUBURBS",
		x: -130,
		z: 174,
		w: 13,
		d: 11,
		h: 6.2,
		wallColor: 0xe2d5c4,
		roofColor: 0x5c3d2e,
		style: "SUBURBAN_HOME",
	},
	{
		id: "suburb_house_6",
		label: "750 Retrocausal Terrace",
		district: "KEPLER_SUBURBS",
		x: -98,
		z: 174,
		w: 13,
		d: 11,
		h: 6.0,
		wallColor: 0xd4cdc5,
		roofColor: 0x475569,
		style: "SUBURBAN_HOME",
	},
	{
		id: "suburb_house_7",
		label: "412 Euclid Terrace",
		district: "KEPLER_SUBURBS",
		x: -158,
		z: 52,
		w: 14,
		d: 12,
		h: 6.8,
		wallColor: 0xc9bca9,
		roofColor: 0x4a3b32,
		style: "SUBURBAN_HOME",
	},
	{
		id: "suburb_house_8",
		label: "418 Euclid Terrace",
		district: "KEPLER_SUBURBS",
		x: -158,
		z: 14,
		w: 14,
		d: 12,
		h: 6.5,
		wallColor: 0xd1d5db,
		roofColor: 0x334155,
		style: "SUBURBAN_HOME",
	},
	{
		id: "kepler_diner",
		label: "Kepler Corner Grocer & Diner",
		district: "KEPLER_SUBURBS",
		x: -90,
		z: 52,
		w: 16,
		d: 14,
		h: 8.2,
		wallColor: 0x854d3b,
		roofColor: 0x292524,
		style: "DOWNTOWN_SHOP",
	},
];

/** Dedicated walk-in building footprints included in clearance checks (Peano Hall, Dry Cleaners & Dr. Pawn's Multi-Room House). */
export const WALKIN_LANDMARK_FOOTPRINTS: BuildingFootprint[] = [
	PEANO_HALL_FOOTPRINT,
	{
		id: "perseus_dry_cleaners",
		label: "Perseus Dry Cleaners & Haberdashery",
		district: "DOWNTOWN_PERSEUS",
		x: DRY_CLEANER_POS.x,
		z: DRY_CLEANER_POS.z,
		w: 14.4,
		d: 10.6,
		h: 6.2,
		wallColor: 0x334155,
		roofColor: 0x0f172a,
		style: "DOWNTOWN_SHOP",
		walkableInterior: true,
	},
	{
		id: "dr_pawn_house",
		label: "742 Retrocausal Terrace (Dr. Pawn's Home)",
		district: "KEPLER_SUBURBS",
		x: PAWN_HOUSE_POS.x,
		z: PAWN_HOUSE_POS.z,
		w: 22.0,
		d: 16.0,
		h: 7.4,
		wallColor: 0xd6c7b2,
		roofColor: 0x5c3a21,
		style: "SUBURBAN_HOME",
		walkableInterior: true,
	},
];

/** Multi-avenue road grid connecting Campus, Observatory Ridge, Downtown Perseus, Civic South, and Kepler Suburbs. */
export const CITY_ROADS: RoadSegmentSpec[] = [
	// East-West Avenues
	{
		id: "road_university_ave",
		name: "University Avenue",
		x: 0,
		z: 22,
		w: 360,
		d: 12,
		orientation: "EW",
	},
	{
		id: "road_midtown_crosstown",
		name: "Crosstown Parkway",
		x: 0,
		z: 74,
		w: 360,
		d: 11,
		orientation: "EW",
	},
	{
		id: "road_perseus_blvd",
		name: "Perseus Boulevard",
		x: 0,
		z: 118,
		w: 360,
		d: 12,
		orientation: "EW",
	},
	{
		id: "road_south_ring",
		name: "Andromeda South Ring",
		x: 0,
		z: 158,
		w: 340,
		d: 11,
		orientation: "EW",
	},
	{
		id: "road_observatory_drive",
		name: "Observatory Ridge Drive",
		x: -24,
		z: -66,
		w: 220,
		d: 10,
		orientation: "EW",
	},
	// North-South Avenues
	{
		id: "road_central_causeway",
		name: "Central Campus Causeway",
		x: 0,
		z: 92,
		w: 12,
		d: 146,
		orientation: "NS",
	},
	{
		id: "road_east_campus_blvd",
		name: "East Campus Boulevard",
		x: 72,
		z: 56,
		w: 11,
		d: 226,
		orientation: "NS",
	},
	{
		id: "road_west_campus_way",
		name: "West Campus Way",
		x: -72,
		z: 56,
		w: 11,
		d: 226,
		orientation: "NS",
	},
	{
		id: "road_perseus_commercial",
		name: "Perseus Commercial Avenue",
		x: 118,
		z: 62,
		w: 12,
		d: 214,
		orientation: "NS",
	},
	{
		id: "road_kepler_parkway",
		name: "Kepler Suburban Parkway",
		x: -116,
		z: 62,
		w: 12,
		d: 214,
		orientation: "NS",
	},
];

/**
 * GAMTA Retrocausal Line 1 closed tram loop waypoints.
 * Carefully routed along dedicated outer transit boulevards with generous clearance
 * from Peano Hall and every city building footprint (ZERO building clipping!).
 */
export const TRAM_ROUTE_WAYPOINTS: TramWaypoint2D[] = [
	{ x: 0, z: 32 }, // Peano Quad Station (south of University Ave, 26m south of Peano Hall)
	{ x: 66, z: 32 }, // East Campus Curve
	{ x: 96, z: 68 }, // Midtown East Transitway
	{ x: 114, z: 114 }, // Perseus Downtown Transit Plaza (near Dry Cleaners at 132, 132)
	{ x: 108, z: 152 }, // South Perseus Turn
	{ x: 56, z: 156 }, // East Civic Approach
	{ x: 0, z: 156 }, // Andromeda Civic Center Station
	{ x: -56, z: 156 }, // West Civic Approach
	{ x: -108, z: 152 }, // South Kepler Turn
	{ x: -114, z: 114 }, // Kepler Suburbs Station (near Dr. Pawn's House at -132, 132)
	{ x: -116, z: 54 }, // Kepler Parkway Northbound
	{ x: -106, z: -12 }, // West Campus Botanical Corridor
	{ x: -74, z: -64 }, // North Observatory Terminus (near Observatory Dome at -92, -94)
	{ x: -44, z: -30 }, // West Campus Descent (well west of Peano Hall!)
	{ x: -34, z: 18 }, // Quad West Approach (18m+ clear of Peano Hall!)
];

export const CITY_TRAM_STATIONS: CityTramStationSpec[] = [
	{
		id: "PEANO_QUAD",
		name: "Peano Quad Station",
		shortLabel: "Peano Quad (Campus)",
		district: "CAMPUS",
		x: 0,
		z: 32,
		platformX: 0,
		platformZ: 36.2,
		facingYaw: 0,
		roomTarget: "CAMPUS_QUAD",
		badge: "Campus Hub",
		description:
			"South Campus Quad stop serving Peano Hall, Room 4B, Seminar 204 & the Cafeteria.",
	},
	{
		id: "DOWNTOWN_PERSEUS",
		name: "Perseus Downtown Plaza",
		shortLabel: "Downtown Perseus",
		district: "DOWNTOWN_PERSEUS",
		x: 114,
		z: 114,
		platformX: 118.4,
		platformZ: 118.2,
		facingYaw: Math.PI / 2,
		roomTarget: "DRY_CLEANER",
		badge: "Cleaners & Shops",
		description:
			"Commercial core serving Perseus Dry Cleaners, Andromeda Savings & Vance Legal.",
	},
	{
		id: "CIVIC_SOUTH",
		name: "Andromeda Civic Center",
		shortLabel: "Civic Center",
		district: "CIVIC_SOUTH",
		x: 0,
		z: 156,
		platformX: 0,
		platformZ: 160.5,
		facingYaw: Math.PI,
		roomTarget: "CAMPUS_QUAD",
		badge: "City Hall",
		description:
			"Southern municipal plaza serving City Hall, Public Archive & GAMTA Depot.",
	},
	{
		id: "KEPLER_SUBURBS",
		name: "Kepler Suburbs Station",
		shortLabel: "Kepler Suburbs (Home)",
		district: "KEPLER_SUBURBS",
		x: -114,
		z: 114,
		platformX: -118.4,
		platformZ: 118.2,
		facingYaw: -Math.PI / 2,
		roomTarget: "PAWN_HOUSE",
		badge: "Dr. Pawn Home",
		description:
			"742 Retrocausal Terrace — walk home to change into a spare dress shirt or rest.",
	},
	{
		id: "OBSERVATORY_TERMINUS",
		name: "North Observatory Terminus",
		shortLabel: "North Observatory",
		district: "OBSERVATORY_RIDGE",
		x: -74,
		z: -64,
		platformX: -78.2,
		platformZ: -68.2,
		facingYaw: Math.PI * 0.25,
		roomTarget: "CAMPUS_QUAD",
		badge: "Observatory Ridge",
		description:
			"High-altitude bluff overlooking Greater Andromeda Observatory and Campus.",
	},
];

export const CITY_TRAFFIC_LANES: TrafficLaneSpec[] = [
	{
		id: "car_univ_e",
		axis: "X",
		fixedCoord: 19.2,
		minCoord: -165,
		maxCoord: 165,
		speed: 11.5,
		startCoord: -90,
		color: 0x3b82f6,
	},
	{
		id: "car_univ_w",
		axis: "X",
		fixedCoord: 24.8,
		minCoord: -165,
		maxCoord: 165,
		speed: -10.2,
		startCoord: 110,
		color: 0x94a3b8,
	},
	{
		id: "car_crosstown_e",
		axis: "X",
		fixedCoord: 71.4,
		minCoord: -165,
		maxCoord: 165,
		speed: 12.8,
		startCoord: 12,
		color: 0x10b981,
	},
	{
		id: "car_crosstown_w",
		axis: "X",
		fixedCoord: 76.6,
		minCoord: -165,
		maxCoord: 165,
		speed: -11.8,
		startCoord: -120,
		color: 0xd97706,
	},
	{
		id: "car_perseus_e",
		axis: "X",
		fixedCoord: 115.4,
		minCoord: -165,
		maxCoord: 165,
		speed: 10.6,
		startCoord: -40,
		color: 0xef4444,
	},
	{
		id: "car_perseus_w",
		axis: "X",
		fixedCoord: 120.6,
		minCoord: -165,
		maxCoord: 165,
		speed: -9.8,
		startCoord: 80,
		color: 0x6366f1,
	},
	{
		id: "car_east_blvd_s",
		axis: "Z",
		fixedCoord: 69.5,
		minCoord: -45,
		maxCoord: 155,
		speed: 10.0,
		startCoord: 10,
		color: 0xeab308,
	},
	{
		id: "car_west_way_n",
		axis: "Z",
		fixedCoord: -69.5,
		minCoord: -45,
		maxCoord: 155,
		speed: -10.5,
		startCoord: 120,
		color: 0x14b8a6,
	},
];

/**
 * Pure 2D closed centripetal Catmull-Rom sampler (matches Three.js closed spline behavior)
 * so we can verify tram clearance in pure Node unit tests without WebGL.
 */
export function sampleClosedCatmullRom2D(
	points: TramWaypoint2D[],
	tNormalized: number,
): TramWaypoint2D {
	const n = points.length;
	const wrapped = ((tNormalized % 1) + 1) % 1;
	const scaled = wrapped * n;
	const i1 = Math.floor(scaled) % n;
	const u = scaled - Math.floor(scaled);

	const p0 = points[(i1 - 1 + n) % n];
	const p1 = points[i1];
	const p2 = points[(i1 + 1) % n];
	const p3 = points[(i1 + 2) % n];

	const u2 = u * u;
	const u3 = u2 * u;

	const x =
		0.5 *
		(2 * p1.x +
			(-p0.x + p2.x) * u +
			(2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * u2 +
			(-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * u3);
	const z =
		0.5 *
		(2 * p1.z +
			(-p0.z + p2.z) * u +
			(2 * p0.z - 5 * p1.z + 4 * p2.z - p3.z) * u2 +
			(-p0.z + 3 * p1.z - 3 * p2.z + p3.z) * u3);

	return { x, z };
}

/** Check whether a 2D point (x, z) intrudes inside a building footprint inflated by `margin`. */
export function pointIntersectsBuilding(
	x: number,
	z: number,
	building: BuildingFootprint,
	margin = 0,
): boolean {
	const halfW = building.w * 0.5 + margin;
	const halfD = building.d * 0.5 + margin;
	return (
		x >= building.x - halfW &&
		x <= building.x + halfW &&
		z >= building.z - halfD &&
		z <= building.z + halfD
	);
}

/** Resolve 2D circle-vs-AABB collision against all solid (non-walk-in) city buildings. */
export function resolveCityBuildingCollision(
	x: number,
	z: number,
	radius = 1.4,
): { x: number; z: number; collided: boolean } {
	let outX = Math.max(CITY_WORLD_BOUNDS.minX, Math.min(CITY_WORLD_BOUNDS.maxX, x));
	let outZ = Math.max(CITY_WORLD_BOUNDS.minZ, Math.min(CITY_WORLD_BOUNDS.maxZ, z));
	let collided = false;

	for (const b of CITY_BUILDINGS) {
		if (b.walkableInterior) continue;
		const halfW = b.w * 0.5 + radius;
		const halfD = b.d * 0.5 + radius;
		const dx = outX - b.x;
		const dz = outZ - b.z;
		if (Math.abs(dx) < halfW && Math.abs(dz) < halfD) {
			const overlapX = halfW - Math.abs(dx);
			const overlapZ = halfD - Math.abs(dz);
			if (overlapX < overlapZ) {
				outX += dx >= 0 ? overlapX : -overlapX;
			} else {
				outZ += dz >= 0 ? overlapZ : -overlapZ;
			}
			collided = true;
		}
	}

	return { x: outX, z: outZ, collided };
}

/** Find the normalized parameter t in [0, 1) on the closed tram loop closest to (x, z). */
export function findNearestTramCurveT(
	x: number,
	z: number,
	samples = 240,
): number {
	let bestT = 0;
	let bestDistSq = Number.POSITIVE_INFINITY;
	for (let i = 0; i < samples; i++) {
		const t = i / samples;
		const pt = sampleClosedCatmullRom2D(TRAM_ROUTE_WAYPOINTS, t);
		const dSq = (pt.x - x) ** 2 + (pt.z - z) ** 2;
		if (dSq < bestDistSq) {
			bestDistSq = dSq;
			bestT = t;
		}
	}
	return bestT;
}

/** Interpolate along the shortest arc around the closed tram loop from tStart to tEnd. */
export function interpolateLoopParameter(
	tStart: number,
	tEnd: number,
	alpha: number,
): number {
	let delta = tEnd - tStart;
	if (delta > 0.5) delta -= 1;
	if (delta < -0.5) delta += 1;
	return (((tStart + delta * alpha) % 1) + 1) % 1;
}

/**
 * Returns true if (x, z) lies underneath any roofed building (Peano Hall, Dr. Pawn's Home,
 * Perseus Dry Cleaners, or any city building). Used to prevent rain from ever falling indoors.
 */
export function isPointUnderRoof(x: number, z: number, margin = 0.85): boolean {
	for (const b of WALKIN_LANDMARK_FOOTPRINTS) {
		if (pointIntersectsBuilding(x, z, b, margin)) return true;
	}
	for (const b of CITY_BUILDINGS) {
		if (pointIntersectsBuilding(x, z, b, margin * 0.5)) return true;
	}
	return false;
}

/**
 * Returns the interior ceiling height (meters) if (x, z) is inside a walk-in building,
 * or null when outdoors. Used by the spring-arm camera so it never clips above roofs indoors.
 */
export function getIndoorCeilingHeight(x: number, z: number): number | null {
	if (pointIntersectsBuilding(x, z, PEANO_HALL_FOOTPRINT, 0.25)) {
		return 4.65;
	}
	const cleaners = WALKIN_LANDMARK_FOOTPRINTS[1];
	if (pointIntersectsBuilding(x, z, cleaners, 0.25)) {
		return 4.1;
	}
	const home = WALKIN_LANDMARK_FOOTPRINTS[2];
	if (pointIntersectsBuilding(x, z, home, 0.25)) {
		return 3.85;
	}
	return null;
}

