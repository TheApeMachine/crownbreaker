import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
	CITY_BUILDINGS,
	CITY_TRAM_STATIONS,
	CITY_WORLD_BOUNDS,
	PEANO_HALL_FOOTPRINT,
	TRAM_ROUTE_WAYPOINTS,
	WALKIN_LANDMARK_FOOTPRINTS,
	findNearestTramCurveT,
	interpolateLoopParameter,
	pointIntersectsBuilding,
	resolveCityBuildingCollision,
	sampleClosedCatmullRom2D,
} from "./cityLayout";

describe("Greater Andromeda open-world cityLayout", () => {
	it("expands the playable world well beyond the original small campus", () => {
		const width = CITY_WORLD_BOUNDS.maxX - CITY_WORLD_BOUNDS.minX;
		const depth = CITY_WORLD_BOUNDS.maxZ - CITY_WORLD_BOUNDS.minZ;
		assert.ok(width >= 400, `Expected city width >= 400m, got ${width}`);
		assert.ok(depth >= 340, `Expected city depth >= 340m, got ${depth}`);
		assert.ok(CITY_BUILDINGS.length >= 20, "Expected rich open-world building density");
	});

	it("keeps the entire GAMTA tram loop strictly clear of Peano Hall and every city building", () => {
		const allFootprints = [...WALKIN_LANDMARK_FOOTPRINTS, ...CITY_BUILDINGS];
		const samples = 600;
		const tramHalfWidthMargin = 2.6;

		for (let i = 0; i < samples; i++) {
			const t = i / samples;
			const pt = sampleClosedCatmullRom2D(TRAM_ROUTE_WAYPOINTS, t);

			assert.ok(
				pt.x > CITY_WORLD_BOUNDS.minX && pt.x < CITY_WORLD_BOUNDS.maxX,
				`Tram point out of X bounds at t=${t}: (${pt.x.toFixed(1)}, ${pt.z.toFixed(1)})`,
			);
			assert.ok(
				pt.z > CITY_WORLD_BOUNDS.minZ && pt.z < CITY_WORLD_BOUNDS.maxZ,
				`Tram point out of Z bounds at t=${t}: (${pt.x.toFixed(1)}, ${pt.z.toFixed(1)})`,
			);

			for (const b of allFootprints) {
				const hits = pointIntersectsBuilding(
					pt.x,
					pt.z,
					b,
					tramHalfWidthMargin,
				);
				assert.equal(
					hits,
					false,
					`Tram clips building "${b.label}" at t=${t.toFixed(3)} (${pt.x.toFixed(1)}, ${pt.z.toFixed(1)})`,
				);
			}
		}
	});

	it("places every tram station near the track and outside Peano Hall", () => {
		for (const st of CITY_TRAM_STATIONS) {
			const nearestT = findNearestTramCurveT(st.x, st.z, 300);
			const trackPt = sampleClosedCatmullRom2D(TRAM_ROUTE_WAYPOINTS, nearestT);
			const dist = Math.hypot(trackPt.x - st.x, trackPt.z - st.z);
			assert.ok(
				dist < 3.0,
				`Station ${st.id} is ${dist.toFixed(1)}m away from the tram track`,
			);
			assert.equal(
				pointIntersectsBuilding(st.platformX, st.platformZ, PEANO_HALL_FOOTPRINT, 2),
				false,
				`Station ${st.id} platform overlaps Peano Hall`,
			);
		}
	});

	it("pushes player/car coordinates cleanly out of solid city buildings", () => {
		const bank = CITY_BUILDINGS.find((b) => b.id === "andromeda_bank");
		assert.ok(bank);
		const res = resolveCityBuildingCollision(bank.x + 1, bank.z + 1, 1.5);
		assert.equal(res.collided, true);
		assert.equal(pointIntersectsBuilding(res.x, res.z, bank, 1.49), false);
	});

	it("interpolates loop parameters along the shortest arc across the 0/1 wrap seam", () => {
		const mid = interpolateLoopParameter(0.95, 0.05, 0.5);
		assert.ok(mid < 0.01 || mid > 0.99, `Expected midpoint near 0.0, got ${mid}`);
	});
});
