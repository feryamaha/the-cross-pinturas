import Image from "next/image";
import Link from "next/link";
import { ContainerGrid } from "./container";
import { getWhatsAppUrl } from "@/lib/constants";

const ctaHref = getWhatsAppUrl() ?? "#orcamento";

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
                <div className="grid grid-cols-1 @desktop:grid-cols-12 gap-12 @desktop:gap-8">
                    <div className="@desktop:col-span-5">
                        <Link
                            href="#topo"
                            className="inline-flex items-center gap-4"
                            aria-label="THE CROSS — voltar ao topo"
                        >
                            <Image
                                src="/images/the-cross/logo-the-cross.png"
                                alt="THE CROSS"
                                width={80}
                                height={80}
                                className="h-20 w-20 @desktop:h-24 @desktop:w-24 object-contain"
                            />
                            <span className="flex flex-col leading-none">
                                <strong className="font-Poppins font-bold text-2xl @desktop:text-3xl tracking-wide text-ink">
                                    THE CROSS
                                </strong>
                                <small className="text-xs uppercase tracking-[0.18em] text-ink2">
                                    Pinturas e Acabamentos
                                </small>
                            </span>
                        </Link>
                        <p className="mt-6 font-Poppins text-xl @desktop:text-2xl font-semibold leading-snug tracking-[-0.02em] text-ink max-w-md">
                            O maior pintor do mundo está pintando a sua casa.
                        </p>
                        <p className="mt-2 text-sm italic text-ink2">
                            “A cruz é o pincel do Autor.”
                        </p>
                        <p className="mt-4 text-ink2 max-w-sm leading-relaxed">
                            Pintura residencial e comercial em Marília/SP e região.
                        </p>
                        <a
                            href={ctaHref}
                            className="mt-8 inline-block rounded-pill bg-ink px-7 py-3.5 font-semibold text-paper hover:bg-primary transition-colors duration-200"
                        >
                            Pedir orçamento
                        </a>
                    </div>

                    <nav className="@desktop:col-span-3" aria-label="Navegação do rodapé">
                        <h3 className="font-Poppins font-semibold text-ink mb-5">
                            Navegação
                        </h3>
                        <ul className="space-y-3">
                            {navLinks.map((item) => (
                                <li key={item.href}>
                                    <a
                                        className="text-ink2 hover:text-primary transition-colors"
                                        href={item.href}
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="@desktop:col-span-4">
                        <h3 className="font-Poppins font-semibold text-ink mb-5">
                            Serviços
                        </h3>
                        <ul className="space-y-3">
                            {services.map((item) => (
                                <li key={item} className="text-ink2">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </ContainerGrid>

            <div className="bg-black text-neutral-50">
                <ContainerGrid className="py-10 @desktop:py-14 flex flex-col @desktop:flex-row items-start @desktop:items-end justify-between gap-6">
                    <p className="font-Poppins font-semibold text-2xl @desktop:text-4xl tracking-[-0.03em] text-neutral-50 max-w-[24ch] leading-[1.1]">
                        A cruz é o pincel do Autor.
                    </p>
                    <div className="text-sm text-neutral-400 space-y-1">
                        <p>© {new Date().getFullYear()} THE CROSS — Pinturas e Acabamentos. Marília/SP.</p>
                        <p>Feito com preparo, acabamento fino e entrega registrada.</p>
                    </div>
                </ContainerGrid>
            </div>
        </footer>
    );
}
