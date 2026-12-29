import { ContainerGrid } from "./container";
import { TitleSection } from "./title-section";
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
        <section id="duvidas" className="bg-paper text-ink py-16 @desktop:py-28">
            <ContainerGrid>
                <TitleSection
                    subtitle="Dúvidas frequentes"
                    title="Perguntas e respostas"
                />
                <div className="max-w-3xl">
                    <Accordion type="single" collapsible className="w-full">
                        {questions.map(({ question, response }, index) => (
                            <AccordionItem
                                key={index}
                                value={`question-${index}`}
                                className="border-ink/15"
                            >
                                <AccordionTrigger className="text-ink hover:text-primary">
                                    {question}
                                </AccordionTrigger>
                                <AccordionContent className="text-ink/70">
                                    {response}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </ContainerGrid>
        </section>
    );
}
