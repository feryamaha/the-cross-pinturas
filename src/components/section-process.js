import { ContainerGrid } from "./container";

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

export function SectionProcess() {
    return (
        <>
            <section id="processo" className="bg-black text-neutral-50 py-20 @desktop:py-28">
                <ContainerGrid>
                    <div className="grid gap-12 @desktop:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] @desktop:gap-20">
                        <div>
                            <p className="text-xs font-medium uppercase tracking-[0.12em] text-neutral-400 mb-5">
                                Processo
                            </p>
                            <h2 className="font-Poppins font-semibold text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.05] tracking-[-0.04em] text-neutral-50 max-w-[18ch] mb-6">
                                Seis etapas, do primeiro contato à entrega
                            </h2>
                            <p className="text-base @desktop:text-lg text-neutral-50/65 max-w-[46ch] leading-[1.6]">
                                O mesmo método para cada serviço: avaliar,
                                proteger, preparar, fundar, pintar e entregar
                                com revisão.
                            </p>
                        </div>

                        <ol>
                            {processSteps.map((item) => (
                                <li
                                    key={item.step}
                                    className="flex gap-6 border-t border-white/10 py-6"
                                >
                                    <span className="font-Poppins text-sm font-semibold text-primary pt-1 shrink-0 w-8">
                                        {item.step}
                                    </span>
                                    <div>
                                        <h3 className="font-Poppins text-lg @desktop:text-xl font-semibold text-neutral-50 mb-1.5">
                                            {item.title}
                                        </h3>
                                        <p className="text-[15px] leading-[1.6] text-neutral-50/65">
                                            {item.description}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                </ContainerGrid>
            </section>

            <section className="bg-surface">
                <ContainerGrid className="py-20 @desktop:py-28">
                    <div className="grid gap-12 @desktop:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] @desktop:gap-20">
                        <div className="@desktop:sticky @desktop:top-28 @desktop:self-start">
                            <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink2 mb-5">
                                Por que a THE CROSS
                            </p>
                            <h2 className="font-Poppins font-semibold text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.05] tracking-[-0.04em] text-ink max-w-[16ch] mb-6">
                                O que você pode esperar do serviço
                            </h2>
                            <p className="text-base @desktop:text-lg text-ink2 max-w-[44ch] leading-[1.6]">
                                Trabalho planejado, superfície preparada e
                                acabamento conferido antes da entrega. Cada
                                detalhe combinado aparece no orçamento e no
                                cronograma.
                            </p>
                        </div>

                        <dl>
                            {differentials.map((item) => (
                                <div
                                    key={item.title}
                                    className="grid grid-cols-1 @tablet:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-1 @tablet:gap-8 border-t border-line py-6"
                                >
                                    <dt className="font-Poppins text-lg @desktop:text-xl font-semibold tracking-[-0.02em] text-ink">
                                        {item.title}
                                    </dt>
                                    <dd className="text-[15px] @desktop:text-base leading-[1.6] text-ink2">
                                        {item.description}
                                    </dd>
                                </div>
                            ))}
                            <div className="border-t border-line" />
                        </dl>
                    </div>
                </ContainerGrid>
            </section>
        </>
    );
}
