"use client";

import { useState } from "react";
import { LiquidHover } from "./liquid-hover";

// Card com hover fluido (LiquidEther da Aydara): o fluido WebGL só monta
// enquanto o mouse está sobre o card, em dispositivos com hover real.
// className = visual do card (fundo, borda, fx-card); contentClassName =
// layout interno (padding, flex, gap).
export function LiquidCard({ children, className = "", contentClassName = "" }) {
    const [ativo, setAtivo] = useState(false);

    const ligar = () => {
        if (window.matchMedia("(hover: hover)").matches) setAtivo(true);
    };

    return (
        <div
            className={`relative overflow-hidden h-full ${className}`}
            onMouseEnter={ligar}
            onMouseLeave={() => setAtivo(false)}
        >
            <LiquidHover ativo={ativo} />
            <div className={`relative h-full ${contentClassName}`}>
                {children}
            </div>
        </div>
    );
}
