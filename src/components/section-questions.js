import { ContainerGrid } from "./container";
import { Reveal, RevealLines } from "./ui/reveal";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "./ui/accordion";

// TODO(Fernando): confirmar política de garantia, formas de pagamento e raio
// exato de atendimento antes de detalhar essas respostas.
const questions = [
    {
        question: "Como funciona o orçamento?",
        response:
            "Você pode pedir o orçamento enviando fotos do ambiente. Para casos mais complexos, fazemos uma visita técnica para avaliar a superfície e fechar um valor justo. O orçamento é apresentado antes de qualquer serviço começar.",
    },
    {
        question: "A tinta e os materiais estão inclusos no preço?",
        response:
            "O orçamento já considera a tinta e os materiais necessários para o serviço. Se você preferir fornecer algum material, isso é combinado na hora de fechar o valor.",
    },
    {
        question: "Qual o prazo para concluir o serviço?",
        response:
            "O prazo depende do tamanho do ambiente e do estado da superfície. Depois da avaliação, combinamos um cronograma com você e trabalhamos para cumpri-lo.",
    },
    {
        question: "Vocês fazem o preparo da parede antes de pintar?",
        response:
            "Sim. O preparo é parte essencial do serviço: proteção do ambiente, raspagem, lixamento e aplicação de fundo ou selador sempre que necessário. Pintar sem preparo é a principal causa de acabamento desuniforme.",
    },
    {
        question: "Existe garantia do serviço?",
        response:
            "As condições de garantia são informadas no orçamento de cada serviço, antes do início do trabalho.",
    },
    {
        question: "Quais as formas de pagamento?",
        response:
            "As condições e formas de pagamento são combinadas junto com o orçamento, de acordo com o serviço.",
    },
    {
        question: "Vocês atendem em Marília e região?",
        response:
            "Nossa base é Marília/SP e atendemos a região. Para confirmar o atendimento da sua cidade, fale com a gente pelo WhatsApp.",
    },
    {
        question: "Posso acompanhar o andamento da obra?",
        response:
            "Sim. Combinamos as etapas do processo e, quando autorizado, registramos fotos do antes e do depois para você acompanhar o resultado.",
    },
];

export function SectionQuestions() {
    return (
        <section id="duvidas" className="bg-surface scroll-mt-40">
            <ContainerGrid className="py-20 @desktop:py-28">
                <div className="grid gap-12 @desktop:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] @desktop:gap-20">
                    <div className="@desktop:sticky @desktop:top-28 @desktop:self-start">
                        <Reveal preset="fade" delay={0.05}>
                            <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink2 mb-5">
                                Dúvidas frequentes
                            </p>
                        </Reveal>
                        <RevealLines
                            as="h2"
                            lines={["Perguntas", "e respostas"]}
                            className="font-Poppins font-semibold text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.05] tracking-[-0.04em] text-ink max-w-[16ch] mb-6"
                        />
                        <Reveal preset="blur" delay={0.25}>
                            <p className="text-base @desktop:text-lg text-ink2 max-w-[46ch] leading-[1.6]">
                                Não encontrou o que procurava? Fale com a gente pelo
                                orçamento e tire suas dúvidas direto.
                            </p>
                        </Reveal>
                    </div>

                    <Reveal preset="scale" delay={0.15}>
                    <Accordion
                        type="single"
                        collapsible
                        className="flex flex-col gap-3 w-full"
                    >
                        {questions.map(({ question, response }, index) => (
                            <AccordionItem
                                key={index}
                                value={`question-${index}`}
                                className="rounded-card border border-line bg-white px-5 @desktop:px-7 hover:border-ink/40 has-[[data-state=open]]:bg-ink has-[[data-state=open]]:border-ink has-[[data-state=open]]:hover:border-ink transition-[border-color,background-color] duration-200"
                            >
                                <AccordionTrigger className="font-Poppins text-[17px] @desktop:text-lg font-semibold tracking-[-0.01em] text-ink hover:text-primary data-[state=open]:text-paper py-6">
                                    {question}
                                </AccordionTrigger>
                                <AccordionContent className="pb-6">
                                    <p className="max-w-[62ch] text-[15px] leading-[1.65]">
                                        {response}
                                    </p>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                    </Reveal>
                </div>
            </ContainerGrid>
        </section>
    );
}
