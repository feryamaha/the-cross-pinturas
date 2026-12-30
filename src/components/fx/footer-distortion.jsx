"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const GridDistortion = dynamic(() => import("@/components/ui/grid-distortion"), {
    ssr: false,
});

const LOGO_SRC = "/images/the-cross/logo/logo-somente-cruz-crop-512.png";

// GridDistortion só monta quando o footer está perto da viewport,
// e só em dispositivos com hover real e sem reduced-motion.
export function FooterDistortion() {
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
        <div
            ref={ref}
            className="relative h-36 w-36 @desktop:h-52 @desktop:w-52 shrink-0"
            aria-hidden="true"
        >
            {canDistort ? (
                <GridDistortion
                    imageSrc={LOGO_SRC}
                    grid={12}
                    mouse={0.08}
                    strength={0.09}
                    relaxation={0.94}
                    className="h-full w-full"
                />
            ) : (
                <Image
                    src={LOGO_SRC}
                    alt=""
                    fill
                    sizes="260px"
                    className="object-contain"
                />
            )}
        </div>
    );
}
