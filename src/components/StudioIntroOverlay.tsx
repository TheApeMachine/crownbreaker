import type React from "react";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { soundEngine } from "../audio/soundEngine";
import {
	APE_MACHINE_INTRO_DURATION_SEC,
	buildApeMachineIntroScene,
	updateApeMachineIntro,
} from "../three/apeMachineIntroBuilder";

interface StudioIntroOverlayProps {
	onComplete: () => void;
}

const INTRO_DURATION_SEC = APE_MACHINE_INTRO_DURATION_SEC;

export const StudioIntroOverlay: React.FC<StudioIntroOverlayProps> = ({
	onComplete,
}) => {
	const mountRef = useRef<HTMLDivElement | null>(null);
	const completedRef = useRef(false);
	const [wordmarkVisible, setWordmarkVisible] = useState(false);
	const [fadeOut, setFadeOut] = useState(false);
	const [webglFallback, setWebglFallback] = useState(false);

	const finish = () => {
		if (completedRef.current) return;
		completedRef.current = true;
		onComplete();
	};

	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (
				e.key === "Escape" ||
				e.key === " " ||
				e.key === "Enter"
			) {
				e.preventDefault();
				finish();
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);

	useEffect(() => {
		const container = mountRef.current;
		if (!container) return;

		const wordmarkTimer = window.setTimeout(
			() => setWordmarkVisible(true),
			2680,
		);
		const fadeTimer = window.setTimeout(
			() => setFadeOut(true),
			(INTRO_DURATION_SEC - 0.75) * 1000,
		);

		let renderer: THREE.WebGLRenderer | null = null;
		let pmrem: THREE.PMREMGenerator | null = null;
		let envRT: THREE.WebGLRenderTarget | null = null;

		const probeSoftwareGl = (): boolean => {
			try {
				const c = document.createElement("canvas");
				const gl = c.getContext("webgl2") || c.getContext("webgl");
				if (!gl) return true;
				const dbg = gl.getExtension("WEBGL_debug_renderer_info");
				const str = dbg
					? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL))
					: String(gl.getParameter(gl.RENDERER) || "");
				return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(str);
			} catch {
				return false;
			}
		};
		const isSoftwareGl = probeSoftwareGl();

		try {
			renderer = new THREE.WebGLRenderer({
				antialias: !isSoftwareGl,
				alpha: false,
				powerPreference: "high-performance",
			});
		} catch {
			setWebglFallback(true);
		}

		if (!renderer) {
			const doneTimer = window.setTimeout(finish, INTRO_DURATION_SEC * 1000);
			return () => {
				window.clearTimeout(wordmarkTimer);
				window.clearTimeout(fadeTimer);
				window.clearTimeout(doneTimer);
			};
		}

		renderer.setPixelRatio(
			isSoftwareGl ? 0.75 : Math.min(window.devicePixelRatio || 1, 2),
		);
		renderer.setSize(
			container.clientWidth || window.innerWidth,
			container.clientHeight || window.innerHeight,
		);
		renderer.toneMapping = THREE.ACESFilmicToneMapping;
		renderer.toneMappingExposure = 1.15;
		renderer.setClearColor(0x000000, 1);
		container.innerHTML = "";
		container.appendChild(renderer.domElement);

		const scene = new THREE.Scene();
		scene.background = new THREE.Color(0x000000);
		scene.fog = new THREE.FogExp2(0x000000, 0.055);

		if (!isSoftwareGl) {
			pmrem = new THREE.PMREMGenerator(renderer);
			envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
			scene.environment = envRT.texture;
		}

		const camera = new THREE.PerspectiveCamera(
			42,
			(container.clientWidth || window.innerWidth) /
				Math.max(1, container.clientHeight || window.innerHeight),
			0.1,
			60,
		);

		const rig = buildApeMachineIntroScene(scene);

		const handleResize = () => {
			if (!renderer || !container) return;
			const w = container.clientWidth || window.innerWidth;
			const h = Math.max(1, container.clientHeight || window.innerHeight);
			camera.aspect = w / h;
			camera.updateProjectionMatrix();
			renderer.setSize(w, h);
		};
		window.addEventListener("resize", handleResize);

		// Play subtle intro sting if audio is already allowed
		try {
			soundEngine.playStudioIntroSting();
		} catch {
			// Autoplay policies may defer Web Audio until gesture
		}

		let disposed = false;
		let rafId = 0;
		const startMs = performance.now();

		const afterDraw = (fn: () => void) => {
			if (isSoftwareGl) {
				setTimeout(() => {
					if (!disposed) rafId = requestAnimationFrame(fn);
				}, 150);
			} else {
				rafId = requestAnimationFrame(fn);
			}
		};

		const animate = () => {
			if (disposed || completedRef.current) return;
			const elapsed = (performance.now() - startMs) / 1000;
			updateApeMachineIntro(rig, camera, elapsed);
			renderer?.render(scene, camera);

			if (elapsed >= INTRO_DURATION_SEC) {
				finish();
				return;
			}
			afterDraw(animate);
		};

		// Render opening cinematic frame immediately
		updateApeMachineIntro(rig, camera, 0.08);
		renderer.render(scene, camera);
		afterDraw(animate);

		return () => {
			disposed = true;
			window.clearTimeout(wordmarkTimer);
			window.clearTimeout(fadeTimer);
			cancelAnimationFrame(rafId);
			window.removeEventListener("resize", handleResize);
			rig.dispose();
			envRT?.dispose();
			pmrem?.dispose();
			renderer?.dispose();
		};
	}, []);

	return (
		<div
			onClick={finish}
			role="button"
			tabIndex={0}
			onKeyDown={(e) => {
				if (e.key === "Enter" || e.key === " ") finish();
			}}
			className={`fixed inset-0 z-50 bg-black flex flex-col items-center justify-end select-none cursor-pointer transition-opacity duration-500 ${
				fadeOut ? "opacity-0" : "opacity-100"
			}`}
		>
			{/* Full-bleed 3D WebGL Studio Logo Canvas */}
			<div ref={mountRef} className="absolute inset-0" />

			{/* Fallback if WebGL unavailable */}
			{webglFallback && (
				<div className="absolute inset-0 flex items-center justify-center">
					<img
						src="/assets/aistudio/TheApeMachine_1fc24c4d.png"
						alt="The Ape Machine"
						className="w-56 h-56 object-contain"
					/>
				</div>
			)}

			{/* Studio Wordmark Lockup revealed once the 3D monolith locks into place */}
			<div
				className={`relative z-10 mb-7 flex flex-col items-center gap-1.5 transition-all duration-700 ${
					wordmarkVisible
						? "opacity-100 translate-y-0"
						: "opacity-0 translate-y-4"
				}`}
			>
				<div className="font-mono text-[11px] uppercase tracking-[0.48em] text-zinc-400">
					A Production By
				</div>
				<h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-[0.34em] text-white uppercase">
					The Ape Machine
				</h1>
				<div
					className={`h-px bg-gradient-to-r from-transparent via-amber-300/80 to-transparent mt-1 transition-all duration-1000 ${
						wordmarkVisible ? "w-44 opacity-100" : "w-0 opacity-0"
					}`}
				/>
			</div>

			{/* Subtle skip cue in bottom corner */}
			<div className="relative z-10 mb-4 text-[11px] font-mono tracking-[0.2em] uppercase text-zinc-600">
				Click or press Space to skip
			</div>
		</div>
	);
};
