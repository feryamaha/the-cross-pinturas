"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const DOT_SIZE = 10;
const HOVER_SIZE = 64;
const LERP_FACTOR = 0.15;
const SETTLE_THRESHOLD = 0.5;

// Port do HighlightCursor da Aydara: ponto que persegue o mouse com lerp
// e cresce ao passar sobre links/botões. Cor da marca THE CROSS.
export function HighlightCursor() {
    const dotRef = useRef(null);
    const targetRef = useRef({ x: 0, y: 0 });
    const posRef = useRef({ x: 0, y: 0 });
    const rafRef = useRef(null);
    const reduce = useReducedMotion();
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        setEnabled(
            window.matchMedia("(pointer: fine)").matches && !reduce
        );
    }, [reduce]);

    useEffect(() => {
        if (!enabled) return;

        const animate = () => {
            const node = dotRef.current;
            if (!node) {
                rafRef.current = null;
                return;
            }

            const deltaX = targetRef.current.x - posRef.current.x;
            const deltaY = targetRef.current.y - posRef.current.y;

            posRef.current.x += deltaX * LERP_FACTOR;
            posRef.current.y += deltaY * LERP_FACTOR;
            node.style.left = `${posRef.current.x}px`;
            node.style.top = `${posRef.current.y}px`;

            if (
                Math.abs(deltaX) < SETTLE_THRESHOLD &&
                Math.abs(deltaY) < SETTLE_THRESHOLD
            ) {
                rafRef.current = null;
                return;
            }

            rafRef.current = requestAnimationFrame(animate);
        };

        const wake = () => {
            if (rafRef.current === null) rafRef.current = requestAnimationFrame(animate);
        };

        const onMove = (event) => {
            const node = dotRef.current;
            if (!node) return;

            targetRef.current = { x: event.clientX, y: event.clientY };
            wake();

            const target = event.target;
            const overInteractive =
                target instanceof Element &&
                target.closest("a, button") !== null;

            if (overInteractive) {
                node.style.width = `${HOVER_SIZE}px`;
                node.style.height = `${HOVER_SIZE}px`;
                node.dataset.state = "over";
            } else {
                node.style.width = `${DOT_SIZE}px`;
                node.style.height = `${DOT_SIZE}px`;
                node.dataset.state = "idle";
            }
        };

        window.addEventListener("mousemove", onMove, { passive: true });
        return () => {
            window.removeEventListener("mousemove", onMove);
            if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
        };
    }, [enabled]);

    if (!enabled) return null;

    return (
        <div
            ref={dotRef}
            aria-hidden="true"
            data-state="idle"
            className="pointer-events-none fixed left-0 top-0 z-[9999] h-[10px] w-[10px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D7263D] transition-[width,height,background-color] duration-200 data-[state=over]:bg-[#D7263D]/20"
        />
    );
}
