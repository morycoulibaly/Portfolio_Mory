"use client";

import { useEffect, useRef } from "react";

export function InteractiveOrb() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const host = canvas.parentElement;
    if (!ctx || !host) return;
    const points = Array.from({ length: 480 }, (_, i) => {
      const y = 1 - (i / 479) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = Math.PI * (3 - Math.sqrt(5)) * i;
      return { x: Math.cos(a) * r, y, z: Math.sin(a) * r };
    });
    let w = 0, h = 0, frame = 0, spin = 0, tx = 0, ty = 0, px = 0, py = 0;
    let pointColor = "176,245,224";
    let lightMode = false;
    const shell = host.closest<HTMLElement>(".site-shell");
    const updateTheme = () => {
      const accent = shell ? getComputedStyle(shell).getPropertyValue("--lime").trim() : "#b0f5e0";
      const match = accent.match(/^#([\da-f]{3}|[\da-f]{6})$/i);
      if (match) {
        const hex = match[1].length === 3 ? match[1].split("").map((digit) => digit + digit).join("") : match[1];
        pointColor = `${parseInt(hex.slice(0, 2), 16)},${parseInt(hex.slice(2, 4), 16)},${parseInt(hex.slice(4, 6), 16)}`;
      }
      lightMode = shell?.dataset.theme === "light";
    };
    const resize = () => {
      const box = host.getBoundingClientRect();
      w = box.width || window.innerWidth; h = box.height || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const move = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      tx = ((event.clientX - box.left) / box.width - .5) * .7;
      ty = ((event.clientY - box.top) / box.height - .5) * .7;
    };
    const draw = () => {
      px += (tx - px) * .035; py += (ty - py) * .035; spin += .0025; ctx.clearRect(0, 0, w, h);
      const cx = w * .54, cy = h * .5, radius = Math.min(w, h) * .36;
      const cyaw = Math.cos(spin + px), syaw = Math.sin(spin + px), cp = Math.cos(py), sp = Math.sin(py);
      const projected = points.map((p) => { const x = p.x * cyaw - p.z * syaw; const z = p.x * syaw + p.z * cyaw; const y = p.y * cp - z * sp; return { x: cx + x * radius, y: cy + y * radius, depth: p.y * sp + z * cp }; });
      projected.sort((a, b) => a.depth - b.depth).forEach((p) => {
        ctx.beginPath();
        ctx.fillStyle = `rgba(${pointColor},${lightMode ? .34 + (p.depth + 1) * .32 : .14 + (p.depth + 1) * .28})`;
        ctx.arc(p.x, p.y, lightMode ? .75 + (p.depth + 1) * .9 : .5 + (p.depth + 1) * 1.1, 0, Math.PI * 2);
        ctx.fill();
      });
      frame = requestAnimationFrame(draw);
    };
    updateTheme();
    const themeObserver = shell ? new MutationObserver(updateTheme) : null;
    themeObserver?.observe(shell!, { attributes: true, attributeFilter: ["data-theme"] });
    resize(); window.addEventListener("resize", resize); host.addEventListener("pointermove", move); frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); themeObserver?.disconnect(); window.removeEventListener("resize", resize); host.removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={canvasRef} className="orb-canvas" aria-label="Sphère 3D interactive" role="img" />;
}
