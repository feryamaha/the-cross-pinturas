import Link from "next/link";
import { ContainerGrid } from "./container";
import { FooterDistortion } from "./fx/footer-distortion";
import { RevealGroup, RevealItem } from "./ui/reveal";
import { getWhatsAppUrl } from "@/lib/constants";

const navLinks = [
    { label: "Serviços", href: "#servicos" },
    { label: "Processo", href: "#processo" },
    { label: "Trabalhos", href: "#trabalhos" },
    { label: "Dúvidas", href: "#duvidas" },
];

const services = [
    "Pintura interna",
    "Fachada externa",
    "Portões e ferragens",
    "Pintura para locação e devolução",
    "Restauração e acabamento",
];

export function Footer() {
    return (
        <footer className="bg-surface">
            <ContainerGrid className="py-16 @desktop:py-20">
                <div className="grid grid-cols-2 @desktop:grid-cols-12 gap-x-8 gap-y-12 @desktop:gap-8">
                    <div className="col-span-2 @desktop:col-span-5 flex justify-center @desktop:justify-start">
                        <Link
                            href="#topo"
                            className="inline-flex items-center gap-4"
                            aria-label="THE CROSS — voltar ao topo"
                        >
                            <FooterDistortion
                                src="/images/the-cross/logo-the-cross.png"
                                className="h-60 w-60 @desktop:h-80 @desktop:w-80"
                                sizes="320px"
                            />
                        </Link>
                    </div>

                    <nav className="@desktop:col-span-3" aria-label="Navegação do rodapé">
                        {/* mobile: ocupa 1 das 2 colunas, ao lado de Serviços */}
                        <h3 className="font-Poppins font-semibold text-ink mb-5">
                            Navegação
                        </h3>
                        <RevealGroup
                            as="ul"
                            className="space-y-6"
                            preset="rise"
                            stagger={0.07}
                        >
                            {navLinks.map((item) => (
                                <RevealItem key={item.href} as="li" preset="rise">
                                    <a
                                        className="text-ink2 hover:text-primary transition-colors"
                                        href={item.href}
                                    >
                                        {item.label}
                                    </a>
                                </RevealItem>
                            ))}
                        </RevealGroup>
                    </nav>

                    <div className="@desktop:col-span-4">
                        <h3 className="font-Poppins font-semibold text-ink mb-5">
                            Serviços
                        </h3>
                        <RevealGroup
                            as="ul"
                            className="space-y-6"
                            preset="rise"
                            stagger={0.07}
                        >
                            {services.map((item) => (
                                <RevealItem key={item} as="li" preset="rise">
                                    <a
                                        className="text-ink2 hover:text-primary transition-colors"
                                        href={getWhatsAppUrl(
                                            `Olá! Vim pelo site da THE CROSS e quero um orçamento de ${item}.`
                                        ) ?? "#orcamento"}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {item}
                                    </a>
                                </RevealItem>
                            ))}
                        </RevealGroup>
                    </div>
                </div>
            </ContainerGrid>

            <div className="bg-black text-neutral-50">
                <ContainerGrid className="py-10 @desktop:py-14 flex flex-col @desktop:flex-row items-start @desktop:items-end justify-between gap-6">
                    <p className="font-Poppins font-semibold text-2xl @desktop:text-4xl tracking-[-0.03em] text-neutral-50 max-w-[24ch] leading-[1.1]">
                        A cruz é o pincel do Autor.
                    </p>
                    <div className="text-sm text-neutral-400 space-y-1">
                        <p>Marília/SP e região</p>
                        <p>
                            <a
                                href={getWhatsAppUrl() ?? "#orcamento"}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-neutral-300 hover:text-primary transition-colors"
                            >
                                Falar no WhatsApp
                            </a>
                        </p>
                        <p>© {new Date().getFullYear()} THE CROSS — Pinturas e Acabamentos.</p>
                        <p>Feito com preparo, acabamento fino e entrega registrada.</p>
                    </div>
                </ContainerGrid>
                <ContainerGrid className="pb-6 flex justify-end">
                    <p className="text-xs text-neutral-500">
                        Feito por:{" "}
                        <a
                            href="https://aydara-design.vercel.app"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-neutral-400 hover:text-primary transition-colors"
                        >
                            Aydara Design
                        </a>
                    </p>
                </ContainerGrid>
            </div>
        </footer>
    );
}
