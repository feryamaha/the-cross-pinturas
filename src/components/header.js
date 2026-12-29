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
        <header className="w-full absolute top-0 left-0 py-6 @laptop:py-5 z-50">
            <ContainerGrid className="flex items-center justify-between">
                <Link href="#topo" aria-label="THE CROSS — voltar ao topo">
                    <Image
                        src="/images/the-cross/logo-the-cross.webp"
                        alt="THE CROSS — Pinturas e Acabamentos"
                        width={220}
                        height={80}
                        className="h-10 w-auto @laptop:h-12"
                        priority
                    />
                </Link>
                <div className="hidden @laptop:flex flex-1 max-w-nav-header items-center justify-between">
                    <nav className="flex gap-12" aria-label="Navegação principal">
                        {itemsNav.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="font-medium font-inter hover:text-primary transition-colors ease-linear"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                    <Link
                        href={ctaHref}
                        className="bg-primary py-4 px-7 rounded-full font-medium hover:bg-primary-dark transition-all ease-linear"
                    >
                        Pedir orçamento
                    </Link>
                </div>
                <button
                    className="w-10 h-10 flex items-center justify-center border border-white border-opacity-10 rounded bg-white bg-opacity-5 @laptop:hidden"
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
                        className="flex flex-col gap-1 rounded-xl border border-white border-opacity-10 bg-gray-area-favorite p-4"
                        aria-label="Navegação mobile"
                    >
                        {itemsNav.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className="py-3 px-2 rounded-lg font-medium hover:bg-white hover:bg-opacity-5 hover:text-primary transition-colors"
                            >
                                {item.label}
                            </Link>
                        ))}
                        <Link
                            href={ctaHref}
                            onClick={() => setMenuOpen(false)}
                            className="mt-2 bg-primary py-3 px-7 rounded-full font-medium text-center hover:bg-primary-dark transition-all"
                        >
                            Pedir orçamento
                        </Link>
                    </nav>
                </ContainerGrid>
            )}
        </header>
    );
}
