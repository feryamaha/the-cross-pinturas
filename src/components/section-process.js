import { ContainerGrid } from "./container";
import { LiquidCard } from "./fx/liquid-card";
import { Reveal, RevealGroup, RevealItem, RevealLines } from "./ui/reveal";

const processSteps = [
    {
        step: "01",
        title: "Avaliação",
        description:
            "Entendemos o ambiente, o estado da superfície e o resultado esperado.",
    },
    {
        step: "02",
        title: "Proteção",
        description:
            "Protegemos piso, móveis e objetos antes de começar a obra.",
    },
    {
        step: "03",
        title: "Preparo",
        description:
            "Raspagem, lixamento e tratamento das imperfeições da superfície.",
    },
    {
        step: "04",
        title: "Fundo",
        description:
            "Selador ou fundo preparador sempre que a superfície exigir.",
    },
    {
        step: "05",
        title: "Pintura",
        description:
            "Aplicação das camadas de tinta com cobertura uniforme.",
    },
    {
        step: "06",
        title: "Entrega",
        description:
            "Revisão final, limpeza e registro do antes e depois.",
    },
];

const differentials = [
    {
        title: "Orçamento por fotos",
        description: "Estimativa prévia a partir de fotos do ambiente.",
    },
    {
        title: "Visita técnica",
        description: "Avaliação presencial para os casos mais complexos.",
    },
    {
        title: "Prazo combinado",
        description: "Cronograma alinhado com você antes do início.",
    },
    {
        title: "Registro do antes e depois",
        description: "Fotos do resultado somente com autorização.",
    },
    {
        title: "Limpeza pós-pintura",
        description: "Ambiente entregue limpo e pronto para usar.",
    },
];

// Etapas: 3 por linha no desktop (6 itens = 2 fileiras), 2 por linha no tablet.
const stepSpanClass = "@desktop:col-span-2";

// Diferenciais: mesmo grid dos serviços, 3 no topo e 2 embaixo no desktop.
const diffSpanClass = [
    "@desktop:col-span-2",
    "@desktop:col-span-2",
    "@desktop:col-span-2",
    "@desktop:col-span-3",
    "@desktop:col-span-3 @tablet:col-span-2",
];

export function SectionProcess() {
    return (
        <>
            <section id="processo" className="bg-black text-neutral-50 py-20 @desktop:py-28 scroll-mt-40">
                <ContainerGrid>
                    <Reveal preset="fade" delay={0.05}>
                        <p className="text-xs font-medium uppercase tracking-[0.12em] text-neutral-400 mb-4">
                            Processo
                        </p>
                    </Reveal>
                    <RevealLines
                        as="h2"
                        lines={["Seis etapas, do primeiro", "contato à entrega"]}
                        className="font-Poppins font-semibold text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.05] tracking-[-0.04em] text-neutral-50 max-w-[22ch] mb-6"
                    />
                    <Reveal preset="blur" delay={0.25}>
                        <p className="text-base @desktop:text-lg text-neutral-50/65 max-w-[60ch] leading-[1.55] mb-14 @desktop:mb-16">
                            O mesmo método para cada serviço: avaliar, proteger,
                            preparar, fundar, pintar e entregar com revisão.
                        </p>
                    </Reveal>

                    <RevealGroup
                        className="grid grid-cols-1 @tablet:grid-cols-2 @desktop:grid-cols-6 gap-4"
                        preset="rise"
                        stagger={0.08}
                    >
                        {processSteps.map((item) => (
                            <RevealItem
                                key={item.step}
                                className={stepSpanClass}
                                preset="rise"
                            >
                                <LiquidCard
                                    className="fx-card fx-card--dark rounded-card border border-white/10 bg-white/5"
                                    contentClassName="p-6 @desktop:p-8 flex flex-col gap-4"
                                >
                                    <span className="font-Poppins text-sm font-semibold text-primary">
                                        {item.step}
                                    </span>
                                    <h3 className="font-Poppins text-xl @desktop:text-2xl font-semibold tracking-[-0.03em] text-neutral-50">
                                        {item.title}
                                    </h3>
                                    <p className="text-[15px] @desktop:text-base leading-[1.6] text-neutral-50/65">
                                        {item.description}
                                    </p>
                                </LiquidCard>
                            </RevealItem>
                        ))}
                    </RevealGroup>
                </ContainerGrid>
            </section>

            <section className="bg-surface">
                <ContainerGrid className="py-20 @desktop:py-28">
                    <Reveal preset="fade" delay={0.05}>
                        <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink2 mb-4">
                            Por que a THE CROSS
                        </p>
                    </Reveal>
                    <RevealLines
                        as="h2"
                        lines={["O que você pode", "esperar do serviço"]}
                        className="font-Poppins font-semibold text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.05] tracking-[-0.04em] text-ink max-w-[22ch] mb-6"
                    />
                    <Reveal preset="blur" delay={0.25}>
                        <p className="text-base @desktop:text-lg text-ink max-w-[60ch] leading-[1.55] mb-14 @desktop:mb-16">
                            Trabalho planejado, superfície preparada e acabamento
                            conferido antes da entrega. Cada detalhe combinado
                            aparece no orçamento e no cronograma.
                        </p>
                    </Reveal>

                    <RevealGroup
                        className="grid grid-cols-1 @tablet:grid-cols-2 @desktop:grid-cols-6 gap-4"
                        preset="rise"
                        stagger={0.08}
                    >
                        {differentials.map((item, index) => (
                            <RevealItem
                                key={item.title}
                                className={diffSpanClass[index]}
                                preset="rise"
                            >
                                <LiquidCard
                                    className="card-light fx-card fx-card--light rounded-card border border-line bg-white"
                                    contentClassName="p-6 @desktop:p-8 flex flex-col gap-3"
                                >
                                    <h3 className="card-light__title font-Poppins text-lg @desktop:text-xl font-semibold tracking-[-0.02em]">
                                        {item.title}
                                    </h3>
                                    <p className="card-light__muted text-[15px] @desktop:text-base leading-[1.6]">
                                        {item.description}
                                    </p>
                                </LiquidCard>
                            </RevealItem>
                        ))}
                    </RevealGroup>
                </ContainerGrid>
            </section>
        </>
    );
}
