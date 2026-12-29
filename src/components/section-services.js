import { ArrowUpRight } from "lucide-react";
import { ContainerGrid } from "./container";
import { getWhatsAppUrl } from "@/lib/constants";

const services = [
    {
        index: "01",
        title: "Pintura interna",
        description:
            "Paredes, tetos e ambientes da casa ou empresa, com preparo completo e acabamento uniforme.",
    },
    {
        index: "02",
        title: "Fachada externa",
        description:
            "Renove a fachada da sua casa ou estabelecimento com tinta adequada para área externa.",
    },
    {
        index: "03",
        title: "Portões e ferragens",
        description:
            "Portões, grades e ferragens pintados ou envernizados com proteção contra ferrugem.",
    },
    {
        index: "04",
        title: "Restauração e acabamento",
        description:
            "Reparos, retoques e acabamentos finos para recuperar superfícies pintadas desgastadas.",
    },
    {
        index: "05",
        title: "Pintura para locação e devolução",
        description:
            "Devolução do imóvel em condições de entrega: paredes neutras e uniformes, sem marcas de uso.",
    },
];

const ctaHref = getWhatsAppUrl(
    "Olá! Vim pelo site da THE CROSS e quero pedir um orçamento."
) ?? "#orcamento";

export function SectionServices() {
    return (
        <section id="servicos" className="bg-base">
            <ContainerGrid className="py-20 @desktop:py-28">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink2 mb-4">
                    O que fazemos
                </p>
                <h2 className="font-Poppins font-semibold text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.05] tracking-[-0.04em] text-ink max-w-[20ch] mb-6">
                    Serviços de pintura e acabamento
                </h2>
                <p className="text-base @desktop:text-lg text-ink2 max-w-[60ch] leading-[1.55] mb-14 @desktop:mb-20">
                    Da parede interna ao portão da rua: cada serviço passa pelo
                    mesmo processo de preparo, demãos e revisão antes da entrega.
                </p>

                <div className="-mx-3">
                    {services.map((service) => (
                        <a
                            key={service.index}
                            href={ctaHref}
                            className="group grid gap-4 border-t border-line px-3 @desktop:px-5 py-9 @desktop:py-11 hover:bg-ink hover:rounded-card transition-colors duration-200"
                        >
                            <div className="flex items-baseline justify-between gap-4">
                                <div className="flex items-baseline gap-5">
                                    <span className="text-sm font-medium text-primary transition-colors duration-200 group-hover:text-primary">
                                        ({service.index})
                                    </span>
                                    <h3 className="font-Poppins text-[clamp(1.4rem,2.4vw,2rem)] font-semibold tracking-[-0.03em] text-ink transition-all duration-200 group-hover:translate-x-1 group-hover:text-paper">
                                        {service.title}
                                    </h3>
                                </div>
                                <ArrowUpRight
                                    size={22}
                                    aria-hidden="true"
                                    className="shrink-0 text-ink2 transition-all duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-paper"
                                />
                            </div>
                            <p className="max-w-[64ch] text-[15px] @desktop:text-base leading-[1.6] text-ink2 transition-colors duration-200 group-hover:text-neutral-50/70">
                                {service.description}
                            </p>
                        </a>
                    ))}
                    <div className="border-t border-line" />
                </div>
            </ContainerGrid>
        </section>
    );
}
