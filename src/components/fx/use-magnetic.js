"use client";

import { useCallback } from "react";

const FACTOR_X = 0.25;
const FACTOR_Y = 0.35;

// Port do useMagnetic da Aydara: o botão "gruda" levemente no cursor.
export function useMagnetic() {
    const onMouseMove = useCallback((event) => {
        const node = event.currentTarget;
        const rect = node.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * FACTOR_X;
        const y = (event.clientY - rect.top - rect.height / 2) * FACTOR_Y;
        node.style.transform = `translate(${x}px, ${y}px)`;
    }, []);

    const onMouseLeave = useCallback((event) => {
        event.currentTarget.style.transform = "translate(0, 0)";
    }, []);

    return { onMouseMove, onMouseLeave };
}
