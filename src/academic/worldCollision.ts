import {
	CITY_BUILDINGS,
	CITY_WORLD_BOUNDS,
	DRY_CLEANER_POS,
	PAWN_HOUSE_POS,
	PEANO_HALL_FOOTPRINT,
	WALKIN_LANDMARK_FOOTPRINTS,
	getIndoorCeilingHeight,
	pointIntersectsBuilding,
} from "./cityLayout";

export interface WorldBoxCollider {
	id: string;
	minX: number;
	maxX: number;
	minY: number;
	maxY: number;
	minZ: number;
	maxZ: number;
	/** Blocks third-person camera rays (walls, partitions, solid buildings) */
	blocksCamera: boolean;
	/** Blocks character/vehicle movement */
	blocksMovement: boolean;
}

function makeWallBox(
	id: string,
	cx: number,
	cy: number,
	cz: number,
	w: number,
	h: number,
	d: number,
	blocksCamera = true,
	blocksMovement = true,
): WorldBoxCollider {
	return {
		id,
		minX: cx - w * 0.5,
		maxX: cx + w * 0.5,
		minY: cy - h * 0.5,
		maxY: cy + h * 0.5,
		minZ: cz - d * 0.5,
		maxZ: cz + d * 0.5,
		blocksCamera,
		blocksMovement,
	};
}

/**
 * Complete physical wall, partition, and furniture colliders for:
 * 1. Expanded Peano Hall (Room 4B, Seminar 204, Cafeteria, Corridor, West Library Wing,
 *    East Faculty Lounge, South Commons Atrium — with crisp open doorways)
 * 2. Dr. Pawn's Multi-Room Residence at 742 Retrocausal Terrace (22m × 16m:
 *    Entry Foyer, Living Room, Kitchen/Dining, Master Bedroom, Bath/Study)
 * 3. Perseus Dry Cleaners & Haberdashery (Downtown)
 * 4. Major Campus Props & all 30+ Solid City Buildings
 */
export const ACADEMIC_WALL_COLLIDERS: WorldBoxCollider[] = (() => {
	const list: WorldBoxCollider[] = [];

	// ── 1. PEANO HALL (X = -21.2..+22.4, Z = -7.5..+7.6) ──
	// Outer North Wall
	list.push(makeWallBox("peano_north", 0.6, 2.4, -7.45, 43.8, 4.9, 0.38));
	// Outer West Wall (West Library Wing)
	list.push(makeWallBox("peano_west_outer", -21.2, 2.4, 0.05, 0.38, 4.9, 15.2));
	// Outer East Wall (East Faculty Lounge Wing)
	list.push(makeWallBox("peano_east_outer", 22.4, 2.4, 0.05, 0.38, 4.9, 15.2));

	// South Facade of Peano Hall (Z = +7.55) with wide grand entrance doorway at X = [-3.0 .. +3.0]
	list.push(makeWallBox("peano_south_west", -12.1, 2.4, 7.55, 18.2, 4.9, 0.38));
	list.push(makeWallBox("peano_south_east", 12.7, 2.4, 7.55, 19.4, 4.9, 0.38));

	// Inner West Wall separating Room 4B / Corridor from West Math Library (X = -14.8)
	// Open archway into West Library at Z = [0.2 .. 3.0]
	list.push(makeWallBox("peano_west_inner_n", -14.8, 2.4, -3.7, 0.3, 4.8, 7.5));
	list.push(makeWallBox("peano_west_inner_s", -14.8, 2.4, 5.25, 0.3, 4.8, 4.5));

	// Inner East Wall separating Cafeteria / Corridor from East Faculty Lounge (X = +16.4)
	// Open archway into East Faculty Lounge at Z = [0.2 .. 3.0]
	list.push(makeWallBox("peano_east_inner_n", 16.4, 2.4, -3.7, 0.3, 4.8, 7.5));
	list.push(makeWallBox("peano_east_inner_s", 16.4, 2.4, 5.25, 0.3, 4.8, 4.5));

	// North Room Dividers: Room 4B | Seminar 204 | Cafeteria
	list.push(makeWallBox("peano_div_4b_sem", -5.0, 2.4, -4.15, 0.3, 4.8, 6.6));
	list.push(makeWallBox("peano_div_sem_caf", 5.2, 2.4, -4.15, 0.3, 4.8, 6.6));

	// Corridor North Partition Wall (Z = -0.8) with 3 wide open doorways:
	//   Room 4B door: X = [-11.5 .. -7.3]
	//   Seminar 204 door: X = [-2.7 .. +2.9]
	//   Cafeteria door: X = [+7.5 .. +13.9]
	list.push(makeWallBox("peano_corr_w1", -13.1, 2.2, -0.8, 3.2, 4.4, 0.28));
	list.push(makeWallBox("peano_corr_w2", -5.0, 2.2, -0.8, 4.6, 4.4, 0.28));
	list.push(makeWallBox("peano_corr_w3", 5.2, 2.2, -0.8, 4.6, 4.4, 0.28));
	list.push(makeWallBox("peano_corr_w4", 15.1, 2.2, -0.8, 2.4, 4.4, 0.28));

	// Peano Hall Interior Furniture Colliders (block movement, low height so camera passes above)
	list.push(makeWallBox("room4b_desk", -10.2, 0.45, -5.6, 2.5, 0.9, 1.35, false, true));
	list.push(makeWallBox("room4b_bookshelf", -13.8, 1.1, -6.6, 1.8, 2.2, 0.9, false, true));
	list.push(makeWallBox("seminar_table", 0.0, 0.42, -4.0, 4.8, 0.85, 2.0, false, true));
	list.push(makeWallBox("cafeteria_counter", 11.4, 0.55, -5.75, 6.2, 1.1, 1.25, false, true));
	list.push(makeWallBox("west_lib_table", -18.0, 0.42, -2.5, 2.4, 0.85, 4.2, false, true));
	list.push(makeWallBox("east_lounge_table", 19.4, 0.42, -2.2, 2.2, 0.85, 3.6, false, true));

	// Campus Quad Obelisk & Rook's parked sedan
	list.push(makeWallBox("campus_obelisk", 6.5, 1.2, 13.5, 1.9, 2.4, 1.9, false, true));
	list.push(makeWallBox("rook_parked_car", -10.0, 0.75, 14.2, 2.2, 1.5, 4.8, false, true));

	// ── 2. DR. PAWN'S MULTI-ROOM HOME — 742 RETROCAUSAL TERRACE ──
	// Local footprint X = [-10.8 .. +10.8] (21.6m), Z = [-7.8 .. +7.8] (15.6m)
	// Front door faces North (toward Perseus Blvd) at local X = [-1.4 .. +1.4], Z = -7.8
	const hx = PAWN_HOUSE_POS.x;
	const hz = PAWN_HOUSE_POS.z;

	// Outer Walls
	list.push(makeWallBox("home_south", hx, 2.0, hz + 7.8, 21.6, 4.0, 0.36));
	list.push(makeWallBox("home_west", hx - 10.8, 2.0, hz, 0.36, 4.0, 15.6));
	list.push(makeWallBox("home_east", hx + 10.8, 2.0, hz, 0.36, 4.0, 15.6));
	list.push(makeWallBox("home_north_w", hx - 6.1, 2.0, hz - 7.8, 9.4, 4.0, 0.36));
	list.push(makeWallBox("home_north_e", hx + 6.1, 2.0, hz - 7.8, 9.4, 4.0, 0.36));

	// Interior Room Partitions (creating 5 real rooms with wide doorways!)
	// Central Hallway East-West Partition (local Z = +0.4) separating North (Living Room / Foyer / Kitchen)
	// from South (Master Bedroom / Home Study & Bathroom), with wide doorways at X = -3.8 and X = +3.8
	list.push(makeWallBox("home_div_ew_w", hx - 8.2, 1.9, hz + 0.4, 5.2, 3.8, 0.24));
	list.push(makeWallBox("home_div_ew_mid", hx, 1.9, hz + 0.4, 4.2, 3.8, 0.24));
	list.push(makeWallBox("home_div_ew_e", hx + 8.2, 1.9, hz + 0.4, 5.2, 3.8, 0.24));

	// North-West Living Room / Foyer divider (local X = -2.4, Z = -7.8..-3.2, open archway Z = -3.2..+0.4)
	list.push(makeWallBox("home_div_liv_foyer", hx - 2.4, 1.9, hz - 5.5, 0.24, 3.8, 4.4));
	// North-East Kitchen / Foyer divider (local X = +2.4, Z = -7.8..-3.2, open archway Z = -3.2..+0.4)
	list.push(makeWallBox("home_div_kit_foyer", hx + 2.4, 1.9, hz - 5.5, 0.24, 3.8, 4.4));
	// South Master Bedroom / Bath & Study divider (local X = +1.8, Z = +0.4..+7.8, open doorway Z = +1.2..+3.4)
	list.push(makeWallBox("home_div_bed_bath", hx + 1.8, 1.9, hz + 5.6, 0.24, 3.8, 4.4));

	// Home Furniture Colliders (low height, blocks movement)
	list.push(makeWallBox("home_bed_col", hx - 6.8, 0.45, hz + 5.2, 2.3, 0.9, 2.5, false, true));
	list.push(makeWallBox("home_wardrobe_col", hx - 9.4, 1.15, hz + 2.2, 1.2, 2.3, 2.0, false, true));
	list.push(makeWallBox("home_sofa_col", hx - 7.4, 0.45, hz - 3.6, 3.4, 0.9, 1.2, false, true));
	list.push(makeWallBox("home_kitchen_counter", hx + 9.4, 0.5, hz - 3.6, 1.3, 1.0, 6.0, false, true));
	list.push(makeWallBox("home_dining_table", hx + 5.8, 0.42, hz - 4.4, 2.2, 0.85, 1.5, false, true));
	list.push(makeWallBox("home_tub_col", hx + 8.6, 0.4, hz + 5.8, 2.4, 0.8, 1.2, false, true));

	// ── 3. PERSEUS DRY CLEANERS & HABERDASHERY (Downtown) ──
	// Local footprint X = [-6.8 .. +6.8], Z = [-4.8 .. +4.8], open entrance on North (local X = [-2.0 .. +2.0], Z = -4.8)
	const cx = DRY_CLEANER_POS.x;
	const cz = DRY_CLEANER_POS.z;
	list.push(makeWallBox("cleaner_south", cx, 2.1, cz + 4.8, 13.6, 4.2, 0.34));
	list.push(makeWallBox("cleaner_west", cx - 6.8, 2.1, cz, 0.34, 4.2, 9.6));
	list.push(makeWallBox("cleaner_east", cx + 6.8, 2.1, cz, 0.34, 4.2, 9.6));
	list.push(makeWallBox("cleaner_north_w", cx - 4.4, 2.1, cz - 4.8, 4.8, 4.2, 0.34));
	list.push(makeWallBox("cleaner_north_e", cx + 4.4, 2.1, cz - 4.8, 4.8, 4.2, 0.34));
	list.push(makeWallBox("cleaner_counter_col", cx, 0.55, cz + 1.4, 6.4, 1.1, 1.15, false, true));

	// ── 4. ALL SOLID CITY BUILDINGS ──
	for (const b of CITY_BUILDINGS) {
		if (b.walkableInterior) continue;
		list.push(makeWallBox(`bldg_${b.id}`, b.x, b.h * 0.5, b.z, b.w, b.h, b.d, true, true));
	}

	return list;
})();

/**
 * Resolves 2D circle-vs-AABB sliding collision against all walls, partitions, furniture,
 * and city buildings across Greater Andromeda. Vehicles cannot drive into walk-in interiors.
 */
export function resolveAcademicCollision(
	x: number,
	z: number,
	radius = 0.42,
	isVehicle = false,
): { x: number; z: number; collided: boolean } {
	let outX = Math.max(CITY_WORLD_BOUNDS.minX, Math.min(CITY_WORLD_BOUNDS.maxX, x));
	let outZ = Math.max(CITY_WORLD_BOUNDS.minZ, Math.min(CITY_WORLD_BOUNDS.maxZ, z));
	let collided = outX !== x || outZ !== z;

	// Run 3 passes for crisp corner sliding without snagging or tunneling
	for (let pass = 0; pass < 3; pass++) {
		let passHit = false;

		if (isVehicle) {
			// Vehicles stay outside walk-in buildings
			for (const b of WALKIN_LANDMARK_FOOTPRINTS) {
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
					passHit = true;
				}
			}
		}

		for (const box of ACADEMIC_WALL_COLLIDERS) {
			if (!box.blocksMovement) continue;
			const closestX = Math.max(box.minX, Math.min(outX, box.maxX));
			const closestZ = Math.max(box.minZ, Math.min(outZ, box.maxZ));
			const dx = outX - closestX;
			const dz = outZ - closestZ;
			const distSq = dx * dx + dz * dz;

			if (distSq < radius * radius) {
				if (distSq > 1e-8) {
					const dist = Math.sqrt(distSq);
					const push = radius - dist;
					outX += (dx / dist) * push;
					outZ += (dz / dist) * push;
				} else {
					// Center lies strictly inside box — push out via minimum penetration axis
					const penLeft = outX - box.minX;
					const penRight = box.maxX - outX;
					const penTop = outZ - box.minZ;
					const penBottom = box.maxZ - outZ;
					const minPen = Math.min(penLeft, penRight, penTop, penBottom);
					if (minPen === penLeft) outX = box.minX - radius;
					else if (minPen === penRight) outX = box.maxX + radius;
					else if (minPen === penTop) outZ = box.minZ - radius;
					else outZ = box.maxZ + radius;
				}
				collided = true;
				passHit = true;
			}
		}

		if (!passHit) break;
	}

	return { x: outX, z: outZ, collided };
}

/**
 * Ray-vs-AABB slab intersection in 3D returning earliest t in [0, 1] or null.
 */
function intersectSegmentAABB(
	ox: number,
	oy: number,
	oz: number,
	dx: number,
	dy: number,
	dz: number,
	box: WorldBoxCollider,
	pad = 0.22,
): number | null {
	let tMin = 0;
	let tMax = 1;

	const checkAxis = (
		o: number,
		d: number,
		minB: number,
		maxB: number,
	): boolean => {
		const bMin = minB - pad;
		const bMax = maxB + pad;
		if (Math.abs(d) < 1e-7) {
			return o >= bMin && o <= bMax;
		}
		let t1 = (bMin - o) / d;
		let t2 = (bMax - o) / d;
		if (t1 > t2) {
			const tmp = t1;
			t1 = t2;
			t2 = tmp;
		}
		tMin = Math.max(tMin, t1);
		tMax = Math.min(tMax, t2);
		return tMin <= tMax;
	};

	if (!checkAxis(ox, dx, box.minX, box.maxX)) return null;
	if (!checkAxis(oy, dy, box.minY, box.maxY)) return null;
	if (!checkAxis(oz, dz, box.minZ, box.maxZ)) return null;
	return tMin;
}

/**
 * Spring-arm collision-safe 3rd-person camera resolver.
 * Casts a segment from the player's shoulder/head pivot toward the desired camera position
 * against all walls, solid buildings, and indoor ceilings so nothing ever obscures Dr. Pawn!
 */
export function computeCollisionSafeCameraPos(
	pivotX: number,
	pivotY: number,
	pivotZ: number,
	desiredX: number,
	desiredY: number,
	desiredZ: number,
	minDistance = 1.05,
): { x: number; y: number; z: number; obstructed: boolean } {
	let targetY = Math.max(0.55, desiredY);

	// Keep indoor camera strictly below the interior ceiling so roof geometry never blocks view
	const ceilingH = getIndoorCeilingHeight(pivotX, pivotZ);
	if (ceilingH !== null) {
		targetY = Math.min(targetY, ceilingH - 0.45);
	}

	const dx = desiredX - pivotX;
	const dy = targetY - pivotY;
	const dz = desiredZ - pivotZ;
	const fullLen = Math.hypot(dx, dy, dz);
	if (fullLen < 0.01) {
		return { x: desiredX, y: targetY, z: desiredZ, obstructed: false };
	}

	// Compute perpendicular horizontal whisker vector so camera near-plane edges never clip doorway jambs
	const horizLen = Math.hypot(dx, dz);
	const perpX = horizLen > 0.01 ? -dz / horizLen : 1;
	const perpZ = horizLen > 0.01 ? dx / horizLen : 0;
	const whiskerOffsets: [number, number, number][] = [
		[0, 0, 0],
		[perpX * 0.42, 0, perpZ * 0.42],
		[-perpX * 0.42, 0, -perpZ * 0.42],
	];

	let bestT = 1.0;
	let obstructed = false;

	for (const box of ACADEMIC_WALL_COLLIDERS) {
		if (!box.blocksCamera) continue;
		const segMinX = Math.min(pivotX, desiredX) - 0.85;
		const segMaxX = Math.max(pivotX, desiredX) + 0.85;
		const segMinZ = Math.min(pivotZ, desiredZ) - 0.85;
		const segMaxZ = Math.max(pivotZ, desiredZ) + 0.85;
		if (
			box.maxX < segMinX ||
			box.minX > segMaxX ||
			box.maxZ < segMinZ ||
			box.minZ > segMaxZ
		) {
			continue;
		}

		for (const [ox, oy, oz] of whiskerOffsets) {
			const hitT = intersectSegmentAABB(
				pivotX + ox * 0.25,
				pivotY + oy,
				pivotZ + oz * 0.25,
				dx + ox * 0.75,
				dy,
				dz + oz * 0.75,
				box,
				0.3,
			);
			if (hitT !== null && hitT > 0.02 && hitT < bestT) {
				bestT = hitT;
				obstructed = true;
			}
		}
	}

	const safeDist = Math.max(minDistance, bestT * fullLen - (obstructed ? 0.2 : 0));
	const scale = Math.min(1, safeDist / fullLen);

	return {
		x: pivotX + dx * scale,
		y: Math.max(0.55, pivotY + dy * scale),
		z: pivotZ + dz * scale,
		obstructed,
	};
}

/**
 * Returns true if the player is currently inside Peano Hall's north wing rooms
 * (Room 4B, Seminar 204, or Cafeteria) and needs to pass through the corridor doorway first.
 */
export function getNextDoorwayWaypoint(
	fromX: number,
	fromZ: number,
	toX: number,
	toZ: number,
): { x: number; z: number } | null {
	const inPeano = pointIntersectsBuilding(fromX, fromZ, PEANO_HALL_FOOTPRINT, 0.2);
	if (!inPeano) return null;

	// If currently inside a north room (z < -1.1) and destination is in another room or outside (z > -0.5 or different room X)
	if (fromZ < -1.1) {
		const sameNorthRoom =
			toZ < -1.1 &&
			((fromX < -5.0 && toX < -5.0) ||
				(fromX >= -5.0 && fromX <= 5.2 && toX >= -5.0 && toX <= 5.2) ||
				(fromX > 5.2 && toX > 5.2));
		if (!sameNorthRoom) {
			if (fromX < -5.0) return { x: -9.4, z: 1.2 }; // Exit Room 4B doorway
			if (fromX <= 5.2) return { x: 0.0, z: 1.2 }; // Exit Seminar 204 doorway
			return { x: 10.6, z: 1.2 }; // Exit Cafeteria doorway
		}
	}

	// If in Corridor/Atrium and heading strictly outside Peano Hall (z > 8.2)
	if (fromZ <= 7.2 && toZ > 8.2 && Math.abs(fromX) > 2.6) {
		return { x: 0.0, z: 5.8 }; // Align with grand south portico doors
	}

	return null;
}
