"use client";

import dynamic from "next/dynamic";

// Port do LiquidHover da Aydara (ReactBits LiquidEther, MIT).
// Cores adaptadas para a identidade THE CROSS.
const LiquidEther = dynamic(() => import("@/components/reactbits/LiquidEther"), {
    ssr: false,
});

const CORES = ["#D7263D", "#7A1220", "#F7F8FA"];

export function LiquidHover({ ativo, raio = "rounded-card" }) {
    if (!ativo) return null;

    return (
        <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 overflow-hidden opacity-70 transition-opacity duration-500 ${raio}`}
        >
            <LiquidEther
                colors={CORES}
                mouseForce={14}
                cursorSize={80}
                resolution={0.35}
                dt={0.016}
                BFECC={false}
                iterationsPoisson={16}
                iterationsViscous={16}
                autoDemo={false}
                isBounce={false}
            />
        </div>
    );
}
