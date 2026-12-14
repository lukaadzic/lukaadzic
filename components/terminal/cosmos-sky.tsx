"use client";

import { useEffect, useRef } from "react";

/** Density ramp, faintest to brightest. Monospace glyphs only, so the field
 * reads as terminal output rather than an image. */
const RAMP = [" ", "·", "·", ".", ":", "-", "~"];
const STAR_GLYPHS = ["·", "+", "*"];
const FONT_PX = 13;
const LINE_PX = 18;
const FRAME_MS = 1000 / 30;

/** Integer hash → [0, 1). Deterministic per cell, so stars don't jump. */
function hash(x: number, y: number, z: number) {
	let h = (x * 374761393 + y * 668265263 + z * 2147483647) | 0;
	h = Math.imul(h ^ (h >>> 13), 1274126177);
	return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** Nebula density in [0, 1] at cell (x, y), time t. Domain-warped sine
 * waves: each layer's phase is bent by another wave, which turns straight
 * bands into slow, soft, folding ribbons — no lattice, so no blocky edges. */
function field(x: number, y: number, t: number, seed: number) {
	const wx = x + Math.sin(y * 0.11 + t * 0.21 + seed) * 6;
	const wy = y + Math.sin(x * 0.05 - t * 0.17) * 3;
	const a = Math.sin(wx * 0.06 + wy * 0.09 - t * 0.12 + seed);
	const b = Math.sin(wx * 0.025 - wy * 0.14 + t * 0.08);
	return Math.max(0, (a * 0.6 + b * 0.4 + 0.15) / 1.15);
}

/**
 * The shared cosmos backdrop: a monochrome ASCII nebula that drifts like slow
 * cloud, with sparse twinkling star glyphs. Used by BOTH the green light's
 * expanding-universe overlay (`universe-overlay.tsx`) AND the yellow light's
 * minimize splash (`minimize-dock.tsx`) — one cosmos, two eggs.
 *
 * Canvas, not DOM (a measured exception to the CSS-only motion rule): ~2-3k glyphs redrawn at 30fps would be thousands of
 * nodes otherwise. Hand-written (no library), paints on mount, pauses with
 * the tab (rAF), and under `prefers-reduced-motion` draws one still frame.
 */
export function CosmosSky() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !ctx) return;

		const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const seed = Math.floor(Math.random() * 1000);
		let cols = 0;
		let rows = 0;
		let cellW = 8;
		let frame = 0;
		let last = 0;

		const resize = () => {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			const { width, height } = canvas.getBoundingClientRect();
			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.font = `${FONT_PX}px ui-monospace, "SF Mono", Menlo, monospace`;
			ctx.textBaseline = "top";
			cellW = ctx.measureText("M").width || 8;
			cols = Math.ceil(width / cellW);
			rows = Math.ceil(height / LINE_PX);
		};

		const draw = (ms: number) => {
			const t = ms / 1000;
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			for (let y = 0; y < rows; y++) {
				for (let x = 0; x < cols; x++) {
					const cloud = field(x, y, t, seed) ** 2.2;
					const star = hash(x + seed, y, 7);
					let glyph = "";
					let alpha = 0;
					if (star > 0.994) {
						const twinkle = 0.5 + 0.5 * Math.sin(t * (0.6 + star) + star * 90);
						glyph = STAR_GLYPHS[Math.floor(hash(x, y + seed, 3) * 3)];
						alpha = 0.2 + twinkle * 0.5;
					} else if (cloud > 0.06) {
						// Alpha follows density continuously, so the ribbon edges
						// feather out instead of stopping at a hard contour.
						glyph =
							RAMP[Math.min(RAMP.length - 1, Math.floor(cloud * RAMP.length))];
						alpha = cloud * 0.28;
					}
					if (!glyph || glyph === " ") continue;
					ctx.fillStyle = `rgba(237, 237, 237, ${alpha.toFixed(3)})`;
					ctx.fillText(glyph, x * cellW, y * LINE_PX);
				}
			}
		};

		const loop = (ms: number) => {
			frame = requestAnimationFrame(loop);
			if (ms - last < FRAME_MS) return;
			last = ms;
			draw(ms);
		};

		resize();
		const observer = new ResizeObserver(() => {
			resize();
			draw(performance.now());
		});
		observer.observe(canvas);
		draw(performance.now());
		if (!still) frame = requestAnimationFrame(loop);

		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
		};
	}, []);

	return (
		<div aria-hidden="true" className="cosmos-sky absolute inset-0">
			<canvas ref={canvasRef} className="cosmos-canvas" />
		</div>
	);
}
