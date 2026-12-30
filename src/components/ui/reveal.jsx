"use client";

import {
    Children,
    cloneElement,
    isValidElement,
    useEffect,
    useRef,
    useState,
} from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

const PRESETS = {
    rise: {
        hidden: { opacity: 0, y: 64 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
    },
    blur: {
        hidden: { opacity: 0, y: 72, filter: "blur(14px)" },
        visible: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { duration: 1, ease: EASE },
        },
    },
    scale: {
        hidden: { opacity: 0, y: 56, scale: 0.9 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.95, ease: EASE },
        },
    },
    mask: {
        hidden: { y: "115%" },
        visible: { y: "0%", transition: { duration: 1, ease: EASE } },
    },
    fade: {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 1, ease: EASE } },
    },
};

const VIEWPORT = { once: true, amount: 0.2, margin: "0px 0px -80px 0px" };

function usePrefersReducedMotion() {
    return useReducedMotion();
}

function withDelay(variants, delay) {
    if (!delay) return variants;
    const visible = variants.visible;
    const transition = visible.transition ?? {};
    return {
        ...variants,
        visible: { ...visible, transition: { ...transition, delay } },
    };
}

export function Reveal({ children, className, preset = "rise", delay = 0, as }) {
    const reduce = usePrefersReducedMotion();
    const Tag = as ? motion[as] : motion.div;
    const PlainTag = as || "div";
    if (reduce) {
        const ReducedTag = PlainTag;
        return <ReducedTag className={className}>{children}</ReducedTag>;
    }
    return (
        <Tag
            className={className}
            variants={withDelay(PRESETS[preset], delay)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
        >
            {children}
        </Tag>
    );
}

export function RevealItem({ children, className, preset = "rise", as }) {
    const reduce = usePrefersReducedMotion();
    const Tag = as ? motion[as] : motion.div;
    const PlainTag = as || "div";
    if (reduce) {
        const ReducedTag = PlainTag;
        return <ReducedTag className={className}>{children}</ReducedTag>;
    }
    return (
        <Tag className={className} variants={PRESETS[preset]}>
            {children}
        </Tag>
    );
}

export function RevealGroup({
    children,
    className,
    preset = "rise",
    stagger = 0.14,
    delay = 0,
    as,
}) {
    const reduce = usePrefersReducedMotion();
    const Tag = as ? motion[as] : motion.div;
    const PlainTag = as || "div";
    const filhos = Children.map(children, (filho) => {
        if (!isValidElement(filho)) return filho;
        const props = filho.props;
        if (props.preset !== undefined) return filho;
        return cloneElement(filho, { preset });
    });

    if (reduce) {
        const ReducedTag = PlainTag;
        return <ReducedTag className={className}>{filhos}</ReducedTag>;
    }

    return (
        <Tag
            className={className}
            variants={{
                hidden: {},
                visible: {
                    transition: {
                        staggerChildren: stagger,
                        delayChildren: delay,
                    },
                },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
        >
            {filhos}
        </Tag>
    );
}

// Título com máscara linha a linha (padrão MaskedHeading/RevealLines da Aydara).
// `lines` é um array de linhas já quebradas; cada linha sobe dentro de uma
// máscara overflow-hidden com stagger.
export function RevealLines({ lines, className = "", as = "h2", delay = 0 }) {
    const reduce = usePrefersReducedMotion();
    const Tag = as === "h1" ? "h1" : as === "h3" ? "h3" : "h2";

    if (reduce) {
        const ReducedTag = Tag;
        return (
            <ReducedTag className={className}>{lines.join(" ")}</ReducedTag>
        );
    }

    return (
        <Tag className={className}>
            <motion.span
                className="block"
                variants={{
                    hidden: {},
                    visible: {
                        transition: {
                            staggerChildren: 0.12,
                            delayChildren: delay,
                        },
                    },
                }}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
            >
                {lines.map((line, i) => (
                    <span
                        key={`${line}-${i}`}
                        className="block overflow-hidden pb-[0.06em]"
                    >
                        <motion.span className="block" variants={PRESETS.mask}>
                            {line}
                        </motion.span>
                    </span>
                ))}
            </motion.span>
        </Tag>
    );
}

// Versão com blur para títulos: mesma máscara, com blur -> nitido.
export function RevealTitle({ children, className = "", delay = 0 }) {
    const reduce = usePrefersReducedMotion();
    if (reduce) {
        return <div className={className}>{children}</div>;
    }
    return (
        <motion.div
            className={className}
            variants={withDelay(PRESETS.blur, delay)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
        >
            {children}
        </motion.div>
    );
}

// Hover editorial: levanta o card sutilmente (LiquidHover/linhas da Aydara).
export function FxCard({ children, className = "", dark = false }) {
    const reduce = usePrefersReducedMotion();
    if (reduce) {
        return <article className={className}>{children}</article>;
    }
    return (
        <motion.article
            className={className}
            whileHover={{
                y: -6,
                transition: { duration: 0.25, ease: EASE },
            }}
            whileTap={{ scale: 0.99 }}
        >
            {children}
        </motion.article>
    );
}
