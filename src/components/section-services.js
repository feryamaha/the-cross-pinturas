import { ContainerGrid } from "./container";
import { LiquidCard } from "./fx/liquid-card";
import { Reveal, RevealGroup, RevealItem, RevealLines } from "./ui/reveal";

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

// Grid: 3 cards no topo e 2 embaixo ocupando a largura total no desktop.
// No tablet vira 2 colunas; abaixo disso, 1 coluna.
const spanClass = [
    "@desktop:col-span-2",
    "@desktop:col-span-2",
    "@desktop:col-span-2",
    "@desktop:col-span-3",
    "@desktop:col-span-3 @tablet:col-span-2",
];

export function SectionServices() {
    return (
        <section id="servicos" className="bg-base scroll-mt-40">
            <ContainerGrid className="py-20 @desktop:py-28">
                <Reveal preset="fade" delay={0.05}>
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink2 mb-4">
                        O que fazemos
                    </p>
                </Reveal>
                <RevealLines
                    as="h2"
                    lines={["Serviços de pintura", "e acabamento"]}
                    className="font-Poppins font-semibold text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.05] tracking-[-0.04em] text-ink max-w-[20ch] mb-6"
                />
                <Reveal preset="blur" delay={0.25}>
                    <p className="text-base @desktop:text-lg text-ink2 max-w-[60ch] leading-[1.55] mb-14 @desktop:mb-16">
                        Da parede interna ao portão da rua: cada serviço passa pelo
                        mesmo processo de preparo, demãos e revisão antes da entrega.
                    </p>
                </Reveal>

                <RevealGroup
                    className="grid grid-cols-1 @tablet:grid-cols-2 @desktop:grid-cols-6 gap-4"
                    preset="rise"
                    stagger={0.09}
                >
                    {services.map((service, index) => (
                        <RevealItem
                            key={service.index}
                            className={spanClass[index]}
                            preset="rise"
                        >
                            <LiquidCard
                                className="card-light fx-card fx-card--light rounded-card border border-line bg-white"
                                contentClassName="p-6 @desktop:p-8 flex flex-col gap-4"
                            >
                                <span className="text-sm font-medium text-primary">
                                    ({service.index})
                                </span>
                                <h3 className="card-light__title font-Poppins text-xl @desktop:text-2xl font-semibold tracking-[-0.03em]">
                                    {service.title}
                                </h3>
                                <p className="card-light__muted text-[15px] @desktop:text-base leading-[1.6]">
                                    {service.description}
                                </p>
                            </LiquidCard>
                        </RevealItem>
                    ))}
                </RevealGroup>
            </ContainerGrid>
        </section>
    );
}
