import { SectionCarrousel } from "@/components/section-carrousel";
import { SectionHero } from "@/components/section-hero";
import { SectionProcess } from "@/components/section-process";
import { SectionBanner } from "@/components/section-banner";
import { SectionQuestions } from "@/components/section-questions";
import { SectionOrcamento } from "@/components/section-orcamento";
import SalaInterna from "@/assets/hero/sala-interna.svg";
import FachadaExterna from "@/assets/hero/fachada-externa.svg";
import PortaoPintado from "@/assets/hero/portao-pintado.svg";
import PisoPintado from "@/assets/hero/piso-pintado.svg";
import Cozinha from "@/assets/hero/cozinha.svg";
import Comercio from "@/assets/hero/comercio.svg";

const services = [
    {
        icon: "PaintRoller",
        title: "Pintura interna",
        description:
            "Paredes, tetos e ambientes da casa ou empresa, com preparo completo e acabamento uniforme.",
    },
    {
        icon: "Building2",
        title: "Fachada externa",
        description:
            "Renove a fachada da sua casa ou estabelecimento com tinta adequada para área externa.",
    },
    {
        icon: "Fence",
        title: "Portões e ferragens",
        description:
            "Portões, grades e ferragens pintados ou envernizados com proteção contra ferrugem.",
    },
    {
        icon: "Layers",
        title: "Pisos e revestimentos",
        description:
            "Pisos de madeira envernizados e outros revestimentos para renovar seus ambientes.",
    },
    {
        icon: "KeyRound",
        title: "Pintura para locação/devolução",
        description:
            "Devolução do imóvel em condições de entrega: paredes neutras e uniformes, sem marcas.",
    },
    {
        icon: "Paintbrush",
        title: "Restauração e acabamento",
        description:
            "Reparos, retoques e acabamentos finos para recuperar superfícies desgastadas.",
    },
];

const environments = [
    {
        image: SalaInterna,
        title: "Sala de estar",
        description: "Pintura interna com acabamento fino.",
        badge: "Imagem ilustrativa",
    },
    {
        image: FachadaExterna,
        title: "Fachada residencial",
        description: "Fachada externa renovada por completo.",
        badge: "Imagem ilustrativa",
    },
    {
        image: PortaoPintado,
        title: "Portão residencial",
        description: "Portão pintado com proteção duradoura.",
        badge: "Imagem ilustrativa",
    },
    {
        image: PisoPintado,
        title: "Piso envernizado",
        description: "Piso de madeira com acabamento protegido.",
        badge: "Imagem ilustrativa",
    },
    {
        image: Cozinha,
        title: "Cozinha",
        description: "Ambiente funcional com pintura lavável.",
        badge: "Imagem ilustrativa",
    },
    {
        image: Comercio,
        title: "Comércio",
        description: "Fachada e interior de loja ou escritório.",
        badge: "Imagem ilustrativa",
    },
];

const realWork = [
    {
        image: "/images/the-cross/portao-branco-frente.jpg",
        title: "Portão branco — vista frontal",
        description: "Portão entregue pela THE CROSS em Marília/SP.",
        badge: "Trabalho real",
    },
    {
        image: "/images/the-cross/portao-branco-social.jpg",
        title: "Portão branco — área social",
        description: "Detalhe do acabamento na área social.",
        badge: "Trabalho real",
    },
    {
        image: "/images/the-cross/portao-branco-social-aberto.jpg",
        title: "Portão branco — social aberto",
        description: "Portão aberto mostrando o serviço concluído.",
        badge: "Trabalho real",
    },
    {
        image: "/images/the-cross/portao-branco-interna.jpg",
        title: "Portão branco — vista interna",
        description: "Vista do lado interno do portão pintado.",
        badge: "Trabalho real",
    },
    {
        image: "/images/the-cross/portao-branco-vista-rua.jpg",
        title: "Portão branco — vista da rua",
        description: "Resultado final visto da rua.",
        badge: "Trabalho real",
    },
];

export default function Home() {
    return (
        <>
            <SectionHero />
            <SectionCarrousel
                id="servicos"
                subtitle="O que fazemos"
                title="Serviços de pintura e acabamento"
                data={[...services, ...services]}
            />
            <hr className="border-t border-white border-opacity-10 max-w-grid mx-auto" />
            <SectionCarrousel
                subtitle="Ambientes transformados"
                title="Onde a THE CROSS pinta"
                data={[...environments, ...environments]}
            />
            <hr className="border-t border-white border-opacity-10 max-w-grid mx-auto" />

            <SectionCarrousel
                id="trabalhos"
                subtitle="Prova real"
                title="Trabalho entregue: portão branco"
                data={[...realWork, ...realWork]}
            />

            <SectionProcess />

            <hr className="border-t border-white border-opacity-10 max-w-grid mx-auto" />

            <SectionBanner />
            <SectionQuestions />
            <SectionOrcamento />
        </>
    );
}
