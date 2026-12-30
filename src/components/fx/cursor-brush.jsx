"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const INK = "215, 38, 61"; // vermelho da cruz (#D7263D)
const MAX_POINTS = 90;
const FADE_ALPHA = 0.16;

// Cursor pincel da THE CROSS: pontinho segue o mouse com spring e deixa
// rastro de tinta vermelha que dissipa rápido. Canvas + rAF, só em
// dispositivos com mouse real; desligado em touch e reduced-motion.
export function CursorBrush() {
    const reduce = useReducedMotion();
    const canvasRef = useRef(null);
    const brushRef = useRef(null);

    useEffect(() => {
        if (reduce) return;
        const finePointer = window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        ).matches;
        if (!finePointer) return;

        const canvas = canvasRef.current;
        const brush = brushRef.current;
        if (!canvas || !brush) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const resize = () => {
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();
        window.addEventListener("resize", resize);

        document.documentElement.classList.add("fx-custom-cursor");

        const points = [];
        const target = { x: -100, y: -100 };
        const pos = { x: -100, y: -100 };
        let speed = 0;
        let raf = 0;
        let lastTime = performance.now();
        let running = true;

        const pushPoint = (x, y) => {
            const last = points[points.length - 1];
            if (last && Math.hypot(x - last.x, y - last.y) < 1.5) return;
            points.push({ x, y, w: 2 + Math.random() * 3.5 });
            if (points.length > MAX_POINTS) points.shift();
        };

        const onMove = (e) => {
            target.x = e.clientX;
            target.y = e.clientY;
            const interactive =
                e.target instanceof Element &&
                e.target.closest("a, button, [role='button'], input, textarea, select, [data-fx-hover]");
            brush.dataset.state = interactive ? "over" : "idle";
        };

        const onLeave = () => {
            target.x = -100;
            target.y = -100;
        };

        window.addEventListener("mousemove", onMove, { passive: true });
        document.documentElement.addEventListener("mouseleave", onLeave);

        const frame = (now) => {
            raf = requestAnimationFrame(frame);
            const dt = Math.min(now - lastTime, 50);
            lastTime = now;
            if (!running) return;

            // Pincel com spring: atraso leve atrás do ponteiro.
            pos.x += (target.x - pos.x) * 0.22;
            pos.y += (target.y - pos.y) * 0.22;
            speed = Math.hypot(target.x - pos.x, target.y - pos.y);

            pushPoint(pos.x, pos.y);

            // Dissipa o rastro: destination-out com alpha alto = fade rápido.
            ctx.globalCompositeOperation = "destination-out";
            ctx.fillStyle = `rgba(0,0,0,${FADE_ALPHA})`;
            ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
            ctx.globalCompositeOperation = "source-over";

            // Traço de tinta: segmentos com largura irregular e jitter.
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            for (let i = 1; i < points.length; i++) {
                const p0 = points[i - 1];
                const p1 = points[i];
                const age = i / points.length;
                const alpha = 0.55 * age;
                const jitter = (Math.random() - 0.5) * 1.6;
                ctx.strokeStyle = `rgba(${INK},${alpha.toFixed(3)})`;
                ctx.lineWidth = Math.max(0.6, p1.w * age + jitter * 0.2);
                ctx.beginPath();
                ctx.moveTo(p0.x + jitter, p0.y - jitter);
                ctx.lineTo(p1.x - jitter, p1.y + jitter);
                ctx.stroke();
            }

            // Respingo discreto ocasional na ponta.
            if (speed > 6 && Math.random() < 0.12 && points.length > 4) {
                const p = points[points.length - 1];
                ctx.fillStyle = `rgba(${INK},0.35)`;
                ctx.beginPath();
                ctx.arc(
                    p.x + (Math.random() - 0.5) * 14,
                    p.y + (Math.random() - 0.5) * 14,
                    Math.random() * 1.6 + 0.4,
                    0,
                    Math.PI * 2
                );
                ctx.fill();
            }

            brush.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
        };
        raf = requestAnimationFrame(frame);

        const onVisibility = () => {
            running = !document.hidden;
            if (running) lastTime = performance.now();
        };
        document.addEventListener("visibilitychange", onVisibility);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("mousemove", onMove);
            document.documentElement.removeEventListener("mouseleave", onLeave);
            document.removeEventListener("visibilitychange", onVisibility);
            window.removeEventListener("resize", resize);
            document.documentElement.classList.remove("fx-custom-cursor");
        };
    }, [reduce]);

    if (reduce) return null;

    return (
        <>
            <canvas
                ref={canvasRef}
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-[9998]"
            />
            <div
                ref={brushRef}
                aria-hidden="true"
                data-state="idle"
                className="fx-brush pointer-events-none fixed left-0 top-0 z-[9999] h-3.5 w-3.5 rounded-full border border-[#D7263D] bg-[#D7263D]/15 transition-[width,height,background-color] duration-200 data-[state=over]:h-6 data-[state=over]:w-6 data-[state=over]:bg-[#D7263D]/30"
            />
        </>
    );
}
