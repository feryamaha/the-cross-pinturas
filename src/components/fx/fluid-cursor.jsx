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
            inkColor: preset.inkColor.slice(),
            CURL: preset.CURL,
            DYE_DISSIPATION: preset.DYE_DISSIPATION,
            SPLAT_RADIUS: preset.SPLAT_RADIUS,
            threshold: preset.threshold,
            softness: preset.softness,
            // Calibração THE CROSS: dissipação mais rápida que o preset Ink
            // original (0.97) para o rastro sumir mais depressa.
            DYE_DISSIPATION: 0.94,
            VELOCITY_DISSIPATION: 0.96,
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
            style={{ mixBlendMode: "difference" }}
        />
    );
}
