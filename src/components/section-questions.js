import { ContainerGrid } from "./container";
import { TitleSection } from "./title-section";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "./ui/accordion";

const questions = [
    {
        question: "Como funciona o orçamento?",
        response:
            "Você pode pedir o orçamento enviando fotos do ambiente pelo WhatsApp. Para casos mais complexos, fazemos uma visita técnica para avaliar a superfície e fechar um valor justo. O orçamento é apresentado antes de qualquer serviço começar.",
    },
    {
        question: "A tinta e os materiais estão inclusos no preço?",
        response:
            "Sim. O orçamento já considera a tinta e os materiais necessários para o serviço, como massa, selador e acessórios de proteção. TODO(Fernando): confirmar se haverá opções de material à parte ou tinta fornecida pelo cliente.",
    },
    {
        question: "Qual o prazo para concluir o serviço?",
        response:
            "O prazo depende do tamanho do ambiente e do estado da superfície. Depois da avaliação, combinamos um cronograma com você e trabalhamos para cumpri-lo. TODO(Fernando): definir prazo médio de referência para citar no FAQ.",
    },
    {
        question: "Vocês fazem o preparo da parede antes de pintar?",
        response:
            "Sim. O preparo é parte essencial do serviço: proteção do ambiente, raspagem, lixamento e aplicação de fundo ou selador sempre que necessário. Pintar sem preparo é a principal causa de acabamento desuniforme e descascamento.",
    },
    {
        question: "Existe garantia do serviço?",
        response:
            "TODO(Fernando): confirmar política de garantia da THE CROSS antes de publicar. Até lá, respondemos que a vistoria e o registro do antes e depois fazem parte da entrega para sua segurança.",
    },
    {
        question: "Quais as formas de pagamento?",
        response:
            "TODO(Fernando): confirmar formas de pagamento aceitas (PIX, cartão, dinheiro) e condições antes de publicar.",
    },
    {
        question: "Vocês atendem em Marília e região? Qual o raio?",
        response:
            "Nossa base é Marília/SP e atendemos toda a região. TODO(Fernando): confirmar o raio exato de atendimento e eventuais deslocamentos.",
    },
    {
        question: "Posso acompanhar o andamento da obra?",
        response:
            "Sim. Combinamos as etapas do processo e, quando autorizado, registramos fotos do antes e do depois para você acompanhar o resultado.",
    },
];

export function SectionQuestions() {
    return (
        <section id="duvidas" className="pt-10 @desktop:pt-28">
            <ContainerGrid>
                <TitleSection
                    subtitle="Dúvidas frequentes"
                    title="Perguntas e respostas"
                />
                <div>
                    <Accordion type="single" collapsible className="w-full">
                        {questions.map(({ question, response }, index) => (
                            <AccordionItem key={index} value={`question-${index}`}>
                                <AccordionTrigger>{question}</AccordionTrigger>
                                <AccordionContent>{response}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </ContainerGrid>
        </section>
    );
}
