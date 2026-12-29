"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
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

    return (
        <header className="w-full absolute top-0 left-0 py-5 z-50">
            <ContainerGrid className="flex items-center justify-between">
                <Link href="#topo" aria-label="THE CROSS — voltar ao topo" className="flex items-center gap-3">
                    <span className="block bg-white rounded-xl p-1.5 shadow-lg">
                        <Image
                            src="/images/the-cross/logo-the-cross.png"
                            alt=""
                            width={40}
                            height={40}
                            className="h-9 w-9 @laptop:h-10 @laptop:w-10 object-contain"
                            priority
                        />
                    </span>
                    <span className="flex flex-col leading-none">
                        <strong className="font-Poppins font-bold text-lg tracking-wide text-white">
                            THE CROSS
                        </strong>
                        <small className="text-[11px] uppercase tracking-[0.2em] text-white text-opacity-70">
                            Pinturas e Acabamentos
                        </small>
                    </span>
                </Link>
                <div className="hidden @laptop:flex flex-1 max-w-nav-header items-center justify-between">
                    <nav className="flex gap-10" aria-label="Navegação principal">
                        {itemsNav.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-sm font-medium text-white text-opacity-85 hover:text-primary transition-colors ease-linear"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                    <Link
                        href={ctaHref}
                        className="bg-primary py-3 px-6 rounded-full text-sm font-semibold text-white hover:bg-primary-dark transition-all ease-linear"
                    >
                        Pedir orçamento
                    </Link>
                </div>
                <button
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white bg-opacity-10 border border-white border-opacity-15 @laptop:hidden"
                    onClick={() => setMenuOpen((open) => !open)}
                    aria-expanded={menuOpen}
                    aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                >
                    {menuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </ContainerGrid>

            {menuOpen && (
                <ContainerGrid className="@laptop:hidden mt-4">
                    <nav
                        className="flex flex-col gap-1 rounded-2xl border border-white border-opacity-10 bg-ink p-4"
                        aria-label="Navegação mobile"
                    >
                        {itemsNav.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className="py-3 px-3 rounded-xl font-medium text-white hover:bg-white hover:bg-opacity-5 hover:text-primary transition-colors"
                            >
                                {item.label}
                            </Link>
                        ))}
                        <Link
                            href={ctaHref}
                            onClick={() => setMenuOpen(false)}
                            className="mt-2 bg-primary py-3 px-6 rounded-full font-semibold text-center text-white hover:bg-primary-dark transition-all"
                        >
                            Pedir orçamento
                        </Link>
                    </nav>
                </ContainerGrid>
            )}
        </header>
    );
}
