"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

// Port do SplashOnHover da Aydara (ReactBits SplashCursor, MIT).
const SplashCursor = dynamic(() => import("@/components/reactbits/SplashCursor"), {
    ssr: false,
});

export function SplashOnHover({ children, className = "", cor = "#D7263D" }) {
    const [ativo, setAtivo] = useState(false);

    const ligar = () => {
        if (window.matchMedia("(hover: hover)").matches) setAtivo(true);
    };

    return (
        <div
            className={className}
            onMouseEnter={ligar}
            onMouseLeave={() => setAtivo(false)}
        >
            {ativo ? (
                <SplashCursor
                    RAINBOW_MODE={false}
                    COLOR={cor}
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
            ) : null}
            {children}
        </div>
    );
}
