"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Keyboard } from "swiper/modules";
import "swiper/css";
import { ContainerGrid } from "./container";
import { Reveal, RevealLines } from "./ui/reveal";

// TODO(Fernando): substituir os depoimentos abaixo por depoimentos reais de
// clientes. Para adicionar novos casos, basta incluir novos itens no array.
const cases = [
    {
        title: "Portão branco",
        before: {
            src: "/images/the-cross/portao-branco-frente-antes.jpg",
            alt: "Portão antes da pintura, vista frontal",
        },
        after: {
            src: "/images/the-cross/portao-branco-frente.jpg",
            alt: "Portão branco entregue pela THE CROSS, vista frontal",
        },
        testimonial: {
            // TODO(Fernando): depoimento placeholder, trocar pelo real
            quote: "A pintura ficou exatamente como combinamos no orçamento: uniforme, sem manchas e com a casa protegida do início ao fim.",
            author: "Cliente — Marília/SP",
        },
    },
    {
        title: "Fachada de residência",
        before: {
            src: "/images/the-cross/my-house-antes.jpeg",
            alt: "Fachada da residência antes da pintura",
        },
        after: {
            src: "/images/the-cross/my-house-depois.jpeg",
            alt: "Fachada da residência depois da pintura",
        },
        testimonial: {
            // TODO(Fernando): depoimento placeholder, trocar pelo real
            quote: "A fachada ficou com acabamento de revista: cor uniforme, sem escorridos e entrega dentro do prazo combinado.",
            author: "Cliente — Marília/SP",
        },
    },
];

export function SectionProof() {
    const [activeIndex, setActiveIndex] = useState(0);
    const swiperRef = useRef(null);

    return (
        <section id="trabalhos" className="bg-base scroll-mt-40">
            <ContainerGrid className="py-20 @desktop:py-28">
                <Reveal preset="fade" delay={0.05}>
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink2 mb-4">
                        Trabalho real
                    </p>
                </Reveal>
                <RevealLines
                    as="h2"
                    lines={["Antes e depois de", "trabalhos reais"]}
                    className="font-Poppins font-semibold text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.05] tracking-[-0.04em] text-ink max-w-[22ch] mb-6"
                />
                <Reveal preset="blur" delay={0.25}>
                    <p className="text-base @desktop:text-lg text-ink2 max-w-[60ch] leading-[1.55] mb-12 @desktop:mb-16">
                        Preparo, proteção e acabamento fino em cada entrega. Arraste
                        ou use as setas para ver os casos.
                    </p>
                </Reveal>

                <Reveal preset="scale" delay={0.1}>
                <div className="relative">
                    <Swiper
                        modules={[Keyboard]}
                        loop={cases.length > 1}
                        speed={900}
                        keyboard={{ enabled: true, onlyInViewport: true }}
                        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                        onSwiper={(swiper) => {
                            swiperRef.current = swiper;
                            setActiveIndex(swiper.realIndex);
                        }}
                        className="rounded-card overflow-hidden border border-line"
                        aria-label="Casos de trabalho antes e depois"
                    >
                    {cases.map((item) => (
                        <SwiperSlide key={item.title} className="relative">
                            <div className="relative">
                                <div className="grid grid-cols-1 @tablet:grid-cols-2 gap-2 @desktop:gap-4 p-2 @desktop:p-4 bg-black">
                                    <figure className="relative aspect-[4/3] @desktop:aspect-[16/9] overflow-hidden rounded-card">
                                        <Image
                                            src={item.before.src}
                                            alt={item.before.alt}
                                            fill
                                            className="object-cover"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px"
                                        />
                                        <span className="absolute top-3 left-3 text-[11px] font-medium uppercase tracking-[0.1em] bg-black text-white py-1.5 px-3 rounded-pill">
                                            Antes
                                        </span>
                                    </figure>
                                    <figure className="relative aspect-[4/3] @desktop:aspect-[16/9] overflow-hidden rounded-card">
                                        <Image
                                            src={item.after.src}
                                            alt={item.after.alt}
                                            fill
                                            className="object-cover"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px"
                                        />
                                        <span className="absolute top-3 left-3 text-[11px] font-medium uppercase tracking-[0.1em] bg-white text-ink border border-ink py-1.5 px-3 rounded-pill">
                                            Depois
                                        </span>
                                    </figure>
                                </div>
                                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
                                <figure className="absolute bottom-0 inset-x-0 px-2 @desktop:px-4 pb-4 @desktop:pb-6">
                                    <blockquote className="max-w-[52ch]">
                                        <p className="font-Poppins text-base @desktop:text-2xl font-medium leading-snug tracking-[-0.01em] text-white mb-2 @desktop:mb-3">
                                            “{item.testimonial.quote}”
                                        </p>
                                        <figcaption className="text-[11px] @desktop:text-sm font-medium uppercase tracking-[0.12em] text-white/70">
                                            {item.testimonial.author}
                                        </figcaption>
                                    </blockquote>
                                </figure>
                            </div>
                        </SwiperSlide>
                    ))}
                    </Swiper>

                    <button
                        type="button"
                        aria-label="Caso anterior"
                        onClick={() => swiperRef.current?.slidePrev()}
                        className="absolute left-3 @desktop:left-6 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 @desktop:h-12 @desktop:w-12 items-center justify-center rounded-full border border-line bg-paper/95 text-ink shadow-sm transition-colors duration-200 hover:bg-ink hover:text-paper"
                    >
                        <ChevronLeft size={20} aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        aria-label="Próximo caso"
                        onClick={() => swiperRef.current?.slideNext()}
                        className="absolute right-3 @desktop:right-6 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 @desktop:h-12 @desktop:w-12 items-center justify-center rounded-full border border-line bg-paper/95 text-ink shadow-sm transition-colors duration-200 hover:bg-ink hover:text-paper"
                    >
                        <ChevronRight size={20} aria-hidden="true" />
                    </button>
                </div>
                </Reveal>

                <div className="mt-6 flex items-center gap-3">
                    <span className="text-xs font-medium uppercase tracking-[0.12em] text-ink2">
                        Caso {String(activeIndex + 1).padStart(2, "0")} /{" "}
                        {String(cases.length).padStart(2, "0")}
                    </span>
                    {cases.map((item, index) => (
                        <button
                            key={item.title}
                            type="button"
                            aria-label={`Ir para o caso ${index + 1} de ${cases.length}`}
                            aria-current={index === activeIndex}
                            onClick={() => swiperRef.current?.slideToLoop(index)}
                            className={`h-1.5 rounded-full transition-all duration-200 ${
                                index === activeIndex
                                    ? "w-8 bg-primary"
                                    : "w-1.5 bg-ink/30 hover:bg-ink/60"
                            }`}
                        />
                    ))}
                </div>
            </ContainerGrid>
        </section>
    );
}
