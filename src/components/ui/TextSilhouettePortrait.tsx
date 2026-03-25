"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const CHARS = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+-=[]{}|;:,.<>/?~`\u2588\u2593\u2592\u2591";
const FONT_SIZE = 7;
const CHAR_W = 4;
const CHAR_H = 9;
const SUPER = 8; // super-sampling factor for sharpness detection

interface Props {
  imageSrc: string;
  width?: number;
  height?: number;
  /** [startX, startY, cropW, cropH] as fractions of image size */
  crop?: [number, number, number, number];
  /** Local std-dev threshold for "in-focus" detection (default 0.045) */
  sharpThreshold?: number;
}

interface Cell {
  char: string;
  rowFrac: number;
  alpha: number; // 0.5–1.0 based on brightness
}

export default function TextSilhouettePortrait({
  imageSrc,
  width = 520,
  height = 720,
  crop,
  sharpThreshold = 0.045,
}: Props) {
  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const cellsRef    = useRef<(Cell | null)[][] | null>(null);
  const progressRef = useRef(0); // 0 = warm orange-red, 1 = blue-cyan
  const hoveredRef  = useRef(false);
  const rafRef      = useRef<number | null>(null);

  // ── 3-D tilt ─────────────────────────────────────────────────────────────
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [10, -10]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [-6, 6]);

  // ── Render loop ───────────────────────────────────────────────────────────
  useEffect(() => {
    const cols = Math.floor(width / CHAR_W);
    const rows = Math.floor(height / CHAR_H);

    const loop = () => {
      const canvas = canvasRef.current;
      const cells  = cellsRef.current;

      if (canvas && cells) {
        const ctx = canvas.getContext("2d")!;
        const p   = progressRef.current;

        ctx.clearRect(0, 0, width, height);
        ctx.font         = `${FONT_SIZE}px "Courier New",Courier,monospace`;
        ctx.textBaseline = "top";

        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < cols; col++) {
            const cell = cells[row]?.[col];
            if (!cell) continue;

            const { char, rowFrac, alpha } = cell;

            // Warm (orange→red) at p=0
            const r1 = 255, g1 = Math.round(130 * (1 - rowFrac)), b1 = 0;
            // Cool (blue→cyan) at p=1
            const r2 = 0,   g2 = Math.round(80 + 140 * rowFrac),  b2 = 255;

            const r = Math.round(r1 + (r2 - r1) * p);
            const g = Math.round(g1 + (g2 - g1) * p);
            const b = Math.round(b1 + (b2 - b1) * p);

            ctx.shadowBlur  = 5;
            ctx.shadowColor = `rgba(${r},${g},${b},0.65)`;
            ctx.fillStyle   = `rgba(${r},${g},${b},${alpha})`;
            ctx.fillText(char, col * CHAR_W, row * CHAR_H);
          }
        }

        // Lerp toward hover target
        const target = hoveredRef.current ? 1 : 0;
        progressRef.current += (target - progressRef.current) * 0.05;
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [width, height]);

  // ── Image → cell grid (sharpness / depth-of-field based) ─────────────────
  useEffect(() => {
    const cols = Math.floor(width / CHAR_W);
    const rows = Math.floor(height / CHAR_H);
    const W    = cols * SUPER;
    const H    = rows * SUPER;

    const img = new window.Image();
    img.src   = imageSrc;

    img.onload = () => {
      const off = document.createElement("canvas");
      off.width  = W;
      off.height = H;
      const ctx = off.getContext("2d")!;

      if (crop) {
        const [fx, fy, fw, fh] = crop;
        ctx.drawImage(
          img,
          fx * img.naturalWidth,  fy * img.naturalHeight,
          fw * img.naturalWidth,  fh * img.naturalHeight,
          0, 0, W, H
        );
      } else {
        ctx.drawImage(img, 0, 0, W, H);
      }

      const { data } = ctx.getImageData(0, 0, W, H);
      const n = SUPER * SUPER;
      const grid: (Cell | null)[][] = [];

      for (let row = 0; row < rows; row++) {
        const rowArr: (Cell | null)[] = [];

        for (let col = 0; col < cols; col++) {
          // Compute mean luminance and std-dev over the SUPER×SUPER block
          let sum = 0, sumSq = 0;
          let rSum = 0, gSum = 0, bSum = 0;

          for (let dy = 0; dy < SUPER; dy++) {
            for (let dx = 0; dx < SUPER; dx++) {
              const px = col * SUPER + dx;
              const py = row * SUPER + dy;
              const i  = (py * W + px) * 4;
              const l  = (data[i] * 0.299 + data[i+1] * 0.587 + data[i+2] * 0.114) / 255;
              sum   += l;
              sumSq += l * l;
              rSum  += data[i];
              gSum  += data[i + 1];
              bSum  += data[i + 2];
            }
          }

          const mean   = sum / n;
          const stddev = Math.sqrt(Math.max(0, sumSq / n - mean * mean));
          const avgR = rSum / n, avgG = gSum / n, avgB = bSum / n;

          // Skin-tone heuristic: catches face/hands even in smooth (low-stddev) areas
          const isSkin = avgR > 100 && avgR > avgG && avgG > avgB
                      && avgR - avgB > 20
                      && mean > 0.25 && mean < 0.85;

          const sharp  = stddev > sharpThreshold;
          const skinPx = isSkin && stddev > 0.012;

          if (!sharp && !skinPx) { rowArr.push(null); continue; }

          // Alpha: brighter cells slightly more transparent for depth feel
          const alpha = mean > 0.7
            ? 0.5 + Math.random() * 0.2
            : mean > 0.4
            ? 0.7 + Math.random() * 0.25
            : 0.85 + Math.random() * 0.15;

          rowArr.push({
            char:    CHARS[Math.floor(Math.random() * CHARS.length)],
            rowFrac: row / rows,
            alpha,
          });
        }

        grid.push(rowArr);
      }

      cellsRef.current = grid;
    };
  }, [imageSrc, width, height, crop, sharpThreshold]);

  return (
    <div
      style={{ perspective: "1000px" }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - rect.left) / rect.width  - 0.5);
        my.set((e.clientY - rect.top)  / rect.height - 0.5);
      }}
      onMouseEnter={() => { hoveredRef.current = true; }}
      onMouseLeave={() => {
        hoveredRef.current = false;
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div style={{ rotateX, rotateY }}>
        <canvas
          ref={canvasRef}
          width={width}
          height={height}
          style={{ display: "block" }}
        />
      </motion.div>
    </div>
  );
}
