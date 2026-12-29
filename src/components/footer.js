import Image from "next/image";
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
        <footer className="bg-ink text-white border-t border-white/10">
            <ContainerGrid className="py-14 @desktop:py-20">
                <div className="grid grid-cols-1 @desktop:grid-cols-12 gap-10 @desktop:gap-8">
                    <div className="@desktop:col-span-5">
                        <LinkBrand />
                        <p className="mt-5 font-Poppins text-xl @desktop:text-2xl font-semibold leading-snug max-w-md">
                            O maior pintor do mundo está pintando a sua casa.
                        </p>
                        <p className="mt-2 text-sm italic text-white/60">
                            “A cruz é o pincel do Autor.”
                        </p>
                        <p className="mt-4 text-white/70 max-w-sm leading-relaxed">
                            Pintura residencial e comercial em Marília/SP e região.
                        </p>
                        <a
                            href={ctaHref}
                            className="mt-7 inline-block bg-primary py-3.5 px-8 rounded-full font-semibold text-white hover:bg-primary-dark transition-all ease-linear"
                        >
                            Pedir orçamento
                        </a>
                    </div>

                    <nav className="@desktop:col-span-3" aria-label="Navegação do rodapé">
                        <h3 className="font-Poppins font-semibold text-white/90 mb-5">
                            Navegação
                        </h3>
                        <ul className="space-y-3">
                            {navLinks.map((item) => (
                                <li key={item.href}>
                                    <a
                                        className="text-white/65 hover:text-primary transition-colors"
                                        href={item.href}
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="@desktop:col-span-4">
                        <h3 className="font-Poppins font-semibold text-white/90 mb-5">
                            Serviços
                        </h3>
                        <ul className="space-y-3">
                            {services.map((item) => (
                                <li key={item} className="text-white/65">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-14 pt-8 border-t border-white/10 flex flex-col @desktop:flex-row items-start @desktop:items-center justify-between gap-3 text-sm text-white/50">
                    <p>© {new Date().getFullYear()} THE CROSS — Pinturas e Acabamentos. Marília/SP.</p>
                    <p>Feito com preparo, acabamento fino e entrega registrada.</p>
                </div>
            </ContainerGrid>
        </footer>
    );
}

function LinkBrand() {
    return (
        <span className="inline-flex items-center gap-3">
            <span className="block bg-white rounded-xl p-1.5">
                <Image
                    src="/images/the-cross/logo-the-cross.png"
                    alt=""
                    width={44}
                    height={44}
                    className="h-11 w-11 object-contain"
                />
            </span>
            <span className="flex flex-col leading-none">
                <strong className="font-Poppins font-bold text-xl tracking-wide">
                    THE CROSS
                </strong>
                <small className="text-[11px] uppercase tracking-[0.2em] text-white/60">
                    Pinturas e Acabamentos
                </small>
            </span>
        </span>
    );
}
