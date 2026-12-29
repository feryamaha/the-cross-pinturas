import { CardFeature } from "./card-feature";
import { ContainerGrid } from "./container";
import { TitleSection } from "./title-section";

const processSteps = [
    {
        step: "1",
        icon: "ClipboardCheck",
        title: "Avaliação",
        description:
            "Entendemos o que você precisa: ambiente, estado da superfície e resultado esperado.",
    },
    {
        step: "2",
        icon: "ShieldCheck",
        title: "Proteção do ambiente",
        description:
            "Protegemos piso, móveis e objetos para que a obra não suje o que já está pronto.",
    },
    {
        step: "3",
        icon: "Brush",
        title: "Preparo da superfície",
        description:
            "Raspagem, lixamento e tratamento de imperfeições antes de qualquer camada de tinta.",
    },
    {
        step: "4",
        icon: "Layers",
        title: "Fundo e selagem",
        description:
            "Aplicamos fundo preparador ou selador sempre que a superfície exigir.",
    },
    {
        step: "5",
        icon: "PaintRoller",
        title: "Pintura em demãos",
        description:
            "Aplicação das camadas de tinta com técnica e cobertura uniforme.",
    },
    {
        step: "6",
        icon: "BadgeCheck",
        title: "Revisão e entrega registrada",
        description:
            "Conferência final do acabamento e registro do antes e depois para sua segurança.",
    },
];

const differentials = [
    {
        icon: "Camera",
        title: "Orçamento prévio por fotos",
        description:
            "Envie fotos do ambiente e receba uma estimativa antes mesmo da visita.",
    },
    {
        icon: "MapPin",
        title: "Visita técnica quando necessária",
        description:
            "Para casos mais complexos, avaliamos o local presencialmente. TODO(Fernando): confirmar raio de atendimento e se a visita é gratuita.",
    },
    {
        icon: "Calculator",
        title: "Cálculo de tinta e material",
        description:
            "O orçamento já considera tinta e materiais necessários para o serviço.",
    },
    {
        icon: "Clock",
        title: "Prazo combinado",
        description:
            "O cronograma é alinhado com você antes do início e respeitado até a entrega.",
    },
    {
        icon: "Images",
        title: "Registro do antes e depois",
        description:
            "Fotos do resultado somente com autorização — nada é publicado sem permissão.",
    },
    {
        icon: "Sparkles",
        title: "Limpeza pós-pintura",
        description:
            "Ao final, o ambiente é limpo e entregue pronto para você usar.",
    },
];

export function SectionProcess() {
    return (
        <>
            <section id="processo" className="py-10 @desktop:py-28">
                <ContainerGrid>
                    <TitleSection
                        subtitle="Como trabalhamos"
                        title="Processo de trabalho em etapas"
                    />
                    <div className="grid grid-cols-1 @tablet:grid-cols-2 @desktop:grid-cols-3 gap-4 @desktop:gap-6">
                        {processSteps.map((item) => (
                            <CardFeature key={item.title} {...item} />
                        ))}
                    </div>
                </ContainerGrid>
            </section>

            <section className="py-10 @desktop:py-20">
                <ContainerGrid>
                    <TitleSection
                        subtitle="Confiança e transparência"
                        title="Por que escolher a THE CROSS"
                    />
                    <div className="grid grid-cols-1 @tablet:grid-cols-2 @desktop:grid-cols-3 gap-4 @desktop:gap-6">
                        {differentials.map((item) => (
                            <CardFeature key={item.title} {...item} />
                        ))}
                    </div>
                </ContainerGrid>
            </section>
        </>
    );
}
