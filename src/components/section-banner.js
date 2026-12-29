import Image from "next/image";
import { ContainerGrid } from "./container";
import { getWhatsAppUrl } from "@/lib/constants";

const ctaHref = getWhatsAppUrl(
    "Olá! Vim pelo site da THE CROSS e quero pedir um orçamento."
) ?? "#orcamento";

export function SectionBanner() {
    return (
        <section>
            <ContainerGrid>
                <div className="relative w-full h-auto @laptop:h-area-banner rounded-xl overflow-hidden flex flex-col items-center justify-center py-12 @laptop:py-0 px-4 @laptop:px-0">
                    <Image
                        src="/images/the-cross/portao-branco-vista-rua.jpg"
                        alt="Portão branco entregue pela THE CROSS, visto da rua"
                        fill
                        className="object-cover -z-10"
                        sizes="(max-width: 1280px) 100vw, 1240px"
                    />
                    <div className="absolute inset-0 bg-[#0B0D12]/80 -z-10" />
                    <h2 className="text-3xl @laptop:text-6xl/snug font-Poppins text-center mb-4">
                        Seu imóvel merece um acabamento de verdade.
                    </h2>
                    <p className="text-center text-base @laptop:text-xl mb-6 max-w-2xl text-white text-opacity-80">
                        Conte o que você precisa e receba um orçamento sem
                        compromisso. Atendimento em Marília e região.
                    </p>
                    <a
                        href={ctaHref}
                        className="bg-primary py-4 px-10 rounded-full font-semibold hover:bg-primary-dark transition-all ease-linear"
                    >
                        Pedir orçamento
                    </a>
                </div>
            </ContainerGrid>
        </section>
    );
}
