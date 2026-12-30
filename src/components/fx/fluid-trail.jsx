"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

// Rastro de fluido global (SplashCursor/ReactBits, MIT) — mesmo motor do
// efeito fluid-cursor: o mouse vira fonte de tinta que deixa rastro.
// Ativo só em desktop com mouse real e sem reduced-motion.
const SplashCursor = dynamic(() => import("@/components/reactbits/SplashCursor"), {
    ssr: false,
});

export function FluidTrail() {
    const reduce = useReducedMotion();
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        const fine = window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        ).matches;
        setEnabled(fine && !reduce);
    }, [reduce]);

    if (!enabled) return null;

    return (
        <SplashCursor
            RAINBOW_MODE={false}
            COLOR="#D7263D"
            BACK_COLOR={{ r: 0.04, g: 0.06, b: 0.11 }}
            TRANSPARENT
            SIM_RESOLUTION={96}
            DYE_RESOLUTION={720}
            DENSITY_DISSIPATION={4.5}
            VELOCITY_DISSIPATION={2.6}
            SPLAT_RADIUS={0.14}
            SPLAT_FORCE={4200}
            CURL={2}
            SHADING
        />
    );
}
