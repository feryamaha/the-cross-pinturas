"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const GridDistortion = dynamic(() => import("@/components/ui/grid-distortion"), {
    ssr: false,
});

// GridDistortion só monta quando o elemento está perto da viewport,
// e só em dispositivos com hover real, WebGL e sem reduced-motion.
// Fora disso, renderiza a imagem estática (fallback obrigatório).
export function FooterDistortion({ src, alt = "", className = "", sizes = "300px" }) {
    const reduce = useReducedMotion();
    const ref = useRef(null);
    const [near, setNear] = useState(false);
    const [supported, setSupported] = useState(false);

    useEffect(() => {
        const finePointer = window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        ).matches;
        const webgl = (() => {
            try {
                const canvas = document.createElement("canvas");
                return Boolean(
                    canvas.getContext("webgl2") || canvas.getContext("webgl")
                );
            } catch {
                return false;
            }
        })();
        setSupported(finePointer && webgl);

        const el = ref.current;
        if (!el || !("IntersectionObserver" in window)) {
            setNear(true);
            return;
        }
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((e) => e.isIntersecting)) {
                    setNear(true);
                    observer.disconnect();
                }
            },
            { rootMargin: "400px" }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const canDistort = supported && !reduce && near;

    return (
        <div ref={ref} className={`relative ${className}`} aria-hidden="true">
            {canDistort ? (
                <GridDistortion
                    imageSrc={src}
                    grid={12}
                    mouse={0.08}
                    strength={0.09}
                    relaxation={0.94}
                    className="h-full w-full"
                />
            ) : (
                <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes={sizes}
                    className="object-contain"
                />
            )}
        </div>
    );
}
