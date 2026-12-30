import * as THREE from "three";

export interface ApeMachineIntroRig {
	root: THREE.Group;
	monolithGroup: THREE.Group;
	crownMesh: THREE.Mesh;
	leftWingMesh: THREE.Mesh;
	rightWingMesh: THREE.Mesh;
	leftWedgeMesh: THREE.Mesh;
	irisRingGroup: THREE.Group;
	irisBlades: THREE.Mesh[];
	outerMechanicalRing: THREE.Group;
	midGimbalRing: THREE.Group;
	innerGearRing: THREE.Group;
	shockwaveRing: THREE.Mesh;
	coreGlowMesh: THREE.Mesh;
	coreAuraMesh: THREE.Mesh;
	sweepLight: THREE.PointLight;
	warmSweepLight: THREE.PointLight;
	rimLightLeft: THREE.DirectionalLight;
	rimLightRight: THREE.DirectionalLight;
	dustPoints: THREE.Points;
	sparkPoints: THREE.Points;
	sparkVelocities: Float32Array;
	floorGrid: THREE.LineSegments;
	dispose: () => void;
}

export const APE_MACHINE_INTRO_DURATION_SEC = 7.4;

/**
 * Builds a dynamic, multi-layered 3D mechanical monolith for "The Ape Machine" studio intro,
 * faithfully matching the iconic silhouette of /assets/aistudio/TheApeMachine_1fc24c4d.png:
 * - Upper crisp white geometric diamond crown with centered circular porthole cutout
 * - Left & right swept brushed-titanium wings forming a razor-sharp unbroken A-frame edge
 * - Symmetric bottom triangular notches on both wings, with the left notch filled crisp white
 * - 10-blade articulated mechanical shutter iris inside the porthole that snaps open on lock-in
 * - 3 counter-rotating precision gyroscopic rings, shockwave burst, spark stream & studio floor grid
 */
export function buildApeMachineIntroScene(
	scene: THREE.Scene,
): ApeMachineIntroRig {
	const root = new THREE.Group();
	const monolithGroup = new THREE.Group();
	monolithGroup.position.set(0, 0.62, 0);
	root.add(monolithGroup);

	const geometries: THREE.BufferGeometry[] = [];
	const materials: THREE.Material[] = [];

	const extrudeSettings: THREE.ExtrudeGeometryOptions = {
		depth: 0.44,
		bevelEnabled: true,
		bevelThickness: 0.052,
		bevelSize: 0.035,
		bevelSegments: 5,
		curveSegments: 48,
	};

	// 1. Upper White Crown (diamond-pentagon with circular porthole cutout)
	const crownShape = new THREE.Shape();
	crownShape.moveTo(0, 1.56);
	crownShape.lineTo(0.62, 0.32);
	crownShape.lineTo(0.32, -0.3);
	crownShape.lineTo(-0.32, -0.3);
	crownShape.lineTo(-0.62, 0.32);
	crownShape.closePath();

	const holePath = new THREE.Path();
	holePath.absarc(0, 0.32, 0.31, 0, Math.PI * 2, true);
	crownShape.holes.push(holePath);

	const crownGeo = new THREE.ExtrudeGeometry(crownShape, extrudeSettings);
	crownGeo.translate(0, 0, -extrudeSettings.depth! * 0.5);
	geometries.push(crownGeo);

	const whiteCeramicMat = new THREE.MeshPhysicalMaterial({
		color: 0xf8fafc,
		metalness: 0.16,
		roughness: 0.18,
		clearcoat: 0.85,
		clearcoatRoughness: 0.14,
		emissive: 0x1e293b,
		emissiveIntensity: 0.15,
	});
	materials.push(whiteCeramicMat);

	const crownMesh = new THREE.Mesh(crownGeo, whiteCeramicMat);
	monolithGroup.add(crownMesh);

	// Machined dark metallic sleeve & beveled chrome collar lining the circular eye cutout
	const sleeveGeo = new THREE.CylinderGeometry(0.305, 0.305, 0.56, 40, 1, true);
	sleeveGeo.rotateX(Math.PI / 2);
	geometries.push(sleeveGeo);
	const darkSleeveMat = new THREE.MeshStandardMaterial({
		color: 0x11151d,
		metalness: 0.88,
		roughness: 0.24,
		side: THREE.DoubleSide,
	});
	materials.push(darkSleeveMat);
	const sleeveMesh = new THREE.Mesh(sleeveGeo, darkSleeveMat);
	sleeveMesh.position.set(0, 0.32, 0);
	crownMesh.add(sleeveMesh);

	const chromeMat = new THREE.MeshPhysicalMaterial({
		color: 0xe2e8f0,
		metalness: 0.94,
		roughness: 0.14,
		clearcoat: 0.6,
	});
	materials.push(chromeMat);

	const bezelFrontGeo = new THREE.TorusGeometry(0.315, 0.022, 12, 48);
	geometries.push(bezelFrontGeo);
	const bezelFront = new THREE.Mesh(bezelFrontGeo, chromeMat);
	bezelFront.position.set(0, 0.32, 0.26);
	crownMesh.add(bezelFront);

	// 2. Left Swept Wing (Brushed Titanium Gunmetal Slate)
	const leftWingShape = new THREE.Shape();
	leftWingShape.moveTo(-0.62, 0.32);
	leftWingShape.lineTo(-0.32, -0.3);
	leftWingShape.lineTo(-0.32, -1.52);
	leftWingShape.lineTo(-0.62, -0.92);
	leftWingShape.lineTo(-0.92, -1.52);
	leftWingShape.lineTo(-1.55, -1.52);
	leftWingShape.closePath();

	const leftWingGeo = new THREE.ExtrudeGeometry(leftWingShape, {
		...extrudeSettings,
		depth: 0.38,
	});
	leftWingGeo.translate(0, 0, -0.19);
	geometries.push(leftWingGeo);

	const gunmetalMat = new THREE.MeshPhysicalMaterial({
		color: 0x525864,
		metalness: 0.78,
		roughness: 0.26,
		clearcoat: 0.35,
		clearcoatRoughness: 0.3,
		emissive: 0x0f172a,
		emissiveIntensity: 0.14,
	});
	materials.push(gunmetalMat);

	const leftWingMesh = new THREE.Mesh(leftWingGeo, gunmetalMat);
	monolithGroup.add(leftWingMesh);

	// 3. Right Swept Wing (Symmetric mirror — notch stays negative space)
	const rightWingShape = new THREE.Shape();
	rightWingShape.moveTo(0.62, 0.32);
	rightWingShape.lineTo(1.55, -1.52);
	rightWingShape.lineTo(0.92, -1.52);
	rightWingShape.lineTo(0.62, -0.92);
	rightWingShape.lineTo(0.32, -1.52);
	rightWingShape.lineTo(0.32, -0.3);
	rightWingShape.closePath();

	const rightWingGeo = new THREE.ExtrudeGeometry(rightWingShape, {
		...extrudeSettings,
		depth: 0.38,
	});
	rightWingGeo.translate(0, 0, -0.19);
	geometries.push(rightWingGeo);

	const rightWingMesh = new THREE.Mesh(rightWingGeo, gunmetalMat);
	monolithGroup.add(rightWingMesh);

	// 4. Bottom-Left White Triangular Accent Wedge (fills left wing's inner notch)
	const leftWedgeShape = new THREE.Shape();
	leftWedgeShape.moveTo(-0.62, -0.92);
	leftWedgeShape.lineTo(-0.32, -1.52);
	leftWedgeShape.lineTo(-0.92, -1.52);
	leftWedgeShape.closePath();

	const leftWedgeGeo = new THREE.ExtrudeGeometry(leftWedgeShape, {
		...extrudeSettings,
		depth: 0.42,
	});
	leftWedgeGeo.translate(0, 0, -0.21);
	geometries.push(leftWedgeGeo);

	const leftWedgeMat = new THREE.MeshPhysicalMaterial({
		color: 0xffffff,
		metalness: 0.2,
		roughness: 0.16,
		clearcoat: 0.9,
		emissive: 0x334155,
		emissiveIntensity: 0.24,
	});
	materials.push(leftWedgeMat);

	const leftWedgeMesh = new THREE.Mesh(leftWedgeGeo, leftWedgeMat);
	monolithGroup.add(leftWedgeMesh);

	// 5. 10-Blade Articulated Mechanical Aperture Iris inside the Porthole
	const irisRingGroup = new THREE.Group();
	irisRingGroup.position.set(0, 0.32, -0.08);
	monolithGroup.add(irisRingGroup);

	const irisTorusGeo = new THREE.TorusGeometry(0.285, 0.02, 12, 40);
	geometries.push(irisTorusGeo);
	const irisTorus = new THREE.Mesh(irisTorusGeo, chromeMat);
	irisRingGroup.add(irisTorus);

	const bladeGeo = new THREE.BoxGeometry(0.2, 0.068, 0.024);
	geometries.push(bladeGeo);
	const bladeMat = new THREE.MeshStandardMaterial({
		color: 0x1e2533,
		metalness: 0.86,
		roughness: 0.25,
	});
	materials.push(bladeMat);

	const irisBlades: THREE.Mesh[] = [];
	const bladeCount = 10;
	for (let i = 0; i < bladeCount; i++) {
		const blade = new THREE.Mesh(bladeGeo, bladeMat);
		irisRingGroup.add(blade);
		irisBlades.push(blade);
	}

	// Radiant optical core & subtle aura behind the iris
	const coreGeo = new THREE.CircleGeometry(0.27, 36);
	geometries.push(coreGeo);
	const coreMat = new THREE.MeshBasicMaterial({
		color: 0xe0f2fe,
		transparent: true,
		opacity: 0.0,
	});
	materials.push(coreMat);
	const coreGlowMesh = new THREE.Mesh(coreGeo, coreMat);
	coreGlowMesh.position.set(0, 0.32, -0.18);
	monolithGroup.add(coreGlowMesh);

	const coreAuraGeo = new THREE.RingGeometry(0.26, 0.44, 48);
	geometries.push(coreAuraGeo);
	const coreAuraMat = new THREE.MeshBasicMaterial({
		color: 0xfbbf24,
		transparent: true,
		opacity: 0.0,
		side: THREE.DoubleSide,
		blending: THREE.AdditiveBlending,
		depthWrite: false,
	});
	materials.push(coreAuraMat);
	const coreAuraMesh = new THREE.Mesh(coreAuraGeo, coreAuraMat);
	coreAuraMesh.position.set(0, 0.32, -0.24);
	monolithGroup.add(coreAuraMesh);

	// 6. 3-Layer Counter-Rotating Precision Gyroscopic Rings & Machined Ticks
	const brassAccentMat = new THREE.MeshStandardMaterial({
		color: 0xd4a450,
		metalness: 0.88,
		roughness: 0.24,
	});
	const steelRingMat = new THREE.MeshStandardMaterial({
		color: 0x64748b,
		metalness: 0.82,
		roughness: 0.3,
	});
	materials.push(brassAccentMat, steelRingMat);

	// 6a. Outer Precision Bezel Ring with 24 Radial Caliper Ticks
	const outerMechanicalRing = new THREE.Group();
	outerMechanicalRing.position.set(0, 0.04, -0.78);
	monolithGroup.add(outerMechanicalRing);

	const outerTorusGeo = new THREE.TorusGeometry(2.42, 0.018, 10, 96);
	geometries.push(outerTorusGeo);
	outerMechanicalRing.add(new THREE.Mesh(outerTorusGeo, steelRingMat));

	const tickGeo = new THREE.BoxGeometry(0.028, 0.14, 0.028);
	geometries.push(tickGeo);
	for (let i = 0; i < 24; i++) {
		const a = (i / 24) * Math.PI * 2;
		const tick = new THREE.Mesh(
			tickGeo,
			i % 6 === 0 ? brassAccentMat : steelRingMat,
		);
		const r = i % 6 === 0 ? 2.34 : 2.38;
		tick.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
		tick.rotation.z = a + Math.PI / 2;
		if (i % 6 === 0) tick.scale.set(1.5, 1.5, 1.2);
		outerMechanicalRing.add(tick);
	}

	// 6b. Mid Brass Orbital Gimbal Ring (tilted dynamically during intro!)
	const midGimbalRing = new THREE.Group();
	midGimbalRing.position.set(0, 0.04, -0.52);
	monolithGroup.add(midGimbalRing);

	const midTorusGeo = new THREE.TorusGeometry(2.04, 0.022, 10, 84);
	geometries.push(midTorusGeo);
	midGimbalRing.add(new THREE.Mesh(midTorusGeo, brassAccentMat));

	const nodeGeo = new THREE.OctahedronGeometry(0.075, 0);
	geometries.push(nodeGeo);
	for (let i = 0; i < 4; i++) {
		const a = (i / 4) * Math.PI * 2;
		const node = new THREE.Mesh(nodeGeo, chromeMat);
		node.position.set(Math.cos(a) * 2.04, Math.sin(a) * 2.04, 0);
		midGimbalRing.add(node);
	}

	// 6c. Inner Segmented Gear Ring
	const innerGearRing = new THREE.Group();
	innerGearRing.position.set(0, 0.04, -0.92);
	monolithGroup.add(innerGearRing);

	const innerTorusGeo = new THREE.TorusGeometry(1.66, 0.014, 8, 72);
	geometries.push(innerTorusGeo);
	innerGearRing.add(new THREE.Mesh(innerTorusGeo, chromeMat));

	const toothGeo = new THREE.BoxGeometry(0.06, 0.08, 0.03);
	geometries.push(toothGeo);
	for (let i = 0; i < 16; i++) {
		const a = (i / 16) * Math.PI * 2;
		const tooth = new THREE.Mesh(toothGeo, gunmetalMat);
		tooth.position.set(Math.cos(a) * 1.72, Math.sin(a) * 1.72, 0);
		tooth.rotation.z = a + Math.PI / 2;
		innerGearRing.add(tooth);
	}

	// 7. Expanding Sleek Energy Shockwave Ring (fires on wedge lock-in!)
	const shockGeo = new THREE.RingGeometry(0.96, 1.01, 64);
	geometries.push(shockGeo);
	const shockMat = new THREE.MeshBasicMaterial({
		color: 0xfde68a,
		transparent: true,
		opacity: 0.0,
		side: THREE.DoubleSide,
		blending: THREE.AdditiveBlending,
		depthWrite: false,
	});
	materials.push(shockMat);
	const shockwaveRing = new THREE.Mesh(shockGeo, shockMat);
	shockwaveRing.position.set(0, 0.06, -0.15);
	monolithGroup.add(shockwaveRing);

	// 8. Obsidian Reflective Studio Floor & Architectural Perspective Grid
	const floorGeo = new THREE.PlaneGeometry(42, 42);
	floorGeo.rotateX(-Math.PI / 2);
	geometries.push(floorGeo);
	const floorMat = new THREE.MeshStandardMaterial({
		color: 0x05070c,
		metalness: 0.78,
		roughness: 0.24,
	});
	materials.push(floorMat);
	const floorMesh = new THREE.Mesh(floorGeo, floorMat);
	floorMesh.position.set(0, -1.85, 0);
	root.add(floorMesh);

	const gridVerts: number[] = [];
	const gridExtent = 14;
	const gridStep = 1.4;
	for (let v = -gridExtent; v <= gridExtent; v += gridStep) {
		gridVerts.push(-gridExtent, -1.83, v, gridExtent, -1.83, v);
		gridVerts.push(v, -1.83, -gridExtent, v, -1.83, gridExtent);
	}
	const gridGeo = new THREE.BufferGeometry();
	gridGeo.setAttribute(
		"position",
		new THREE.Float32BufferAttribute(gridVerts, 3),
	);
	geometries.push(gridGeo);
	const gridMat = new THREE.LineBasicMaterial({
		color: 0x1e293b,
		transparent: true,
		opacity: 0.34,
	});
	materials.push(gridMat);
	const floorGrid = new THREE.LineSegments(gridGeo, gridMat);
	root.add(floorGrid);

	// 9. Ambient Metallic Dust & Impact Spark Particles
	const dustCount = 130;
	const dustPositions = new Float32Array(dustCount * 3);
	for (let i = 0; i < dustCount; i++) {
		dustPositions[i * 3 + 0] = (Math.random() - 0.5) * 14;
		dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 8;
		dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1.5;
	}
	const dustGeo = new THREE.BufferGeometry();
	dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
	geometries.push(dustGeo);
	const dustMat = new THREE.PointsMaterial({
		color: 0xdbeafe,
		size: 0.048,
		transparent: true,
		opacity: 0.5,
	});
	materials.push(dustMat);
	const dustPoints = new THREE.Points(dustGeo, dustMat);
	root.add(dustPoints);

	const sparkCount = 48;
	const sparkPositions = new Float32Array(sparkCount * 3);
	const sparkVelocities = new Float32Array(sparkCount * 3);
	for (let i = 0; i < sparkCount; i++) {
		const a = (i / sparkCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
		const speed = 1.6 + Math.random() * 2.8;
		sparkVelocities[i * 3 + 0] = Math.cos(a) * speed;
		sparkVelocities[i * 3 + 1] = Math.sin(a) * speed + 0.4;
		sparkVelocities[i * 3 + 2] = (Math.random() - 0.5) * 1.4;
	}
	const sparkGeo = new THREE.BufferGeometry();
	sparkGeo.setAttribute(
		"position",
		new THREE.BufferAttribute(sparkPositions, 3),
	);
	geometries.push(sparkGeo);
	const sparkMat = new THREE.PointsMaterial({
		color: 0xfde68a,
		size: 0.075,
		transparent: true,
		opacity: 0.0,
		blending: THREE.AdditiveBlending,
		depthWrite: false,
	});
	materials.push(sparkMat);
	const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
	sparkPoints.position.set(-0.62, -0.58, 0.15);
	root.add(sparkPoints);

	// 10. Dramatic 3-Point Studio Lighting + Dual Opposing Specular Sweep Lights
	const hemi = new THREE.HemisphereLight(0xcbd5e1, 0x0f172a, 0.58);
	const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
	keyLight.position.set(3.2, 5.2, 5.8);

	const rimLightLeft = new THREE.DirectionalLight(0x60a5fa, 2.4);
	rimLightLeft.position.set(-6.0, 2.8, -2.4);

	const rimLightRight = new THREE.DirectionalLight(0xfbbf24, 2.0);
	rimLightRight.position.set(6.0, -0.8, -2.6);

	const sweepLight = new THREE.PointLight(0xe0f2fe, 5.0, 14, 1.5);
	sweepLight.position.set(-5.2, 2.2, 2.8);

	const warmSweepLight = new THREE.PointLight(0xfde68a, 3.8, 12, 1.6);
	warmSweepLight.position.set(5.2, -1.2, 2.4);

	root.add(
		hemi,
		keyLight,
		rimLightLeft,
		rimLightRight,
		sweepLight,
		warmSweepLight,
	);
	scene.add(root);

	return {
		root,
		monolithGroup,
		crownMesh,
		leftWingMesh,
		rightWingMesh,
		leftWedgeMesh,
		irisRingGroup,
		irisBlades,
		outerMechanicalRing,
		midGimbalRing,
		innerGearRing,
		shockwaveRing,
		coreGlowMesh,
		coreAuraMesh,
		sweepLight,
		warmSweepLight,
		rimLightLeft,
		rimLightRight,
		dustPoints,
		sparkPoints,
		sparkVelocities,
		floorGrid,
		dispose: () => {
			scene.remove(root);
			for (const g of geometries) g.dispose();
			for (const m of materials) m.dispose();
		},
	};
}

function easeOutCubic(t: number): number {
	const clamped = Math.max(0, Math.min(1, t));
	return 1 - (1 - clamped) ** 3;
}

function easeOutBack(t: number): number {
	const clamped = Math.max(0, Math.min(1, t));
	const c1 = 1.4;
	const c3 = c1 + 1;
	return 1 + c3 * (clamped - 1) ** 3 + c1 * (clamped - 1) ** 2;
}

function easeInOutQuad(t: number): number {
	const clamped = Math.max(0, Math.min(1, t));
	return clamped < 0.5
		? 2 * clamped * clamped
		: 1 - (-2 * clamped + 2) ** 2 / 2;
}

/**
 * Choreographs the 7.4-second 4-act 3D cinematic intro for "The Ape Machine".
 */
export function updateApeMachineIntro(
	rig: ApeMachineIntroRig,
	camera: THREE.PerspectiveCamera,
	elapsedSec: number,
) {
	// Act 1 (0.0 - 1.75s): Crown descends with spiral bank while gyro rings spin up
	const crownT = easeOutCubic(elapsedSec / 1.65);
	rig.crownMesh.position.set(
		0,
		(1 - crownT) * 3.1,
		(1 - crownT) * -3.8,
	);
	rig.crownMesh.rotation.set(
		(1 - crownT) * -0.45,
		(1 - crownT) * 0.9,
		0,
	);

	// Act 2a (0.85 - 2.35s): Left & Right titanium wings swing in on sweeping hinged arcs
	const wingT = easeOutBack((elapsedSec - 0.85) / 1.45);
	const wingProgress = Math.max(0, Math.min(1, (elapsedSec - 0.85) / 1.45));
	const wingEase = easeOutCubic(wingProgress);
	rig.leftWingMesh.position.set(
		-(1 - wingEase) * 3.8,
		-(1 - wingEase) * 1.1,
		(1 - wingEase) * -1.4,
	);
	rig.leftWingMesh.rotation.set(
		0,
		(1 - wingEase) * 0.85,
		(1 - wingT) * 0.42,
	);

	rig.rightWingMesh.position.set(
		(1 - wingEase) * 3.8,
		-(1 - wingEase) * 1.1,
		(1 - wingEase) * -1.4,
	);
	rig.rightWingMesh.rotation.set(
		0,
		-(1 - wingEase) * 0.85,
		-(1 - wingT) * 0.42,
	);

	// Act 2b (1.95 - 2.68s): Bottom-left white wedge drives forward & locks into the notch
	const wedgeT = easeOutCubic((elapsedSec - 1.95) / 0.72);
	rig.leftWedgeMesh.position.set(
		-(1 - wedgeT) * 0.65,
		-(1 - wedgeT) * 2.5,
		(1 - wedgeT) * 2.6,
	);
	rig.leftWedgeMesh.rotation.set((1 - wedgeT) * -0.8, 0, 0);

	// Lock-in Impact Event at t = 2.68s
	const impactDelta = Math.max(0, elapsedSec - 2.68);
	const hasLocked = elapsedSec >= 2.68;
	const recoil =
		hasLocked && impactDelta < 0.55
			? Math.sin(impactDelta * 28) * Math.exp(-impactDelta * 7.5) * 0.065
			: 0;
	const hoverY = Math.sin(elapsedSec * 1.25) * 0.045;
	rig.monolithGroup.position.set(0, 0.86 + recoil + hoverY, 0);

	// Dynamic 3D showcase turntable & banking
	const revealTurn = easeInOutQuad(Math.min(1, elapsedSec / 3.4));
	const showcaseSway =
		elapsedSec > 2.68
			? Math.sin((elapsedSec - 2.68) * 0.85) * 0.22
			: 0;
	rig.monolithGroup.rotation.y = (1 - revealTurn) * -0.95 + showcaseSway;
	rig.monolithGroup.rotation.x =
		(1 - revealTurn) * 0.22 + Math.cos(elapsedSec * 0.9) * 0.045;

	// 10-Blade Mechanical Shutter Iris: closed early -> snaps open radially at t = 2.68s
	const irisOpenT = easeOutCubic((elapsedSec - 2.58) / 0.58);
	const irisSpin = elapsedSec * (hasLocked ? 0.65 : 2.2);
	rig.irisRingGroup.rotation.z = irisSpin;
	const bladeCount = rig.irisBlades.length;
	for (let i = 0; i < bladeCount; i++) {
		const a = (i / bladeCount) * Math.PI * 2;
		const r = THREE.MathUtils.lerp(0.11, 0.255, irisOpenT);
		const blade = rig.irisBlades[i];
		blade.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
		blade.rotation.z = a + THREE.MathUtils.lerp(0.22, 0.72, irisOpenT);
	}

	// Radiant Core Pulse & Optical Aura on Lock-In
	const coreMat = rig.coreGlowMesh.material as THREE.MeshBasicMaterial;
	const auraMat = rig.coreAuraMesh.material as THREE.MeshBasicMaterial;
	const impactFlash =
		hasLocked && impactDelta < 1.35
			? Math.sin((impactDelta / 1.35) * Math.PI)
			: 0;
	coreMat.opacity = impactFlash * 0.85 + (hasLocked ? 0.14 + Math.sin(elapsedSec * 3.2) * 0.05 : 0);
	auraMat.opacity = impactFlash * 0.7;
	const auraScale = 1 + impactFlash * 0.65;
	rig.coreAuraMesh.scale.set(auraScale, auraScale, 1);

	// 3-Layer Gyroscopic Rings Choreography
	const ringScale = easeOutCubic(elapsedSec / 1.4);
	rig.outerMechanicalRing.scale.setScalar(0.65 + 0.35 * ringScale);
	rig.outerMechanicalRing.rotation.z = -elapsedSec * 0.28;

	const gimbalAlign = easeOutCubic((elapsedSec - 1.2) / 1.8);
	rig.midGimbalRing.rotation.x = THREE.MathUtils.lerp(1.05, 0.12, gimbalAlign) + Math.sin(elapsedSec * 0.9) * 0.08;
	rig.midGimbalRing.rotation.y = THREE.MathUtils.lerp(0.9, 0.0, gimbalAlign) + Math.cos(elapsedSec * 0.75) * 0.14;
	rig.midGimbalRing.rotation.z = elapsedSec * 0.48;

	rig.innerGearRing.rotation.z = elapsedSec * 0.85;
	rig.innerGearRing.scale.setScalar(0.5 + 0.5 * easeOutCubic((elapsedSec - 0.4) / 1.3));

	// Expanding Shockwave Ring on Lock-In (t = 2.68s -> 4.1s)
	const shockMat = rig.shockwaveRing.material as THREE.MeshBasicMaterial;
	if (hasLocked && impactDelta < 1.45) {
		const st = impactDelta / 1.45;
		const s = 0.85 + easeOutCubic(st) * 3.4;
		rig.shockwaveRing.scale.set(s, s, 1);
		shockMat.opacity = (1 - st) * (1 - st) * 0.78;
	} else {
		shockMat.opacity = 0;
	}

	// Metallic Spark Burst from Notch Lock-In
	const sparkMat = rig.sparkPoints.material as THREE.PointsMaterial;
	if (hasLocked && impactDelta < 1.6) {
		const st = impactDelta / 1.6;
		sparkMat.opacity = (1 - st) * 0.95;
		const posAttr = rig.sparkPoints.geometry.attributes
			.position as THREE.BufferAttribute;
		for (let i = 0; i < posAttr.count; i++) {
			const vx = rig.sparkVelocities[i * 3 + 0];
			const vy = rig.sparkVelocities[i * 3 + 1];
			const vz = rig.sparkVelocities[i * 3 + 2];
			posAttr.setXYZ(
				i,
				vx * impactDelta,
				vy * impactDelta - 1.6 * impactDelta * impactDelta,
				vz * impactDelta,
			);
		}
		posAttr.needsUpdate = true;
	} else {
		sparkMat.opacity = 0;
	}

	// Dual Opposing Specular Sweep Lights (Act 3 polish across bevels)
	const sweep1 = easeInOutQuad((elapsedSec - 2.3) / 2.6);
	rig.sweepLight.position.set(
		THREE.MathUtils.lerp(-5.6, 5.6, sweep1),
		2.0 + Math.sin(sweep1 * Math.PI) * 1.4,
		2.8,
	);
	const sweep2 = easeInOutQuad((elapsedSec - 3.3) / 2.8);
	rig.warmSweepLight.position.set(
		THREE.MathUtils.lerp(5.4, -5.4, sweep2),
		-0.6 + Math.sin(sweep2 * Math.PI) * 1.5,
		2.5,
	);

	// Ambient dust & floor grid drift
	rig.dustPoints.rotation.y = elapsedSec * 0.06;
	rig.dustPoints.rotation.x = Math.sin(elapsedSec * 0.3) * 0.04;

	// Dramatic 4-Act Hero Camera Sweep with Impact Micro-Shake
	const camAct1 = easeOutCubic(elapsedSec / 2.7);
	const camAct3 = easeInOutQuad((elapsedSec - 2.7) / 4.2);
	const camShake =
		hasLocked && impactDelta < 0.38
			? Math.sin(impactDelta * 55) * Math.exp(-impactDelta * 10) * 0.09
			: 0;

	const camX =
		THREE.MathUtils.lerp(-3.6, 0.35, camAct1) +
		THREE.MathUtils.lerp(0, -0.35, camAct3) +
		camShake;
	const camY =
		THREE.MathUtils.lerp(-1.25, 0.12, camAct1) +
		Math.sin(camAct3 * Math.PI) * 0.14 +
		camShake * 0.6;
	const camZ =
		THREE.MathUtils.lerp(8.6, 6.25, camAct1) +
		THREE.MathUtils.lerp(0, 0.85, camAct3);

	camera.position.set(camX, camY, camZ);
	camera.lookAt(0, 0.18, 0);
}
