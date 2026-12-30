import * as THREE from "three";

export interface ApeMachineIntroRig {
	root: THREE.Group;
	monolithGroup: THREE.Group;
	crownMesh: THREE.Mesh;
	leftWingMesh: THREE.Mesh;
	rightWingMesh: THREE.Mesh;
	leftWedgeMesh: THREE.Mesh;
	irisRingGroup: THREE.Group;
	outerMechanicalRing: THREE.Mesh;
	coreGlowMesh: THREE.Mesh;
	sweepLight: THREE.PointLight;
	rimLightLeft: THREE.DirectionalLight;
	rimLightRight: THREE.DirectionalLight;
	dustPoints: THREE.Points;
	dispose: () => void;
}

/**
 * Builds the iconic 3D extruded monolith sculpture for "The Ape Machine" studio logo,
 * faithfully matching the silhouette of /assets/aistudio/TheApeMachine_1fc24c4d.png:
 * - Upper crisp white geometric diamond crown with centered circular porthole cutout
 * - Left & right swept gunmetal-slate wings forming a sharp unbroken A-frame edge
 * - Symmetric bottom triangular notches on both wings, with the left notch filled crisp white
 * - Precision mechanical iris & bevels catching dramatic rim lighting
 */
export function buildApeMachineIntroScene(
	scene: THREE.Scene,
): ApeMachineIntroRig {
	const root = new THREE.Group();
	const monolithGroup = new THREE.Group();
	monolithGroup.position.set(0, 0.35, 0);
	root.add(monolithGroup);

	const geometries: THREE.BufferGeometry[] = [];
	const materials: THREE.Material[] = [];

	const extrudeSettings: THREE.ExtrudeGeometryOptions = {
		depth: 0.42,
		bevelEnabled: true,
		bevelThickness: 0.045,
		bevelSize: 0.032,
		bevelSegments: 4,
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

	const whiteCeramicMat = new THREE.MeshStandardMaterial({
		color: 0xf4f6fa,
		metalness: 0.18,
		roughness: 0.24,
		emissive: 0x1e2430,
		emissiveIntensity: 0.16,
	});
	materials.push(whiteCeramicMat);

	const crownMesh = new THREE.Mesh(crownGeo, whiteCeramicMat);
	monolithGroup.add(crownMesh);

	// Machined dark metallic sleeve lining the circular eye cutout
	const sleeveGeo = new THREE.CylinderGeometry(0.305, 0.305, 0.54, 40, 1, true);
	sleeveGeo.rotateX(Math.PI / 2);
	geometries.push(sleeveGeo);
	const darkSleeveMat = new THREE.MeshStandardMaterial({
		color: 0x141821,
		metalness: 0.85,
		roughness: 0.28,
		side: THREE.DoubleSide,
	});
	materials.push(darkSleeveMat);
	const sleeveMesh = new THREE.Mesh(sleeveGeo, darkSleeveMat);
	sleeveMesh.position.set(0, 0.32, 0);
	crownMesh.add(sleeveMesh);

	// 2. Left Swept Wing (Dark Gunmetal Slate #555555)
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
		depth: 0.36,
	});
	leftWingGeo.translate(0, 0, -0.18);
	geometries.push(leftWingGeo);

	const gunmetalMat = new THREE.MeshStandardMaterial({
		color: 0x575b63,
		metalness: 0.68,
		roughness: 0.32,
		emissive: 0x111318,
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
		depth: 0.36,
	});
	rightWingGeo.translate(0, 0, -0.18);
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
		depth: 0.4,
	});
	leftWedgeGeo.translate(0, 0, -0.2);
	geometries.push(leftWedgeGeo);

	const leftWedgeMat = new THREE.MeshStandardMaterial({
		color: 0xffffff,
		metalness: 0.22,
		roughness: 0.2,
		emissive: 0x334155,
		emissiveIntensity: 0.22,
	});
	materials.push(leftWedgeMat);

	const leftWedgeMesh = new THREE.Mesh(leftWedgeGeo, leftWedgeMat);
	monolithGroup.add(leftWedgeMesh);

	// 5. Mechanical Precision Iris Assembly inside the Porthole
	const irisRingGroup = new THREE.Group();
	irisRingGroup.position.set(0, 0.32, -0.14);
	monolithGroup.add(irisRingGroup);

	const irisTorusGeo = new THREE.TorusGeometry(0.285, 0.022, 12, 36);
	geometries.push(irisTorusGeo);
	const chromeMat = new THREE.MeshStandardMaterial({
		color: 0xcbd5e1,
		metalness: 0.92,
		roughness: 0.16,
	});
	materials.push(chromeMat);
	const irisTorus = new THREE.Mesh(irisTorusGeo, chromeMat);
	irisRingGroup.add(irisTorus);

	const bladeGeo = new THREE.BoxGeometry(0.14, 0.04, 0.03);
	geometries.push(bladeGeo);
	for (let i = 0; i < 8; i++) {
		const angle = (i / 8) * Math.PI * 2;
		const blade = new THREE.Mesh(bladeGeo, darkSleeveMat);
		blade.position.set(Math.cos(angle) * 0.23, Math.sin(angle) * 0.23, 0);
		blade.rotation.z = angle + 0.45;
		irisRingGroup.add(blade);
	}

	// Subtle outer precision halo ring behind the monolith
	const outerRingGeo = new THREE.TorusGeometry(2.18, 0.012, 8, 96);
	geometries.push(outerRingGeo);
	const outerRingMat = new THREE.MeshBasicMaterial({
		color: 0x94a3b8,
		transparent: true,
		opacity: 0.22,
	});
	materials.push(outerRingMat);
	const outerMechanicalRing = new THREE.Mesh(outerRingGeo, outerRingMat);
	outerMechanicalRing.position.set(0, 0.05, -0.65);
	monolithGroup.add(outerMechanicalRing);

	// Subtle aperture core glint
	const coreGeo = new THREE.CircleGeometry(0.24, 32);
	geometries.push(coreGeo);
	const coreMat = new THREE.MeshBasicMaterial({
		color: 0xf8fafc,
		transparent: true,
		opacity: 0.0,
	});
	materials.push(coreMat);
	const coreGlowMesh = new THREE.Mesh(coreGeo, coreMat);
	coreGlowMesh.position.set(0, 0.32, -0.22);
	monolithGroup.add(coreGlowMesh);

	// 6. Obsidian Studio Floor Plane for Grounded Depth
	const floorGeo = new THREE.PlaneGeometry(32, 32);
	floorGeo.rotateX(-Math.PI / 2);
	geometries.push(floorGeo);
	const floorMat = new THREE.MeshStandardMaterial({
		color: 0x05060a,
		metalness: 0.72,
		roughness: 0.28,
	});
	materials.push(floorMat);
	const floorMesh = new THREE.Mesh(floorGeo, floorMat);
	floorMesh.position.set(0, -1.65, 0);
	root.add(floorMesh);

	// 7. Ambient Metallic Dust Particles
	const dustCount = 90;
	const dustPositions = new Float32Array(dustCount * 3);
	for (let i = 0; i < dustCount; i++) {
		dustPositions[i * 3 + 0] = (Math.random() - 0.5) * 10;
		dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 6;
		dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.2;
	}
	const dustGeo = new THREE.BufferGeometry();
	dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
	geometries.push(dustGeo);
	const dustMat = new THREE.PointsMaterial({
		color: 0xdbeafe,
		size: 0.045,
		transparent: true,
		opacity: 0.45,
	});
	materials.push(dustMat);
	const dustPoints = new THREE.Points(dustGeo, dustMat);
	root.add(dustPoints);

	// 8. Dramatic 3-Point Studio Lighting + Moving Specular Sweep Light
	const ambient = new THREE.AmbientLight(0xdbeafe, 0.55);
	const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
	keyLight.position.set(3.2, 4.8, 5.5);

	const rimLightLeft = new THREE.DirectionalLight(0x93c5fd, 1.9);
	rimLightLeft.position.set(-5.5, 2.5, -2.0);

	const rimLightRight = new THREE.DirectionalLight(0xfde68a, 1.45);
	rimLightRight.position.set(5.5, -1.0, -2.5);

	const sweepLight = new THREE.PointLight(0xffffff, 3.8, 12, 1.6);
	sweepLight.position.set(-4.5, 2.0, 2.4);

	root.add(ambient, keyLight, rimLightLeft, rimLightRight, sweepLight);
	scene.add(root);

	return {
		root,
		monolithGroup,
		crownMesh,
		leftWingMesh,
		rightWingMesh,
		leftWedgeMesh,
		irisRingGroup,
		outerMechanicalRing,
		coreGlowMesh,
		sweepLight,
		rimLightLeft,
		rimLightRight,
		dustPoints,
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

function easeInOutQuad(t: number): number {
	const clamped = Math.max(0, Math.min(1, t));
	return clamped < 0.5
		? 2 * clamped * clamped
		: 1 - (-2 * clamped + 2) ** 2 / 2;
}

/**
 * Choreographs the 4.5-second 3D intro sequence for The Ape Machine logo.
 */
export function updateApeMachineIntro(
	rig: ApeMachineIntroRig,
	camera: THREE.PerspectiveCamera,
	elapsedSec: number,
) {
	// Phase 1 (0.0 - 1.35s): Mechanical pieces glide into lock
	const assembleCrown = easeOutCubic(elapsedSec / 1.15);
	const assembleWings = easeOutCubic((elapsedSec - 0.25) / 1.05);
	const assembleWedge = easeOutCubic((elapsedSec - 0.85) / 0.65);

	rig.crownMesh.position.set(0, (1 - assembleCrown) * 2.2, (1 - assembleCrown) * -2.8);
	rig.leftWingMesh.position.set(-(1 - assembleWings) * 2.6, -(1 - assembleWings) * 0.8, 0);
	rig.rightWingMesh.position.set((1 - assembleWings) * 2.6, -(1 - assembleWings) * 0.8, 0);
	rig.leftWedgeMesh.position.set(0, -(1 - assembleWedge) * 1.9, (1 - assembleWedge) * 1.1);

	// Crisp micro-recoil when the bottom-left white wedge locks in at t ~ 1.5s
	const impactDelta = Math.max(0, elapsedSec - 1.48);
	const recoil =
		impactDelta < 0.35
			? Math.sin(impactDelta * 26) * Math.exp(-impactDelta * 9) * 0.045
			: 0;
	rig.monolithGroup.position.set(0, 0.56 + recoil, 0);

	// Subtle majestic turntable motion after lock
	const spinPhase = easeInOutQuad(Math.min(1, elapsedSec / 2.2));
	const idleFloat = Math.sin(elapsedSec * 1.1) * 0.06;
	rig.monolithGroup.rotation.y = (1 - spinPhase) * -0.62 + Math.sin(elapsedSec * 0.55) * 0.1;
	rig.monolithGroup.rotation.x = (1 - spinPhase) * 0.16 + idleFloat * 0.25;

	// Iris aperture rotation & brief pulse on lock
	rig.irisRingGroup.rotation.z = elapsedSec * 1.15;
	rig.outerMechanicalRing.rotation.z = -elapsedSec * 0.22;
	const coreMat = rig.coreGlowMesh.material as THREE.MeshBasicMaterial;
	coreMat.opacity =
		impactDelta > 0 && impactDelta < 0.9
			? Math.sin((impactDelta / 0.9) * Math.PI) * 0.72
			: 0;

	// Specular sweep light gliding across the beveled edges from t = 1.4s to 3.4s
	const sweepT = easeInOutQuad((elapsedSec - 1.35) / 1.9);
	rig.sweepLight.position.set(
		THREE.MathUtils.lerp(-4.8, 4.8, sweepT),
		1.8 + Math.sin(sweepT * Math.PI) * 1.1,
		2.6,
	);

	// Dust drift
	rig.dustPoints.rotation.y = elapsedSec * 0.05;

	// Dramatic hero camera sweep from low left angle to stately centered portrait
	const camT = easeOutCubic(elapsedSec / 2.4);
	camera.position.set(
		THREE.MathUtils.lerp(-2.2, 0, camT),
		THREE.MathUtils.lerp(-0.85, 0.12, camT),
		THREE.MathUtils.lerp(7.6, 6.45, camT),
	);
	camera.lookAt(0, 0.12, 0);
}
