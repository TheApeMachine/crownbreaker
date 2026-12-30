import * as THREE from "three";
import { DRY_CLEANER_POS, PAWN_HOUSE_POS } from "../academic/cityLayout";
import {
	getSharedAwningTexture,
	getSharedBrickTexture,
	getSharedInteriorPlasterTexture,
	getSharedKitchenTileTexture,
	getSharedLimestoneTexture,
	getSharedSlateRoofTexture,
} from "./academicArchitectureTextures";

export interface ExpandedPeanoArchitectureOptions {
	rootGroup: THREE.Group;
	floorMat: THREE.Material;
	wallMat: THREE.Material;
	wainscotMat: THREE.Material;
	limestoneMat: THREE.Material;
	brassMat: THREE.Material;
	deskWoodMat: THREE.Material;
	persianRugTex: THREE.CanvasTexture;
	addWallSegment: (
		w: number,
		h: number,
		d: number,
		x: number,
		y: number,
		z: number,
	) => THREE.Group;
	registerShatterable: (obj: THREE.Object3D) => void;
}

/**
 * Expands Peano Hall into a grand 44m × 15.6m Georgian brick university hall with:
 * - Full pitched slate roof + limestone parapet + illuminated brass clocktower cupola
 * - Coffered interior ceiling at y = 4.65m with warm hanging brass chandeliers & ceiling lamps
 * - West Mathematics Library Wing (x = -21.2..-14.8) & East Faculty Lounge (x = +16.4..+22.4)
 * - Expanded South Commons Atrium (z = +4.2..+7.6) & stately Georgian Entrance Portico
 */
export function buildExpandedPeanoHallArchitecture(
	opts: ExpandedPeanoArchitectureOptions,
): void {
	const {
		rootGroup,
		floorMat,
		wainscotMat,
		brassMat,
		deskWoodMat,
		persianRugTex,
		addWallSegment,
		registerShatterable,
	} = opts;

	const brickTex = getSharedBrickTexture();
	const limestoneTex = getSharedLimestoneTexture();
	const slateTex = getSharedSlateRoofTexture();
	const plasterTex = getSharedInteriorPlasterTexture();

	const brickMat = new THREE.MeshStandardMaterial({
		map: brickTex,
		roughness: 0.82,
		metalness: 0.04,
	});
	const stoneMat = new THREE.MeshStandardMaterial({
		map: limestoneTex,
		roughness: 0.65,
		metalness: 0.06,
	});
	const slateMat = new THREE.MeshStandardMaterial({
		map: slateTex,
		roughness: 0.62,
		metalness: 0.14,
	});
	const ceilingMat = new THREE.MeshStandardMaterial({
		map: plasterTex,
		color: 0xe7dfd0,
		roughness: 0.86,
	});
	const leatherMat = new THREE.MeshStandardMaterial({
		color: 0x5c2618,
		roughness: 0.55,
		metalness: 0.08,
	});
	const lampShadeMat = new THREE.MeshStandardMaterial({
		color: 0xfef3c7,
		emissive: 0xfbbf24,
		emissiveIntensity: 0.9,
		roughness: 0.3,
	});
	const windowFrameMat = new THREE.MeshStandardMaterial({
		color: 0xe2ddd2,
		roughness: 0.5,
	});
	const windowGlassMat = new THREE.MeshStandardMaterial({
		color: 0x93c5fd,
		emissive: 0x3b82f6,
		emissiveIntensity: 0.28,
		roughness: 0.18,
		metalness: 0.35,
	});

	// 1. Expanded Flooring: West Library Wing, East Lounge Wing, and South Grand Atrium
	const westWingFloor = new THREE.Mesh(
		new THREE.BoxGeometry(6.6, 0.024, 15.2),
		floorMat,
	);
	westWingFloor.position.set(-18.0, 0.002, 0.05);
	westWingFloor.receiveShadow = true;
	rootGroup.add(westWingFloor);

	const eastWingFloor = new THREE.Mesh(
		new THREE.BoxGeometry(6.2, 0.024, 15.2),
		floorMat,
	);
	eastWingFloor.position.set(19.4, 0.002, 0.05);
	eastWingFloor.receiveShadow = true;
	rootGroup.add(eastWingFloor);

	const atriumFloor = new THREE.Mesh(
		new THREE.BoxGeometry(31.8, 0.024, 4.0),
		stoneMat,
	);
	atriumFloor.position.set(0.8, 0.004, 5.7);
	atriumFloor.receiveShadow = true;
	rootGroup.add(atriumFloor);

	// Classical Marble & Brass Compass Medallion in the South Grand Atrium
	const compassDisc = new THREE.Mesh(
		new THREE.CylinderGeometry(1.75, 1.75, 0.02, 32),
		new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.32, metalness: 0.2 }),
	);
	compassDisc.position.set(0.0, 0.014, 5.5);
	const compassRing = new THREE.Mesh(
		new THREE.TorusGeometry(1.72, 0.045, 8, 48),
		brassMat,
	);
	compassRing.rotation.x = Math.PI / 2;
	compassRing.position.set(0.0, 0.026, 5.5);
	rootGroup.add(compassDisc, compassRing);

	// 2. Expanded Perimeter Walls (matching ACADEMIC_WALL_COLLIDERS exactly!)
	// North Wall extensions for West Library & East Lounge
	addWallSegment(6.6, 4.8, 0.32, -18.0, 2.4, -7.45);
	addWallSegment(6.2, 4.8, 0.32, 19.4, 2.4, -7.45);
	// Outer West Wall (x = -21.2) & Outer East Wall (x = +22.4)
	addWallSegment(0.34, 4.8, 15.2, -21.2, 2.4, 0.05);
	addWallSegment(0.34, 4.8, 15.2, 22.4, 2.4, 0.05);
	// South Facade at z = +7.55 with grand 6m-wide entrance at x = [-3.0 .. +3.0]
	addWallSegment(18.2, 4.8, 0.34, -12.1, 2.4, 7.55);
	addWallSegment(19.4, 4.8, 0.34, 12.7, 2.4, 7.55);
	// Lintel over grand entrance doorway
	const doorLintel = new THREE.Mesh(
		new THREE.BoxGeometry(6.4, 1.15, 0.42),
		stoneMat,
	);
	doorLintel.position.set(0, 4.22, 7.55);
	rootGroup.add(doorLintel);

	// 3. Exterior Georgian Brick Veneer Cladding & Tall Arched Mullioned Windows
	const facadeGroup = new THREE.Group();
	const brickNorth = new THREE.Mesh(new THREE.BoxGeometry(44.2, 5.0, 0.16), brickMat);
	brickNorth.position.set(0.6, 2.5, -7.68);
	const brickWest = new THREE.Mesh(new THREE.BoxGeometry(0.16, 5.0, 15.6), brickMat);
	brickWest.position.set(-21.45, 2.5, 0.05);
	const brickEast = new THREE.Mesh(new THREE.BoxGeometry(0.16, 5.0, 15.6), brickMat);
	brickEast.position.set(22.65, 2.5, 0.05);
	const brickSouthW = new THREE.Mesh(new THREE.BoxGeometry(18.4, 5.0, 0.16), brickMat);
	brickSouthW.position.set(-12.2, 2.5, 7.78);
	const brickSouthE = new THREE.Mesh(new THREE.BoxGeometry(19.6, 5.0, 0.16), brickMat);
	brickSouthE.position.set(12.8, 2.5, 7.78);
	facadeGroup.add(brickNorth, brickWest, brickEast, brickSouthW, brickSouthE);

	// Limestone Corner Quoins & Base Water-Table Plinth
	for (const [qx, qz] of [
		[-21.45, -7.68],
		[22.65, -7.68],
		[-21.45, 7.78],
		[22.65, 7.78],
	]) {
		const quoin = new THREE.Mesh(new THREE.BoxGeometry(0.7, 5.1, 0.7), stoneMat);
		quoin.position.set(qx, 2.55, qz);
		facadeGroup.add(quoin);
	}

	// Tall Mullioned Georgian Exterior Windows along the South & North Facades
	const windowXs = [-18.0, -13.2, -8.4, 8.4, 13.6, 18.8];
	for (const wx of windowXs) {
		for (const wz of [7.88, -7.78]) {
			const wFrame = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.8, 0.14), windowFrameMat);
			wFrame.position.set(wx, 2.55, wz);
			const wPane = new THREE.Mesh(new THREE.BoxGeometry(1.82, 2.52, 0.16), windowGlassMat);
			wPane.position.set(wx, 2.55, wz);
			const wSill = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.18, 0.34), stoneMat);
			wSill.position.set(wx, 1.1, wz);
			const wLintel = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.24, 0.28), stoneMat);
			wLintel.position.set(wx, 4.04, wz);
			facadeGroup.add(wFrame, wPane, wSill, wLintel);
		}
	}
	rootGroup.add(facadeGroup);
	registerShatterable(facadeGroup);

	// 4. REAL ARCHITECTURAL ROOF & COFFERED INTERIOR CEILING (Blocks Rain & Grounds Exterior Silhouette!)
	const roofGroup = new THREE.Group();
	// Interior Coffered Ceiling Plane (y = 4.72)
	const ceilingSlab = new THREE.Mesh(
		new THREE.BoxGeometry(44.2, 0.24, 15.8),
		ceilingMat,
	);
	ceilingSlab.position.set(0.6, 4.78, 0.05);
	roofGroup.add(ceilingSlab);

	// Exposed Dark Oak Ceiling Beams across the Atrium & Hallways
	for (let bx = -18; bx <= 20; bx += 6.2) {
		const beam = new THREE.Mesh(
			new THREE.BoxGeometry(0.28, 0.24, 15.2),
			wainscotMat,
		);
		beam.position.set(bx, 4.58, 0.05);
		roofGroup.add(beam);
	}

	// Exterior Stone Cornice & Parapet Band
	const cornice = new THREE.Mesh(
		new THREE.BoxGeometry(45.2, 0.45, 16.6),
		stoneMat,
	);
	cornice.position.set(0.6, 5.05, 0.05);
	roofGroup.add(cornice);

	// Pitched Mansard / Hipped Slate Roof
	const mansardLower = new THREE.Mesh(
		new THREE.CylinderGeometry(11.0, 15.5, 3.2, 4),
		slateMat,
	);
	mansardLower.rotation.y = Math.PI / 4;
	mansardLower.scale.set(2.05, 1, 0.78);
	mansardLower.position.set(0.6, 6.85, 0.05);
	roofGroup.add(mansardLower);

	const roofRidgeCap = new THREE.Mesh(
		new THREE.BoxGeometry(31.0, 0.3, 6.6),
		stoneMat,
	);
	roofRidgeCap.position.set(0.6, 8.5, 0.05);
	roofGroup.add(roofRidgeCap);

	// Illuminated Georgian Brass Clocktower Cupola crowning Peano Hall
	const cupolaBase = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.2, 4.4), stoneMat);
	cupolaBase.position.set(0.6, 9.6, 0.05);
	const cupolaDrum = new THREE.Mesh(
		new THREE.CylinderGeometry(1.5, 1.65, 1.6, 16),
		stoneMat,
	);
	cupolaDrum.position.set(0.6, 11.4, 0.05);
	const cupolaDome = new THREE.Mesh(
		new THREE.SphereGeometry(1.55, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
		brassMat,
	);
	cupolaDome.position.set(0.6, 12.15, 0.05);
	const cupolaSpire = new THREE.Mesh(
		new THREE.ConeGeometry(0.16, 1.9, 10),
		brassMat,
	);
	cupolaSpire.position.set(0.6, 14.4, 0.05);
	// Glowing Clock Face on South side of Cupola
	const clockFace = new THREE.Mesh(
		new THREE.CylinderGeometry(0.82, 0.82, 0.14, 24),
		lampShadeMat,
	);
	clockFace.rotation.x = Math.PI / 2;
	clockFace.position.set(0.6, 9.7, 2.24);
	roofGroup.add(cupolaBase, cupolaDrum, cupolaDome, cupolaSpire, clockFace);

	// Warm Hanging Brass Chandeliers in Atrium, Corridor, West Library & East Lounge
	for (const [lx, lz] of [
		[-18.0, -1.5],
		[-10.0, 2.2],
		[0.0, 5.2],
		[10.8, 2.2],
		[19.4, -1.5],
	]) {
		const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.95, 8), brassMat);
		stem.position.set(lx, 4.18, lz);
		const ring = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.035, 8, 20), brassMat);
		ring.rotation.x = Math.PI / 2;
		ring.position.set(lx, 3.72, lz);
		const globe = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 10), lampShadeMat);
		globe.position.set(lx, 3.65, lz);
		roofGroup.add(stem, ring, globe);
	}
	rootGroup.add(roofGroup);
	registerShatterable(roofGroup);

	// 5. Grand Georgian Portico Pillars, Pediment & Warm Entrance Lanterns (South Entrance at Z = 7.6..10.2)
	const grandPortico = new THREE.Group();
	grandPortico.position.set(0, 0, 8.1);
	const steps1 = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.16, 3.2), stoneMat);
	steps1.position.set(0, 0.08, 0.7);
	steps1.receiveShadow = true;
	const steps2 = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.14, 2.2), stoneMat);
	steps2.position.set(0, 0.22, 0.25);
	grandPortico.add(steps1, steps2);

	for (const px of [-3.4, -1.8, 1.8, 3.4]) {
		const colBase = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.35, 0.64), stoneMat);
		colBase.position.set(px, 0.42, 1.15);
		const colShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 4.3, 18), stoneMat);
		colShaft.position.set(px, 2.65, 1.15);
		colShaft.castShadow = true;
		const colCap = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.26, 0.68), stoneMat);
		colCap.position.set(px, 4.82, 1.15);
		grandPortico.add(colBase, colShaft, colCap);
	}
	const porticoEntablature = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.72, 2.6), stoneMat);
	porticoEntablature.position.set(0, 5.25, 0.45);
	const porticoTriangle = new THREE.Mesh(
		new THREE.ConeGeometry(4.5, 1.5, 3),
		stoneMat,
	);
	porticoTriangle.scale.set(1.15, 1, 0.48);
	porticoTriangle.position.set(0, 6.28, 0.45);
	grandPortico.add(porticoEntablature, porticoTriangle);

	// Warm Entry Portico Wall Lanterns
	for (const side of [-1, 1]) {
		const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.38, 0.24), lampShadeMat);
		lantern.position.set(side * 3.3, 2.75, -0.3);
		grandPortico.add(lantern);
	}
	const porticoLight = new THREE.PointLight(0xfde68a, 4.2, 20);
	porticoLight.position.set(0, 4.1, 1.2);
	grandPortico.add(porticoLight);

	rootGroup.add(grandPortico);
	registerShatterable(grandPortico);

	// 6. West Mathematics Library Wing Furnishings (x = -21.0..-15.0)
	const libGroup = new THREE.Group();
	const libRug = new THREE.Mesh(
		new THREE.BoxGeometry(5.0, 0.025, 9.6),
		new THREE.MeshStandardMaterial({ map: persianRugTex, roughness: 0.88 }),
	);
	libRug.position.set(-18.0, 0.02, -1.6);
	libGroup.add(libRug);

	// Mahogany reading table + green banker's lamps
	const libTableTop = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 4.2), deskWoodMat);
	libTableTop.position.set(-18.0, 0.82, -2.5);
	libTableTop.castShadow = true;
	libGroup.add(libTableTop);
	for (const [lx, lz] of [
		[-18.9, -4.3],
		[-17.1, -4.3],
		[-18.9, -0.7],
		[-17.1, -0.7],
	]) {
		const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.8, 0.12), deskWoodMat);
		leg.position.set(lx, 0.4, lz);
		libGroup.add(leg);
	}
	const bankerMat = new THREE.MeshStandardMaterial({
		color: 0x059669,
		emissive: 0x10b981,
		emissiveIntensity: 0.55,
		roughness: 0.25,
	});
	for (const bz of [-3.5, -1.5]) {
		const lStem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.07, 0.36, 10), brassMat);
		lStem.position.set(-18.0, 1.05, bz);
		const lShade = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.18), bankerMat);
		lShade.position.set(-18.0, 1.24, bz);
		libGroup.add(lStem, lShade);
	}

	// Tall Bookshelves along the West Outer Wall
	const bookColors = [0x7f1d1d, 0x1e3a8a, 0x065f46, 0x78350f, 0x4c1d95];
	for (let sz = -5.4; sz <= 4.4; sz += 2.45) {
		const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.65, 3.2, 2.2), deskWoodMat);
		shelf.position.set(-20.6, 1.6, sz);
		libGroup.add(shelf);
		for (let r = 0; r < 5; r++) {
			const rowBooks = new THREE.Mesh(
				new THREE.BoxGeometry(0.45, 0.38, 1.96),
				new THREE.MeshStandardMaterial({
					color: bookColors[(r + Math.abs(Math.round(sz))) % bookColors.length],
					roughness: 0.78,
				}),
			);
			rowBooks.position.set(-20.42, 0.52 + r * 0.56, sz);
			libGroup.add(rowBooks);
		}
	}
	const libLight = new THREE.PointLight(0xfef3c7, 3.8, 16);
	libLight.position.set(-18.0, 3.7, -1.5);
	libGroup.add(libLight);
	rootGroup.add(libGroup);
	registerShatterable(libGroup);

	// 7. East Faculty Lounge & Colloquium Gallery (x = +16.6..+22.2)
	const loungeGroup = new THREE.Group();
	const loungeRug = new THREE.Mesh(
		new THREE.BoxGeometry(4.8, 0.025, 8.6),
		new THREE.MeshStandardMaterial({ map: persianRugTex, roughness: 0.88 }),
	);
	loungeRug.position.set(19.4, 0.02, -1.4);
	loungeGroup.add(loungeRug);

	const loungeTable = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.52, 3.2), deskWoodMat);
	loungeTable.position.set(19.4, 0.26, -2.2);
	loungeGroup.add(loungeTable);

	// Pair of Leather Chesterfield Armchairs
	for (const cz of [-4.6, 0.4]) {
		const seat = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.45, 0.95), leatherMat);
		seat.position.set(19.4, 0.24, cz);
		const back = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.85, 0.22), leatherMat);
		back.position.set(19.4, 0.65, cz + (cz < -2 ? -0.38 : 0.38));
		loungeGroup.add(seat, back);
	}
	const loungeLight = new THREE.PointLight(0xfde68a, 3.6, 16);
	loungeLight.position.set(19.4, 3.7, -1.5);
	loungeGroup.add(loungeLight);
	rootGroup.add(loungeGroup);
	registerShatterable(loungeGroup);

	// South Atrium Oak Benches & Potted Palms
	for (const side of [-1, 1]) {
		const bench = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.46, 0.62), deskWoodMat);
		bench.position.set(side * 6.2, 0.23, 6.2);
		rootGroup.add(bench);
	}
	const atriumLight = new THREE.PointLight(0xfef3c7, 4.2, 18);
	atriumLight.position.set(0.0, 3.8, 5.2);
	rootGroup.add(atriumLight);
}

export interface DrPawnHomeResult {
	pawnHouseGroup: THREE.Group;
	houseBoardCanvas: HTMLCanvasElement;
	houseBoardTex: THREE.CanvasTexture;
	spareShirtHangerMesh: THREE.Object3D;
}

/**
 * Builds Dr. Pawn's complete 22m × 16m Multi-Room Suburban Craftsman Home at 742 Retrocausal Terrace:
 * - Full pitched gabled slate roof, chimney, porch overhang, picket fence, mailbox & garden shrubs
 * - 5 Furnished Walkable Rooms: Entry Foyer, Living Room (fireplace, sofa, CRT TV),
 *   Full Kitchen & Dining Room (cabinets, stove, kettle, fridge, dining set),
 *   Master Bedroom (interactive Bed + Oak Wardrobe w/ spare shirt + Notice Board),
 *   and Bathroom & Home Study Alcove (clawfoot tub, vanity mirror, study desk & bookcase)
 */
export function buildDrPawnMultiRoomHome(opts: {
	rootGroup: THREE.Group;
	floorMat: THREE.Material;
	sidewalkMat: THREE.Material;
	deskWoodMat: THREE.Material;
	wainscotMat: THREE.Material;
	brassMat: THREE.Material;
	persianRugTex: THREE.CanvasTexture;
	createShirtGeometry: () => THREE.BufferGeometry;
	registerShatterable: (obj: THREE.Object3D) => void;
}): DrPawnHomeResult {
	const {
		rootGroup,
		floorMat,
		sidewalkMat,
		deskWoodMat,
		wainscotMat,
		brassMat,
		persianRugTex,
		createShirtGeometry,
		registerShatterable,
	} = opts;

	const brickTex = getSharedBrickTexture();
	const slateTex = getSharedSlateRoofTexture();
	const plasterTex = getSharedInteriorPlasterTexture();
	const kitchenTileTex = getSharedKitchenTileTexture();
	const stoneTex = getSharedLimestoneTexture();

	const pawnHouseGroup = new THREE.Group();
	pawnHouseGroup.position.set(PAWN_HOUSE_POS.x, 0, PAWN_HOUSE_POS.z);
	rootGroup.add(pawnHouseGroup);
	registerShatterable(pawnHouseGroup);

	const extBrickMat = new THREE.MeshStandardMaterial({
		map: brickTex,
		color: 0xd6bfa6,
		roughness: 0.82,
	});
	const intWallMat = new THREE.MeshStandardMaterial({
		map: plasterTex,
		color: 0xeae2d2,
		roughness: 0.86,
	});
	const roofMat = new THREE.MeshStandardMaterial({
		map: slateTex,
		color: 0x4b382a,
		roughness: 0.72,
	});
	const trimMat = new THREE.MeshStandardMaterial({
		color: 0xf5f0e6,
		roughness: 0.55,
	});
	const tileFloorMat = new THREE.MeshStandardMaterial({
		map: kitchenTileTex,
		roughness: 0.42,
		metalness: 0.08,
	});
	const hearthStoneMat = new THREE.MeshStandardMaterial({
		map: stoneTex,
		color: 0x8a8178,
		roughness: 0.84,
	});
	const lampGlowMat = new THREE.MeshStandardMaterial({
		color: 0xfef3c7,
		emissive: 0xf59e0b,
		emissiveIntensity: 0.9,
		roughness: 0.25,
	});

	// 1. Driveway, Front Stone Walkway, Lawn Pad, Picket Fence & Mailbox
	const driveway = new THREE.Mesh(
		new THREE.BoxGeometry(5.6, 0.028, 16.5),
		sidewalkMat,
	);
	driveway.position.set(13.8, 0.008, -2.5);
	driveway.receiveShadow = true;
	pawnHouseGroup.add(driveway);

	const frontWalk = new THREE.Mesh(
		new THREE.BoxGeometry(3.2, 0.035, 8.2),
		hearthStoneMat,
	);
	frontWalk.position.set(0, 0.014, -11.4);
	pawnHouseGroup.add(frontWalk);

	// Covered Front Wooden Porch (North face, local Z = -7.8..-10.2)
	const porchDeck = new THREE.Mesh(
		new THREE.BoxGeometry(9.2, 0.22, 2.6),
		deskWoodMat,
	);
	porchDeck.position.set(0, 0.11, -9.0);
	pawnHouseGroup.add(porchDeck);
	for (const px of [-4.1, -1.7, 1.7, 4.1]) {
		const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.3, 0.22), trimMat);
		post.position.set(px, 1.75, -10.05);
		pawnHouseGroup.add(post);
	}
	const porchRoof = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.26, 3.1), roofMat);
	porchRoof.position.set(0, 3.45, -9.0);
	porchRoof.rotation.x = 0.14;
	pawnHouseGroup.add(porchRoof);
	const porchLantern = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.24), lampGlowMat);
	porchLantern.position.set(1.85, 2.7, -8.05);
	pawnHouseGroup.add(porchLantern);

	// Mailbox "742" by the front walk
	const mbPost = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.15, 0.12), trimMat);
	mbPost.position.set(2.3, 0.58, -13.6);
	const mbBox = new THREE.Mesh(
		new THREE.BoxGeometry(0.24, 0.22, 0.48),
		new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.5 }),
	);
	mbBox.position.set(2.3, 1.2, -13.6);
	pawnHouseGroup.add(mbPost, mbBox);

	// 2. Interior Flooring across all 5 Rooms (21.6m × 15.6m)
	const mainWoodFloor = new THREE.Mesh(
		new THREE.BoxGeometry(21.4, 0.04, 15.4),
		floorMat,
	);
	mainWoodFloor.position.set(0, 0.02, 0);
	mainWoodFloor.receiveShadow = true;
	pawnHouseGroup.add(mainWoodFloor);

	// Kitchen & Dining Tile Zone (NE: x = +2.4..+10.6, z = -7.6..+0.4)
	const kitchenFloor = new THREE.Mesh(
		new THREE.BoxGeometry(8.2, 0.026, 8.0),
		tileFloorMat,
	);
	kitchenFloor.position.set(6.5, 0.036, -3.6);
	pawnHouseGroup.add(kitchenFloor);

	// Bathroom Tile Zone (SE corner: x = +5.6..+10.6, z = +0.6..+7.6)
	const bathFloor = new THREE.Mesh(
		new THREE.BoxGeometry(5.0, 0.026, 7.0),
		tileFloorMat,
	);
	bathFloor.position.set(8.1, 0.036, 4.1);
	pawnHouseGroup.add(bathFloor);

	// Living Room & Bedroom Woven Area Rugs
	const livingRug = new THREE.Mesh(
		new THREE.BoxGeometry(5.4, 0.024, 4.2),
		new THREE.MeshStandardMaterial({ map: persianRugTex, roughness: 0.88 }),
	);
	livingRug.position.set(-6.5, 0.044, -3.4);
	const bedroomRug = new THREE.Mesh(
		new THREE.BoxGeometry(5.2, 0.024, 4.4),
		new THREE.MeshStandardMaterial({ map: persianRugTex, roughness: 0.88 }),
	);
	bedroomRug.position.set(-4.6, 0.044, 4.2);
	pawnHouseGroup.add(livingRug, bedroomRug);

	// 3. Exterior & Interior Partition Walls (100% synced with ACADEMIC_WALL_COLLIDERS!)
	const addHomeWall = (
		w: number,
		h: number,
		d: number,
		x: number,
		z: number,
		isExterior: boolean,
	) => {
		const m = new THREE.Mesh(
			new THREE.BoxGeometry(w, h, d),
			isExterior ? extBrickMat : intWallMat,
		);
		m.position.set(x, h * 0.5, z);
		m.castShadow = true;
		m.receiveShadow = true;
		pawnHouseGroup.add(m);

		// Baseboard trim
		const base = new THREE.Mesh(
			new THREE.BoxGeometry(w + 0.03, 0.16, d + 0.03),
			isExterior ? trimMat : wainscotMat,
		);
		base.position.set(x, 0.08, z);
		pawnHouseGroup.add(base);
	};

	// Outer walls
	addHomeWall(21.6, 4.0, 0.36, 0, 7.8, true); // South
	addHomeWall(0.36, 4.0, 15.6, -10.8, 0, true); // West
	addHomeWall(0.36, 4.0, 15.6, 10.8, 0, true); // East
	addHomeWall(9.4, 4.0, 0.36, -6.1, -7.8, true); // North-West (left of front door)
	addHomeWall(9.4, 4.0, 0.36, 6.1, -7.8, true); // North-East (right of front door)
	// Front door transom header
	const doorHeader = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.0, 0.4), trimMat);
	doorHeader.position.set(0, 3.5, -7.8);
	pawnHouseGroup.add(doorHeader);

	// Interior room dividers
	addHomeWall(5.2, 3.8, 0.24, -8.2, 0.4, false);
	addHomeWall(4.2, 3.8, 0.24, 0, 0.4, false);
	addHomeWall(5.2, 3.8, 0.24, 8.2, 0.4, false);
	addHomeWall(0.24, 3.8, 4.4, -2.4, -5.5, false); // Living / Foyer
	addHomeWall(0.24, 3.8, 4.4, 2.4, -5.5, false); // Kitchen / Foyer
	addHomeWall(0.24, 3.8, 4.4, 1.8, 5.6, false); // Master Bedroom / Study-Bath

	// 4. REAL CEILING + PITCHED GABLED ROOF + BRICK CHIMNEY (Stops Indoor Rain!)
	const homeCeiling = new THREE.Mesh(
		new THREE.BoxGeometry(21.8, 0.22, 15.8),
		intWallMat,
	);
	homeCeiling.position.set(0, 3.96, 0);
	pawnHouseGroup.add(homeCeiling);

	const homeRoof = new THREE.Mesh(
		new THREE.ConeGeometry(15.6, 3.6, 4),
		roofMat,
	);
	homeRoof.rotation.y = Math.PI / 4;
	homeRoof.scale.set(1.06, 1, 0.8);
	homeRoof.position.set(0, 5.8, 0);
	pawnHouseGroup.add(homeRoof);

	const chimney = new THREE.Mesh(new THREE.BoxGeometry(1.4, 4.8, 1.4), extBrickMat);
	chimney.position.set(-9.6, 5.4, -3.5);
	pawnHouseGroup.add(chimney);

	// Ceiling Pendant Lamps in every room
	for (const [lx, lz] of [
		[-6.5, -3.6], // Living Room
		[0.0, -3.8], // Entry Foyer
		[6.4, -3.8], // Kitchen & Dining
		[-4.6, 4.2], // Master Bedroom
		[6.2, 4.2], // Bath & Study
	]) {
		const fixture = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), lampGlowMat);
		fixture.position.set(lx, 3.72, lz);
		pawnHouseGroup.add(fixture);
	}

	// 5. ROOM 1: COZY LIVING ROOM (NW: local x = -10.6..-2.4, z = -7.6..+0.4)
	// Brick Hearth Fireplace against West Wall
	const hearth = new THREE.Mesh(new THREE.BoxGeometry(1.15, 2.6, 2.8), hearthStoneMat);
	hearth.position.set(-10.1, 1.3, -3.6);
	const firebox = new THREE.Mesh(
		new THREE.BoxGeometry(0.35, 0.95, 1.45),
		new THREE.MeshStandardMaterial({
			color: 0xf97316,
			emissive: 0xea580c,
			emissiveIntensity: 1.2,
		}),
	);
	firebox.position.set(-9.55, 0.52, -3.6);
	const mantle = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.16, 3.1), deskWoodMat);
	mantle.position.set(-10.05, 1.68, -3.6);
	pawnHouseGroup.add(hearth, firebox, mantle);

	// Plush Navy Sectional Sofa & Walnut Coffee Table
	const sofaMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.82 });
	const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.45, 1.05), sofaMat);
	sofaBase.position.set(-6.4, 0.24, -1.3);
	const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.85, 0.24), sofaMat);
	sofaBack.position.set(-6.4, 0.65, -0.88);
	const coffeeTable = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.44, 0.95), deskWoodMat);
	coffeeTable.position.set(-6.4, 0.22, -3.2);
	// Vintage CRT Television on Credenza along North Wall
	const credenza = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.68, 0.65), deskWoodMat);
	credenza.position.set(-6.4, 0.34, -7.1);
	const tvCabinet = new THREE.Mesh(
		new THREE.BoxGeometry(0.92, 0.72, 0.58),
		new THREE.MeshStandardMaterial({ color: 0x3b2618, roughness: 0.55 }),
	);
	tvCabinet.position.set(-6.4, 1.04, -7.1);
	const tvScreen = new THREE.Mesh(
		new THREE.BoxGeometry(0.68, 0.52, 0.06),
		new THREE.MeshStandardMaterial({
			color: 0x1e293b,
			emissive: 0x38bdf8,
			emissiveIntensity: 0.35,
			roughness: 0.15,
		}),
	);
	tvScreen.position.set(-6.4, 1.04, -6.8);
	pawnHouseGroup.add(sofaBase, sofaBack, coffeeTable, credenza, tvCabinet, tvScreen);

	// 6. ROOM 2: FULL KITCHEN & DINING ROOM (NE: local x = +2.4..+10.6, z = -7.6..+0.4)
	const counterMat = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.35 });
	const kitchenCounter = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.92, 5.8), deskWoodMat);
	kitchenCounter.position.set(9.85, 0.46, -3.6);
	const kitchenTop = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.08, 5.86), counterMat);
	kitchenTop.position.set(9.85, 0.95, -3.6);
	const fridge = new THREE.Mesh(
		new THREE.BoxGeometry(1.05, 2.05, 1.05),
		new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.32, metalness: 0.12 }),
	);
	fridge.position.set(9.85, 1.025, -6.85);
	const stoveTop = new THREE.Mesh(
		new THREE.BoxGeometry(0.95, 0.12, 0.95),
		new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.5 }),
	);
	stoveTop.position.set(9.85, 1.02, -4.6);
	const kettle = new THREE.Mesh(
		new THREE.CylinderGeometry(0.12, 0.16, 0.22, 12),
		brassMat,
	);
	kettle.position.set(9.85, 1.18, -4.6);
	// Dining Table + 4 Chairs
	const diningTop = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.1, 1.45), deskWoodMat);
	diningTop.position.set(5.8, 0.78, -4.4);
	const diningPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.36, 0.75, 12), deskWoodMat);
	diningPedestal.position.set(5.8, 0.38, -4.4);
	pawnHouseGroup.add(kitchenCounter, kitchenTop, fridge, stoveTop, kettle, diningTop, diningPedestal);
	for (const [cx, cz] of [
		[4.6, -4.4],
		[7.0, -4.4],
		[5.8, -5.3],
		[5.8, -3.5],
	]) {
		const chair = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.46), deskWoodMat);
		chair.position.set(cx, 0.23, cz);
		pawnHouseGroup.add(chair);
	}

	// 7. ROOM 3: MASTER BEDROOM (SW: local x = -10.6..+1.8, z = +0.4..+7.6)
	// Interactive Oak Wardrobe with Spare Clean Shirt
	const wardrobeGroup = new THREE.Group();
	wardrobeGroup.position.set(-9.4, 0, 2.2);
	wardrobeGroup.rotation.y = Math.PI / 2;
	wardrobeGroup.userData = {
		uniInteract: "HOME_WARDROBE",
		interactX: PAWN_HOUSE_POS.x - 7.8,
		interactZ: PAWN_HOUSE_POS.z + 2.2,
		interactLabel: "Open Home Wardrobe (Put on Clean Spare Dress Shirt)",
	};
	const wardrobeCabinet = new THREE.Mesh(
		new THREE.BoxGeometry(1.85, 2.35, 0.88),
		deskWoodMat,
	);
	wardrobeCabinet.position.y = 1.175;
	wardrobeCabinet.castShadow = true;
	wardrobeCabinet.userData = wardrobeGroup.userData;
	wardrobeGroup.add(wardrobeCabinet);

	const spareShirtHangerGroup = new THREE.Group();
	spareShirtHangerGroup.position.set(0, 0.95, 0.48);
	const spareShirtBody = new THREE.Mesh(
		createShirtGeometry(),
		new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 }),
	);
	spareShirtBody.scale.set(0.95, 0.95, 0.55);
	spareShirtHangerGroup.add(spareShirtBody);
	wardrobeGroup.add(spareShirtHangerGroup);
	pawnHouseGroup.add(wardrobeGroup);

	// Interactive Queen Bed with Headboard, Duvet, Pillows & Nightstands
	const bedGroup = new THREE.Group();
	bedGroup.position.set(-6.8, 0, 5.4);
	bedGroup.userData = {
		uniInteract: "HOME_BED",
		interactX: PAWN_HOUSE_POS.x - 6.8,
		interactZ: PAWN_HOUSE_POS.z + 3.2,
		interactLabel: "Sleep in Bed Until 08:30 Next Morning",
	};
	const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.42, 2.45), deskWoodMat);
	bedFrame.position.y = 0.21;
	bedFrame.userData = bedGroup.userData;
	const headboard = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.35, 0.16), deskWoodMat);
	headboard.position.set(0, 0.72, 1.18);
	headboard.userData = bedGroup.userData;
	const mattress = new THREE.Mesh(
		new THREE.BoxGeometry(2.05, 0.28, 2.25),
		new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.82 }),
	);
	mattress.position.y = 0.54;
	mattress.userData = bedGroup.userData;
	const pillowL = new THREE.Mesh(
		new THREE.BoxGeometry(0.75, 0.16, 0.45),
		new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 }),
	);
	pillowL.position.set(-0.48, 0.74, 0.82);
	const pillowR = pillowL.clone();
	pillowR.position.x = 0.48;
	bedGroup.add(bedFrame, headboard, mattress, pillowL, pillowR);
	pawnHouseGroup.add(bedGroup);

	// Dual Nightstands with Reading Lamps
	for (const nx of [-8.45, -5.15]) {
		const ns = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.58, 0.52), deskWoodMat);
		ns.position.set(nx, 0.29, 6.2);
		const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.26, 12), lampGlowMat);
		lamp.position.set(nx, 0.74, 6.2);
		pawnHouseGroup.add(ns, lamp);
	}

	// House Notice Board on South Bedroom Wall
	const houseBoardCanvas = document.createElement("canvas");
	houseBoardCanvas.width = 1024;
	houseBoardCanvas.height = 512;
	const houseBoardTex = new THREE.CanvasTexture(houseBoardCanvas);
	houseBoardTex.colorSpace = THREE.SRGBColorSpace;
	const houseBoardMesh = new THREE.Mesh(
		new THREE.PlaneGeometry(3.8, 1.7),
		new THREE.MeshBasicMaterial({ map: houseBoardTex }),
	);
	houseBoardMesh.position.set(-2.2, 2.2, 7.52);
	houseBoardMesh.rotation.y = Math.PI;
	pawnHouseGroup.add(houseBoardMesh);

	// 8. ROOM 4: BATHROOM & HOME STUDY ALCOVE (SE: local x = +1.8..+10.6, z = +0.4..+7.6)
	const porcelainMat = new THREE.MeshStandardMaterial({
		color: 0xf8fafc,
		roughness: 0.2,
		metalness: 0.08,
	});
	const tubOuter = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.65, 1.05), porcelainMat);
	tubOuter.position.set(8.8, 0.325, 6.2);
	const vanity = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.85, 0.62), deskWoodMat);
	vanity.position.set(9.8, 0.425, 2.4);
	vanity.rotation.y = Math.PI / 2;
	const mirror = new THREE.Mesh(
		new THREE.BoxGeometry(0.06, 0.95, 1.1),
		new THREE.MeshStandardMaterial({ color: 0xbae6fd, metalness: 0.9, roughness: 0.12 }),
	);
	mirror.position.set(10.55, 1.55, 2.4);
	// Study Desk & Bookcase
	const studyDesk = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.76, 0.85), deskWoodMat);
	studyDesk.position.set(3.6, 0.38, 6.6);
	const studyBookshelf = new THREE.Mesh(new THREE.BoxGeometry(0.6, 2.5, 2.2), deskWoodMat);
	studyBookshelf.position.set(2.3, 1.25, 5.4);
	pawnHouseGroup.add(tubOuter, vanity, mirror, studyDesk, studyBookshelf);

	// Warm Interior Lights across Living Room, Kitchen & Master Bedroom
	const livingLight = new THREE.PointLight(0xfde68a, 4.2, 18);
	livingLight.position.set(-6.0, 3.4, -3.5);
	const kitchenLight = new THREE.PointLight(0xfef3c7, 3.8, 16);
	kitchenLight.position.set(6.2, 3.4, -3.5);
	const bedroomLight = new THREE.PointLight(0xfde68a, 3.8, 16);
	bedroomLight.position.set(-4.8, 3.4, 4.2);
	pawnHouseGroup.add(livingLight, kitchenLight, bedroomLight);

	return {
		pawnHouseGroup,
		houseBoardCanvas,
		houseBoardTex,
		spareShirtHangerMesh: spareShirtHangerGroup,
	};
}

/**
 * Adds a real roof, interior ceiling, brick storefront, striped teal-and-cream awning,
 * and glowing fluorescent fixtures to Downtown Perseus Dry Cleaners.
 */
export function buildUpgradedDryCleanersShell(opts: {
	rootGroup: THREE.Group;
	addWallSegment: (
		w: number,
		h: number,
		d: number,
		x: number,
		y: number,
		z: number,
	) => THREE.Group;
	registerShatterable: (obj: THREE.Object3D) => void;
}): void {
	const { rootGroup, addWallSegment, registerShatterable } = opts;
	const cx = DRY_CLEANER_POS.x;
	const cz = DRY_CLEANER_POS.z;

	const brickMat = new THREE.MeshStandardMaterial({
		map: getSharedBrickTexture(),
		color: 0x8a9aa8,
		roughness: 0.78,
	});
	const awningMat = new THREE.MeshStandardMaterial({
		map: getSharedAwningTexture(),
		roughness: 0.72,
	});
	const ceilingMat = new THREE.MeshStandardMaterial({
		color: 0xe2e8f0,
		roughness: 0.85,
	});
	const fluoroMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });

	// Perimeter Walls matching ACADEMIC_WALL_COLLIDERS (open front entrance on North X=[-2..+2], Z=-4.8)
	addWallSegment(13.6, 4.2, 0.34, cx, 2.1, cz + 4.8);
	addWallSegment(0.34, 4.2, 9.6, cx - 6.8, 2.1, cz);
	addWallSegment(0.34, 4.2, 9.6, cx + 6.8, 2.1, cz);
	addWallSegment(4.8, 4.2, 0.34, cx - 4.4, 2.1, cz - 4.8);
	addWallSegment(4.8, 4.2, 0.34, cx + 4.4, 2.1, cz - 4.8);

	const shellGroup = new THREE.Group();
	shellGroup.position.set(cx, 0, cz);

	// Real Roof Slab + Parapet Cornice + Rooftop HVAC Box (Blocks Rain Indoors!)
	const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(14.4, 0.32, 10.4), ceilingMat);
	roofSlab.position.set(0, 4.3, 0);
	const parapet = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.9, 10.8), brickMat);
	parapet.position.set(0, 4.85, 0);
	const hvac = new THREE.Mesh(
		new THREE.BoxGeometry(2.2, 1.1, 1.8),
		new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.55, metalness: 0.4 }),
	);
	hvac.position.set(-3.2, 5.8, 1.5);

	// Striped Teal-and-Cream Storefront Awning above North Entrance
	const awning = new THREE.Mesh(new THREE.BoxGeometry(13.8, 0.14, 2.2), awningMat);
	awning.position.set(0, 3.65, -5.85);
	awning.rotation.x = -0.32;

	// Hanging Interior Fluorescent Light Bars
	for (const fx of [-3.2, 0, 3.2]) {
		const bar = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.08, 0.22), fluoroMat);
		bar.position.set(fx, 4.05, -0.8);
		shellGroup.add(bar);
	}

	shellGroup.add(roofSlab, parapet, hvac, awning);
	rootGroup.add(shellGroup);
	registerShatterable(shellGroup);
}
