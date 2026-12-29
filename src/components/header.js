"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ContainerGrid } from "./container";
import { getWhatsAppUrl } from "@/lib/constants";

const itemsNav = [
    { label: "Serviços", href: "#servicos" },
    { label: "Processo", href: "#processo" },
    { label: "Trabalhos", href: "#trabalhos" },
    { label: "Dúvidas", href: "#duvidas" },
];

const ctaHref = getWhatsAppUrl() ?? "#orcamento";

export function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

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
                    scrolled ? "bg-base/[0.92]" : "bg-base/85"
                }`}
            >
                <ContainerGrid
                    className={`flex items-center justify-between gap-6 transition-[height] duration-300 ${
                        scrolled ? "h-[72px]" : "h-20"
                    }`}
                >
                    <Link href="#topo" aria-label="THE CROSS — voltar ao topo" className="flex items-center gap-3">
                        <Image
                            src="/images/the-cross/logo-the-cross.png"
                            alt="THE CROSS"
                            width={64}
                            height={64}
                            className="h-14 w-14 @laptop:h-16 @laptop:w-16 object-contain"
                            priority
                        />
                        <span className="flex flex-col leading-none">
                            <strong className="font-Poppins font-bold text-xl @laptop:text-2xl tracking-wide text-ink">
                                THE CROSS
                            </strong>
                            <small className="text-[11px] @laptop:text-xs uppercase tracking-[0.18em] text-ink2">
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
                                className="text-sm font-medium tracking-[-0.01em] text-ink2 no-underline transition-colors duration-200 hover:text-primary"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-4">
                        <Link
                            href={ctaHref}
                            className="hidden @laptop:block whitespace-nowrap rounded-pill bg-ink px-6 py-3 text-sm font-semibold text-paper no-underline transition-colors duration-200 hover:bg-primary"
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
                            <span className="font-Poppins font-bold text-lg text-ink">THE CROSS</span>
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
                                className="mt-8 bg-primary py-4 px-8 rounded-pill font-semibold text-center text-white"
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
