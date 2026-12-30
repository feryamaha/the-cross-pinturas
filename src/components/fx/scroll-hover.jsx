"use client";

import { useEffect } from "react";

const SELETOR = ".fx-card, [data-scroll-hover-target]";
const FAIXA = "-42% 0px -42% 0px";

// Port do ScrollHover da Aydara: em telas sem hover (touch), o card no
// centro da viewport durante o scroll recebe data-scroll-hover="on",
// que ativa o mesmo estado visual do hover via CSS.
export function ScrollHoverFX() {
    useEffect(() => {
        if (typeof window === "undefined") return;
        if (!window.matchMedia("(hover: none)").matches) return;

        const observados = new WeakSet();

        const observer = new IntersectionObserver(
            (entradas) => {
                for (const entrada of entradas) {
                    if (entrada.isIntersecting) {
                        entrada.target.setAttribute("data-scroll-hover", "on");
                    } else {
                        entrada.target.removeAttribute("data-scroll-hover");
                    }
                }
            },
            { rootMargin: FAIXA, threshold: 0 }
        );

        const registrar = (raiz) => {
            for (const el of raiz.querySelectorAll(SELETOR)) {
                if (observados.has(el)) continue;
                observados.add(el);
                observer.observe(el);
            }
        };

        registrar(document);

        const mutations = new MutationObserver((lista) => {
            for (const m of lista) {
                for (const no of m.addedNodes) {
                    if (no.nodeType !== Node.ELEMENT_NODE) continue;
                    const el = no;
                    if (el.matches(SELETOR) && !observados.has(el)) {
                        observados.add(el);
                        observer.observe(el);
                    }
                    registrar(el);
                }
            }
        });

        mutations.observe(document.body, { childList: true, subtree: true });

        return () => {
            observer.disconnect();
            mutations.disconnect();
            for (const el of document.querySelectorAll("[data-scroll-hover]")) {
                el.removeAttribute("data-scroll-hover");
            }
        };
    }, []);

    return null;
}
