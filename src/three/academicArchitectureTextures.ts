import * as THREE from "three";

const facadeCache = new Map<string, THREE.CanvasTexture>();
let _brickTex: THREE.CanvasTexture | null = null;
let _limestoneTex: THREE.CanvasTexture | null = null;
let _slateRoofTex: THREE.CanvasTexture | null = null;
let _plasterTex: THREE.CanvasTexture | null = null;
let _wetAsphaltTex: THREE.CanvasTexture | null = null;
let _kitchenTileTex: THREE.CanvasTexture | null = null;
let _awningTex: THREE.CanvasTexture | null = null;

/** Procedural Georgian red-brown brick masonry texture with mortar joints & subtle weathering. */
export function getSharedBrickTexture(): THREE.CanvasTexture {
	if (_brickTex) return _brickTex;
	const w = 512;
	const h = 512;
	const canvas = document.createElement("canvas");
	canvas.width = w;
	canvas.height = h;
	const ctx = canvas.getContext("2d")!;

	// Mortar bed
	ctx.fillStyle = "#8a8178";
	ctx.fillRect(0, 0, w, h);

	const brickW = 64;
	const brickH = 24;
	const tones = ["#7d3528", "#6d2d22", "#8b3f2f", "#733024", "#64281e", "#874433"];
	let seed = 42;
	const rand = () => {
		seed = (seed * 16807) % 2147483647;
		return (seed - 1) / 2147483646;
	};

	for (let row = 0; row < h / brickH; row++) {
		const y = row * brickH;
		const offset = (row % 2) * (brickW * 0.5);
		for (let col = -1; col <= w / brickW + 1; col++) {
			const x = col * brickW + offset;
			ctx.fillStyle = tones[Math.floor(rand() * tones.length)];
			ctx.fillRect(x + 2, y + 2, brickW - 4, brickH - 4);

			// Subtle weathered top highlight & dark lower bevel
			ctx.fillStyle = "rgba(255,235,220,0.08)";
			ctx.fillRect(x + 2, y + 2, brickW - 4, 3);
			ctx.fillStyle = "rgba(15,8,6,0.18)";
			ctx.fillRect(x + 2, y + brickH - 5, brickW - 4, 3);
		}
	}

	const tex = new THREE.CanvasTexture(canvas);
	tex.colorSpace = THREE.SRGBColorSpace;
	tex.wrapS = THREE.RepeatWrapping;
	tex.wrapT = THREE.RepeatWrapping;
	tex.repeat.set(4, 2);
	tex.anisotropy = 8;
	tex.needsUpdate = true;
	_brickTex = tex;
	return tex;
}

/** Procedural cut ashlar limestone block texture for porticos, quoins, and civic halls. */
export function getSharedLimestoneTexture(): THREE.CanvasTexture {
	if (_limestoneTex) return _limestoneTex;
	const size = 512;
	const canvas = document.createElement("canvas");
	canvas.width = size;
	canvas.height = size;
	const ctx = canvas.getContext("2d")!;

	ctx.fillStyle = "#c8c2b6";
	ctx.fillRect(0, 0, size, size);

	const blockW = 128;
	const blockH = 64;
	const tones = ["#d4cec2", "#cbc4b7", "#dad5ca", "#c3bcb0"];
	let idx = 0;
	for (let row = 0; row < size / blockH; row++) {
		const y = row * blockH;
		const off = (row % 2) * (blockW * 0.5);
		for (let col = -1; col <= size / blockW + 1; col++) {
			const x = col * blockW + off;
			ctx.fillStyle = tones[idx++ % tones.length];
			ctx.fillRect(x + 2, y + 2, blockW - 4, blockH - 4);
			ctx.strokeStyle = "rgba(70,64,56,0.32)";
			ctx.lineWidth = 2;
			ctx.strokeRect(x + 1, y + 1, blockW - 2, blockH - 2);
		}
	}

	const tex = new THREE.CanvasTexture(canvas);
	tex.colorSpace = THREE.SRGBColorSpace;
	tex.wrapS = THREE.RepeatWrapping;
	tex.wrapT = THREE.RepeatWrapping;
	tex.repeat.set(2, 2);
	tex.anisotropy = 8;
	tex.needsUpdate = true;
	_limestoneTex = tex;
	return tex;
}

/** Procedural overlapping architectural slate roof shingle texture. */
export function getSharedSlateRoofTexture(): THREE.CanvasTexture {
	if (_slateRoofTex) return _slateRoofTex;
	const size = 512;
	const canvas = document.createElement("canvas");
	canvas.width = size;
	canvas.height = size;
	const ctx = canvas.getContext("2d")!;

	ctx.fillStyle = "#1e293b";
	ctx.fillRect(0, 0, size, size);

	const sw = 32;
	const sh = 24;
	const tones = ["#283548", "#1f2a3a", "#324156", "#253142", "#2e3c50"];
	let k = 0;
	for (let row = 0; row < size / sh; row++) {
		const y = row * sh;
		const off = (row % 2) * (sw * 0.5);
		for (let col = -1; col <= size / sw + 1; col++) {
			const x = col * sw + off;
			ctx.fillStyle = tones[k++ % tones.length];
			ctx.fillRect(x + 1, y + 1, sw - 2, sh - 2);
			ctx.fillStyle = "rgba(8,12,20,0.45)";
			ctx.fillRect(x, y + sh - 3, sw, 3);
		}
	}

	const tex = new THREE.CanvasTexture(canvas);
	tex.colorSpace = THREE.SRGBColorSpace;
	tex.wrapS = THREE.RepeatWrapping;
	tex.wrapT = THREE.RepeatWrapping;
	tex.repeat.set(6, 4);
	tex.anisotropy = 8;
	tex.needsUpdate = true;
	_slateRoofTex = tex;
	return tex;
}

/** Warm cream academic/domestic interior plaster wall texture with subtle stucco variation. */
export function getSharedInteriorPlasterTexture(): THREE.CanvasTexture {
	if (_plasterTex) return _plasterTex;
	const size = 256;
	const canvas = document.createElement("canvas");
	canvas.width = size;
	canvas.height = size;
	const ctx = canvas.getContext("2d")!;

	ctx.fillStyle = "#d9d0be";
	ctx.fillRect(0, 0, size, size);

	let seed = 9187;
	const rand = () => {
		seed = (seed * 16807) % 2147483647;
		return (seed - 1) / 2147483646;
	};
	for (let i = 0; i < 2400; i++) {
		const x = rand() * size;
		const y = rand() * size;
		ctx.fillStyle =
			rand() > 0.5 ? "rgba(255,250,240,0.14)" : "rgba(110,95,78,0.1)";
		ctx.fillRect(x, y, 3, 2);
	}

	const tex = new THREE.CanvasTexture(canvas);
	tex.colorSpace = THREE.SRGBColorSpace;
	tex.wrapS = THREE.RepeatWrapping;
	tex.wrapT = THREE.RepeatWrapping;
	tex.repeat.set(3, 2);
	tex.anisotropy = 8;
	tex.needsUpdate = true;
	_plasterTex = tex;
	return tex;
}

/** Rain-damp asphalt texture with subtle gravel aggregate and wet reflection variation. */
export function getSharedWetAsphaltTexture(): THREE.CanvasTexture {
	if (_wetAsphaltTex) return _wetAsphaltTex;
	const size = 512;
	const canvas = document.createElement("canvas");
	canvas.width = size;
	canvas.height = size;
	const ctx = canvas.getContext("2d")!;

	ctx.fillStyle = "#1c2028";
	ctx.fillRect(0, 0, size, size);

	let seed = 7711;
	const rand = () => {
		seed = (seed * 16807) % 2147483647;
		return (seed - 1) / 2147483646;
	};
	// Subtle damp tire-track bands
	ctx.fillStyle = "rgba(10,14,22,0.35)";
	ctx.fillRect(0, 110, size, 70);
	ctx.fillRect(0, 330, size, 70);

	for (let i = 0; i < 4000; i++) {
		const x = rand() * size;
		const y = rand() * size;
		ctx.fillStyle =
			rand() > 0.5 ? "rgba(148,163,184,0.08)" : "rgba(2,6,14,0.22)";
		ctx.fillRect(x, y, 2, 2);
	}

	const tex = new THREE.CanvasTexture(canvas);
	tex.colorSpace = THREE.SRGBColorSpace;
	tex.wrapS = THREE.RepeatWrapping;
	tex.wrapT = THREE.RepeatWrapping;
	tex.repeat.set(8, 2);
	tex.anisotropy = 8;
	tex.needsUpdate = true;
	_wetAsphaltTex = tex;
	return tex;
}

/** Warm ivory & slate kitchen/bathroom ceramic tile floor texture. */
export function getSharedKitchenTileTexture(): THREE.CanvasTexture {
	if (_kitchenTileTex) return _kitchenTileTex;
	const size = 256;
	const canvas = document.createElement("canvas");
	canvas.width = size;
	canvas.height = size;
	const ctx = canvas.getContext("2d")!;

	const tile = 32;
	for (let y = 0; y < size; y += tile) {
		for (let x = 0; x < size; x += tile) {
			const alt = ((x + y) / tile) % 2 === 0;
			ctx.fillStyle = alt ? "#d8d1c2" : "#94a39c";
			ctx.fillRect(x, y, tile, tile);
			ctx.strokeStyle = "#64748b";
			ctx.lineWidth = 1.5;
			ctx.strokeRect(x, y, tile, tile);
		}
	}

	const tex = new THREE.CanvasTexture(canvas);
	tex.colorSpace = THREE.SRGBColorSpace;
	tex.wrapS = THREE.RepeatWrapping;
	tex.wrapT = THREE.RepeatWrapping;
	tex.repeat.set(4, 4);
	tex.anisotropy = 8;
	tex.needsUpdate = true;
	_kitchenTileTex = tex;
	return tex;
}

/** Striped teal-and-cream canvas awning texture for Perseus Dry Cleaners storefront. */
export function getSharedAwningTexture(): THREE.CanvasTexture {
	if (_awningTex) return _awningTex;
	const size = 256;
	const canvas = document.createElement("canvas");
	canvas.width = size;
	canvas.height = size;
	const ctx = canvas.getContext("2d")!;

	const stripe = 32;
	for (let x = 0; x < size; x += stripe) {
		ctx.fillStyle = (x / stripe) % 2 === 0 ? "#0f766e" : "#f5f0e1";
		ctx.fillRect(x, 0, stripe, size);
	}
	// Subtle bottom valance trim
	ctx.fillStyle = "#115e59";
	ctx.fillRect(0, size - 24, size, 24);

	const tex = new THREE.CanvasTexture(canvas);
	tex.colorSpace = THREE.SRGBColorSpace;
	tex.wrapS = THREE.RepeatWrapping;
	tex.wrapT = THREE.ClampToEdgeWrapping;
	tex.repeat.set(3, 1);
	tex.anisotropy = 8;
	tex.needsUpdate = true;
	_awningTex = tex;
	return tex;
}

/**
 * Generates a realistic multi-pane architectural facade texture (masonry + recessed
 * mullions + stone sills + organically varied warm/cool/dark interior windows)
 * so city buildings look grounded and detailed instead of glowing flat strips.
 */
export function getCityBuildingFacadeTexture(
	wallHex: number,
	style: string,
): THREE.CanvasTexture {
	const key = `${wallHex}_${style}`;
	const existing = facadeCache.get(key);
	if (existing) return existing;

	const w = 512;
	const h = 512;
	const canvas = document.createElement("canvas");
	canvas.width = w;
	canvas.height = h;
	const ctx = canvas.getContext("2d")!;

	const baseColor = new THREE.Color(wallHex);
	const r = Math.round(baseColor.r * 255);
	const g = Math.round(baseColor.g * 255);
	const b = Math.round(baseColor.b * 255);
	ctx.fillStyle = `rgb(${r},${g},${b})`;
	ctx.fillRect(0, 0, w, h);

	// Subtle horizontal masonry coursing lines
	ctx.fillStyle = "rgba(0,0,0,0.12)";
	for (let y = 0; y < h; y += 16) {
		ctx.fillRect(0, y, w, 2);
	}

	const cols = style === "SUBURBAN_HOME" ? 3 : 5;
	const rows = style === "SUBURBAN_HOME" ? 2 : 4;
	const cellW = w / cols;
	const cellH = h / rows;

	let seed = (wallHex & 0xffff) + cols * 97 + rows * 31;
	const rand = () => {
		seed = (seed * 16807) % 2147483647;
		return (seed - 1) / 2147483646;
	};

	for (let row = 0; row < rows; row++) {
		for (let col = 0; col < cols; col++) {
			const padX = cellW * 0.2;
			const padY = cellH * 0.2;
			const wx = col * cellW + padX;
			const wy = row * cellH + padY;
			const ww = cellW - padX * 2;
			const wh = cellH - padY * 2;

			// Stone lintel & sill
			ctx.fillStyle = "#cbd5e1";
			ctx.fillRect(wx - 4, wy - 7, ww + 8, 6);
			ctx.fillRect(wx - 5, wy + wh + 1, ww + 10, 7);

			// Recessed window frame
			ctx.fillStyle = "#1e293b";
			ctx.fillRect(wx - 2, wy - 2, ww + 4, wh + 4);

			// Organic lighting variation per room (warm amber, soft sky office, or unlit evening glass)
			const roll = rand();
			if (roll < 0.48) {
				const grad = ctx.createLinearGradient(wx, wy, wx, wy + wh);
				grad.addColorStop(0, "#fde68a");
				grad.addColorStop(1, "#b45309");
				ctx.fillStyle = grad;
			} else if (roll < 0.72) {
				const grad = ctx.createLinearGradient(wx, wy, wx, wy + wh);
				grad.addColorStop(0, style === "DOWNTOWN_MIDRISE" ? "#bae6fd" : "#fef3c7");
				grad.addColorStop(1, style === "DOWNTOWN_MIDRISE" ? "#1e3a5f" : "#78350f");
				ctx.fillStyle = grad;
			} else {
				const grad = ctx.createLinearGradient(wx, wy, wx, wy + wh);
				grad.addColorStop(0, "#1e293b");
				grad.addColorStop(1, "#0f172a");
				ctx.fillStyle = grad;
			}
			ctx.fillRect(wx, wy, ww, wh);

			// Window mullions (crossbars)
			ctx.fillStyle = "#334155";
			ctx.fillRect(wx + ww * 0.5 - 2, wy, 4, wh);
			ctx.fillRect(wx, wy + wh * 0.45 - 2, ww, 4);
		}
	}

	const tex = new THREE.CanvasTexture(canvas);
	tex.colorSpace = THREE.SRGBColorSpace;
	tex.wrapS = THREE.RepeatWrapping;
	tex.wrapT = THREE.RepeatWrapping;
	tex.anisotropy = 8;
	tex.needsUpdate = true;
	facadeCache.set(key, tex);
	return tex;
}
