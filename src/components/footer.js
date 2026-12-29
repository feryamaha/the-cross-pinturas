import Image from "next/image";
import { ContainerGrid } from "./container";
import { getWhatsAppUrl } from "@/lib/constants";

const ctaHref = getWhatsAppUrl() ?? "#orcamento";

const footerNav = [
    {
        titleMenu: "Navegação",
        items: [
            { label: "Serviços", href: "#servicos" },
            { label: "Processo", href: "#processo" },
            { label: "Trabalhos", href: "#trabalhos" },
            { label: "Dúvidas", href: "#duvidas" },
        ],
    },
    {
        titleMenu: "Serviços",
        items: [
            { label: "Pintura interna", href: "#servicos" },
            { label: "Fachada externa", href: "#servicos" },
            { label: "Portões e ferragens", href: "#servicos" },
            { label: "Pisos e revestimentos", href: "#servicos" },
        ],
    },
];

export function Footer() {
    return (
        <footer className="py-10 @laptop:pt-32 @laptop:pb-14 border-t border-white border-opacity-10">
            <ContainerGrid className="flex flex-col @laptop:flex-row justify-between gap-10">
                <div className="text-left max-w-full @laptop:max-w-left-cont-footer">
                    <Image
                        src="/images/the-cross/logo-the-cross.webp"
                        alt="THE CROSS — Pinturas e Acabamentos"
                        width={220}
                        height={80}
                        className="h-12 w-auto"
                    />
                    <p className="mt-4 mb-2 font-Poppins text-xl">
                        O maior pintor do mundo está pintando a sua casa.
                    </p>
                    <p className="mb-2 text-white text-opacity-70 italic">
                        “A cruz é o pincel do Autor.”
                    </p>
                    <p className="mb-6 text-lg text-white text-opacity-70">
                        Pintura residencial e comercial em Marília/SP e região.
                    </p>
                    <a
                        href={ctaHref}
                        className="flex justify-center w-full bg-primary py-4 px-7 rounded-full font-medium hover:bg-primary-dark transition-all ease-linear"
                    >
                        Pedir orçamento pelo WhatsApp
                    </a>
                </div>
                <div className="gap-10 @laptop:gap-20 flex flex-col @laptop:flex-row">
                    {footerNav.map(({ titleMenu, items }) => (
                        <div key={`Menu-${titleMenu}`}>
                            <strong className="block text-xl mb-4">{titleMenu}</strong>
                            <ul className="space-y-4">
                                {items.map((item) => (
                                    <li key={item.href + item.label}>
                                        <a
                                            className="text-lg text-white text-opacity-70 hover:text-primary transition-colors"
                                            href={item.href}
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </ContainerGrid>
        </footer>
    );
}
