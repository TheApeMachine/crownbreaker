import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
	DRY_CLEANER_POS,
	PAWN_HOUSE_POS,
	PEANO_HALL_FOOTPRINT,
	getIndoorCeilingHeight,
	isPointUnderRoof,
} from "./cityLayout";
import {
	computeCollisionSafeCameraPos,
	getNextDoorwayWaypoint,
	resolveAcademicCollision,
} from "./worldCollision";

describe("Greater Andromeda collision, roofs, and spring-arm camera", () => {
	it("blocks walking straight through Peano Hall walls while allowing passage through open doorways", () => {
		// North exterior wall of Peano Hall is at z = -7.45
		const hitNorth = resolveAcademicCollision(-10.0, -7.35, 0.42, false);
		assert.equal(hitNorth.collided, true);
		assert.ok(hitNorth.z > -7.0, `Should push south of north wall, got z=${hitNorth.z}`);

		// Divider wall between Room 4B and Seminar 204 at x = -5.0, z = -4.0
		const hitDivider = resolveAcademicCollision(-5.05, -4.0, 0.42, false);
		assert.equal(hitDivider.collided, true);
		assert.ok(hitDivider.x < -5.4, `Should block Room 4B/Seminar divider, got x=${hitDivider.x}`);

		// Open Room 4B doorway at x = -9.4, z = -0.8 must be freely walkable
		const doorway = resolveAcademicCollision(-9.4, -0.8, 0.42, false);
		assert.equal(doorway.collided, false);

		// Open Grand South Portico doorway at x = 0.0, z = 7.55 must be freely walkable
		const portico = resolveAcademicCollision(0.0, 7.55, 0.42, false);
		assert.equal(portico.collided, false);
	});

	it("blocks walking through Dr. Pawn's multi-room house walls and allows entering through the front door", () => {
		// Solid south exterior wall of home
		const hitWall = resolveAcademicCollision(
			PAWN_HOUSE_POS.x,
			PAWN_HOUSE_POS.z + 7.7,
			0.42,
			false,
		);
		assert.equal(hitWall.collided, true);

		// Open front door at local x = 0, z = -7.8
		const frontDoor = resolveAcademicCollision(
			PAWN_HOUSE_POS.x,
			PAWN_HOUSE_POS.z - 7.8,
			0.42,
			false,
		);
		assert.equal(frontDoor.collided, false);

		// Vehicles cannot drive into Dr. Pawn's house or Peano Hall
		const carInPeano = resolveAcademicCollision(0, 0, 2.0, true);
		assert.equal(carInPeano.collided, true);
	});

	it("marks interiors under roof so rain never falls inside Peano Hall, Home, or Dry Cleaners", () => {
		assert.equal(isPointUnderRoof(-10.0, -4.0), true); // Room 4B
		assert.equal(isPointUnderRoof(0.0, 1.4), true); // Faculty Corridor
		assert.equal(isPointUnderRoof(PAWN_HOUSE_POS.x, PAWN_HOUSE_POS.z), true); // Home
		assert.equal(isPointUnderRoof(DRY_CLEANER_POS.x, DRY_CLEANER_POS.z), true); // Cleaners
		assert.equal(isPointUnderRoof(0.0, 22.0), false); // Open University Avenue

		assert.ok((getIndoorCeilingHeight(-10.0, -4.0) ?? 0) > 4.0);
		assert.equal(getIndoorCeilingHeight(0.0, 22.0), null);
	});

	it("pulls third-person camera forward whenever a wall or ceiling would obscure Dr. Pawn", () => {
		// Player stands inside Room 4B near the north wall; camera tries to go behind the north wall (z = -9.5) and above the ceiling (y = 6.2)
		const cam = computeCollisionSafeCameraPos(
			-10.0,
			1.45,
			-5.0,
			-10.0,
			6.2,
			-9.5,
		);
		assert.equal(cam.obstructed, true);
		assert.ok(
			cam.z > -7.3,
			`Camera must stay south of Room 4B north wall (-7.45), got z=${cam.z.toFixed(2)}`,
		);
		assert.ok(
			cam.y <= 4.3,
			`Camera must stay below Peano Hall ceiling (4.65m), got y=${cam.y.toFixed(2)}`,
		);

		// Outdoors in open street: unobstructed camera keeps desired boom position
		const outdoor = computeCollisionSafeCameraPos(0, 1.45, 22, 0, 3.6, 28);
		assert.equal(outdoor.obstructed, false);
		assert.ok(Math.abs(outdoor.z - 28) < 0.05);
	});

	it("routes indoor walk destinations cleanly through doorways", () => {
		const wp = getNextDoorwayWaypoint(-10.0, -4.0, -5.5, 13.5);
		assert.ok(wp !== null);
		assert.ok(wp.z > 0, "Should route south into the corridor first");
		assert.ok(
			PEANO_HALL_FOOTPRINT.w >= 40,
			"Expanded Peano Hall should be at least 40m wide",
		);
	});
});
