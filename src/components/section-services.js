import { ContainerGrid } from "./container";
import { TitleSection } from "./title-section";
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
];

const rentalHighlight = {
    title: "Pintura para locação e devolução de imóveis",
    description:
        "Devolução do imóvel em condições de entrega: paredes neutras e uniformes, sem marcas de uso.",
};

const ctaHref = getWhatsAppUrl(
    "Olá! Vim pelo site da THE CROSS e quero pedir um orçamento."
) ?? "#orcamento";

export function SectionServices() {
    return (
        <section id="servicos" className="bg-paper text-ink py-16 @desktop:py-28">
            <ContainerGrid>
                <TitleSection
                    subtitle="O que fazemos"
                    title="Serviços de pintura e acabamento"
                />

                <div className="grid grid-cols-1 @tablet:grid-cols-2 @desktop:grid-cols-4 gap-px bg-ink/10 border border-ink/10 rounded-2xl overflow-hidden">
                    {services.map((service) => (
                        <article
                            key={service.index}
                            className="bg-paper p-7 @desktop:p-8 flex flex-col min-h-64 hover:bg-white transition-colors"
                        >
                            <span className="font-Poppins text-sm font-bold text-primary mb-8">
                                {service.index}
                            </span>
                            <h3 className="font-Poppins text-xl @desktop:text-2xl font-semibold mb-3">
                                {service.title}
                            </h3>
                            <p className="text-sm @desktop:text-base text-ink/70 leading-relaxed">
                                {service.description}
                            </p>
                        </article>
                    ))}
                </div>

                <div className="mt-6 rounded-2xl bg-ink text-white p-8 @desktop:p-10 flex flex-col @desktop:flex-row @desktop:items-center justify-between gap-6">
                    <div className="max-w-2xl">
                        <span className="block text-sm font-semibold uppercase tracking-widest text-primary mb-3">
                            Para quem aluga ou gerencia imóveis
                        </span>
                        <h3 className="font-Poppins text-2xl @desktop:text-3xl font-semibold mb-3">
                            {rentalHighlight.title}
                        </h3>
                        <p className="text-white/75 leading-relaxed">
                            {rentalHighlight.description}
                        </p>
                    </div>
                    <a
                        href={ctaHref}
                        className="shrink-0 bg-primary py-3.5 px-7 rounded-full font-semibold text-white hover:bg-primary-dark transition-all ease-linear text-center"
                    >
                        Pedir orçamento
                    </a>
                </div>
            </ContainerGrid>
        </section>
    );
}
