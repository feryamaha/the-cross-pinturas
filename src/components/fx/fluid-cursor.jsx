"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { createFluidCursor } from "@/lib/fluid/fluid-cursor";
import { defaultConfig, PRESETS } from "@/lib/fluid/presets";

// Rastro de tinta fluida (engine Pavel Dobryakov / fluid-cursor de
// tahabakri, MIT): o mouse borra o conteúdo abaixo como um pincel.
// Preset "Ink": tinta branca + mix-blend-mode difference = inversão.
// Só desktop com mouse real e sem reduced-motion; WebGL2 obrigatório.
export function FluidCursor() {
    const canvasRef = useRef(null);
    const reduce = useReducedMotion();
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        const fine = window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        ).matches;
        setEnabled(fine && !reduce);
    }, [reduce]);

    useEffect(() => {
        if (!enabled) return;
        const canvas = canvasRef.current;
        if (!canvas) return;

        const preset = PRESETS.ink;
        const config = {
            ...defaultConfig,
            // Calibração THE CROSS: rastro somente vermelho da marca,
            // fino e de dissipação rápida (sem blend difference, que
            // gerava manchas brancas/pretas e cores fora da paleta).
            inkColor: [0.843, 0.149, 0.239], // #D7263D
            CURL: preset.CURL,
            SPLAT_RADIUS: 0.00018,
            threshold: 0.16,
            softness: 0.02,
            DYE_DISSIPATION: 0.92,
            VELOCITY_DISSIPATION: 0.95,
        };

        let fluid = null;
        try {
            fluid = createFluidCursor(canvas, config);
        } catch (err) {
            console.error("[fluid-cursor]", err);
            return;
        }

        const onVisibility = () => {
            if (document.hidden) {
                fluid.stop();
            } else if (!fluid.isRunning()) {
                fluid.start();
            }
        };
        document.addEventListener("visibilitychange", onVisibility);

        fluid.start();

        return () => {
            document.removeEventListener("visibilitychange", onVisibility);
            fluid.stop();
        };
    }, [enabled]);

    if (!enabled) return null;

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[90] h-full w-full"
            style={{ mixBlendMode: "normal", opacity: 0.6 }}
        />
    );
}
