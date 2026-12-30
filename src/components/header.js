"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ContainerGrid } from "./container";
import { useMagnetic } from "./fx/use-magnetic";

const itemsNav = [
    { label: "Serviços", href: "#servicos" },
    { label: "Processo", href: "#processo" },
    { label: "Trabalhos", href: "#trabalhos" },
    { label: "Dúvidas", href: "#duvidas" },
];

// CTA sempre leva à seção de orçamento dentro do site.
const ctaHref = "#orcamento";

export function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const magnetic = useMagnetic();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (!menuOpen) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = previous;
        };
    }, [menuOpen]);

    return (
        <>
            <header
                className={`sticky top-0 z-[70] backdrop-blur-[10px] transition-[background-color] duration-300 ${
                    scrolled
                        ? "bg-base/[0.92] fx-header-scrolled"
                        : "bg-base/85"
                }`}
            >
                <ContainerGrid
                    className={`flex items-center justify-between gap-6 transition-[height] duration-300 ${
                        scrolled ? "h-24 @laptop:h-28" : "h-32 @laptop:h-36"
                    }`}
                >
                    <Link href="#topo" aria-label="THE CROSS — voltar ao topo" className="flex items-center gap-4">
                        <Image
                            src="/images/the-cross/logo/logo-pistola-cruz-transparente-320.png"
                            alt="THE CROSS"
                            width={128}
                            height={128}
                            className={`${
                                scrolled
                                    ? "h-14 w-14 @laptop:h-20 @laptop:w-20"
                                    : "h-20 w-20 @laptop:h-28 @laptop:w-28"
                            } object-contain transition-[height,width] duration-300`}
                            priority
                        />
                        <span className="flex flex-col leading-none">
                            <strong className="font-Poppins font-bold tracking-wide text-ink text-xl @laptop:text-3xl">
                                THE CROSS
                            </strong>
                            <small className="text-[11px] @laptop:text-sm uppercase tracking-[0.18em] text-ink2">
                                Pinturas e Acabamentos
                            </small>
                        </span>
                    </Link>

                    <nav
                        className="hidden @laptop:flex items-center gap-9"
                        aria-label="Navegação principal"
                    >
                        {itemsNav.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="fx-nav-link text-sm font-medium tracking-[-0.01em] text-ink2 no-underline transition-colors duration-200 hover:text-primary"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-4">
                        <Link
                            href={ctaHref}
                            onMouseMove={magnetic.onMouseMove}
                            onMouseLeave={magnetic.onMouseLeave}
                            className="hidden @laptop:block whitespace-nowrap rounded-pill bg-ink px-6 py-3 text-sm font-semibold text-paper no-underline transition-[color,background-color,transform] duration-[250ms] hover:bg-primary"
                        >
                            Pedir orçamento
                        </Link>
                        <button
                            type="button"
                            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                            aria-expanded={menuOpen}
                            onClick={() => setMenuOpen((open) => !open)}
                            className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-transparent @laptop:hidden"
                        >
                            {menuOpen ? (
                                <X size={20} className="text-ink" />
                            ) : (
                                <Menu size={20} className="text-ink" />
                            )}
                        </button>
                    </div>
                </ContainerGrid>
            </header>

            {menuOpen && (
                <div className="fixed inset-0 z-[80] bg-base @laptop:hidden">
                    <ContainerGrid className="flex h-full flex-col">
                        <div className="flex items-center justify-between h-20">
                            <Image
                                src="/images/the-cross/logo/logo-pistola-cruz-transparente-320.png"
                                alt="THE CROSS"
                                width={56}
                                height={56}
                                className="h-14 w-14 object-contain"
                            />
                            <button
                                type="button"
                                aria-label="Fechar menu"
                                onClick={() => setMenuOpen(false)}
                                className="flex h-11 w-11 items-center justify-center rounded-xl border border-line"
                            >
                                <X size={20} className="text-ink" />
                            </button>
                        </div>
                        <nav className="flex flex-col gap-2 pt-8" aria-label="Navegação mobile">
                            {itemsNav.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setMenuOpen(false)}
                                    className="py-4 font-Poppins text-3xl font-semibold text-ink border-b border-line"
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <Link
                                href={ctaHref}
                                onClick={() => setMenuOpen(false)}
                                className="mt-8 block bg-primary py-4 px-8 rounded-pill font-semibold text-center text-white transition-colors duration-[250ms] hover:bg-ink"
                            >
                                Pedir orçamento
                            </Link>
                        </nav>
                    </ContainerGrid>
                </div>
            )}
        </>
    );
}
