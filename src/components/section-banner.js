import { ContainerGrid } from "./container";
import { getWhatsAppUrl } from "@/lib/constants";

const ctaHref = getWhatsAppUrl(
    "Olá! Vim pelo site da THE CROSS e quero pedir um orçamento."
) ?? "#orcamento";

export function SectionBanner() {
    return (
        <section className="bg-primary-dark">
            <ContainerGrid className="py-16 @desktop:py-24">
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary-dark to-[#5C0E1D] px-8 py-14 @desktop:px-16 @desktop:py-20">
                    <div
                        aria-hidden="true"
                        className="absolute -right-16 -top-16 w-72 h-72 rounded-full border-[28px] border-white/10"
                    />
                    <div
                        aria-hidden="true"
                        className="absolute -right-4 -top-4 w-40 h-40 rounded-full border-[18px] border-white/10"
                    />
                    <div className="relative max-w-2xl">
                        <span className="block text-sm font-semibold uppercase tracking-widest text-white/80 mb-4">
                            A cruz é o pincel do Autor
                        </span>
                        <h2 className="font-Poppins text-4xl @desktop:text-5xl font-bold leading-[1.1] text-white mb-5">
                            Seu imóvel merece um acabamento de verdade.
                        </h2>
                        <p className="text-base @desktop:text-lg text-white/85 mb-9 max-w-xl">
                            Conte o que você precisa e receba um orçamento sem
                            compromisso. Atendimento em Marília e região.
                        </p>
                        <a
                            href={ctaHref}
                            className="inline-block bg-white text-primary-dark py-3.5 px-8 rounded-full font-semibold hover:bg-paper transition-all ease-linear"
                        >
                            Pedir orçamento
                        </a>
                    </div>
                </div>
            </ContainerGrid>
        </section>
    );
}
