import { ContainerGrid } from "./container";
import { TitleSection } from "./title-section";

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
        <section id="processo" className="bg-ink text-white py-16 @desktop:py-28">
            <ContainerGrid>
                <TitleSection
                    dark
                    subtitle="Como trabalhamos"
                    title="Processo de trabalho em etapas"
                />

                <ol className="grid grid-cols-1 @tablet:grid-cols-2 @desktop:grid-cols-3 gap-x-10 gap-y-12 mb-24 @desktop:mb-32">
                    {processSteps.map((item) => (
                        <li key={item.step} className="border-t border-white/10 pt-6">
                            <span className="font-Poppins text-4xl @desktop:text-5xl font-bold text-primary/90 block mb-4">
                                {item.step}
                            </span>
                            <h3 className="font-Poppins text-xl font-semibold mb-2">
                                {item.title}
                            </h3>
                            <p className="text-sm @desktop:text-base text-white/65 leading-relaxed">
                                {item.description}
                            </p>
                        </li>
                    ))}
                </ol>

                <TitleSection
                    dark
                    subtitle="Por que a THE CROSS"
                    title="O que você pode esperar do serviço"
                />

                <div className="grid grid-cols-1 @desktop:grid-cols-12 gap-10 @desktop:gap-16">
                    <p className="@desktop:col-span-4 text-base @desktop:text-lg text-white/70 leading-relaxed">
                        Trabalho planejado, superfície preparada e acabamento
                        conferido antes da entrega. Cada detalhe combinado
                        aparece no orçamento e no cronograma.
                    </p>
                    <dl className="@desktop:col-span-8 divide-y divide-white/10 border-y border-white/10">
                        {differentials.map((item) => (
                            <div
                                key={item.title}
                                className="grid grid-cols-1 @tablet:grid-cols-3 gap-1 @tablet:gap-8 py-5"
                            >
                                <dt className="font-Poppins font-semibold @tablet:col-span-1">
                                    {item.title}
                                </dt>
                                <dd className="text-sm @desktop:text-base text-white/65 @tablet:col-span-2">
                                    {item.description}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </ContainerGrid>
        </section>
    );
}
