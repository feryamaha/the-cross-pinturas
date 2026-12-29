"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { ContainerGrid } from "./container";

// TODO(Fernando): substituir o depoimento abaixo por um depoimento real de
// cliente. Para adicionar novos casos, basta incluir novos itens no array
// (cada um pode ter sua própria foto e depoimento).
const cases = [
    {
        photo: {
            src: "/images/the-cross/portao-branco-frente.jpg",
            alt: "Portão branco entregue pela THE CROSS, vista frontal",
        },
        testimonial: {
            // TODO(Fernando): depoimento placeholder, trocar pelo real
            quote: "A pintura ficou exatamente como combinamos no orçamento: uniforme, sem manchas e com a casa protegida do início ao fim.",
            author: "Cliente — Marília/SP",
        },
    },
];

export function SectionProof() {
    const [activeIndex, setActiveIndex] = useState(0);
    const swiperRef = useRef(null);

    return (
        <section id="trabalhos" className="bg-base">
            <ContainerGrid className="py-20 @desktop:py-28">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink2 mb-4">
                    Trabalho real
                </p>
                <h2 className="font-Poppins font-semibold text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.05] tracking-[-0.04em] text-ink max-w-[22ch] mb-6">
                    Um portão branco, entregue em Marília
                </h2>
                <p className="text-base @desktop:text-lg text-ink2 max-w-[60ch] leading-[1.55] mb-12 @desktop:mb-16">
                    Preparo, proteção e acabamento fino: este portão foi
                    entregue pela THE CROSS. Arraste ou use as setas para
                    ver os depoimentos.
                </p>

                <Swiper
                    modules={[Pagination, Keyboard]}
                    loop={cases.length > 1}
                    speed={900}
                    keyboard={{ enabled: true, onlyInViewport: true }}
                    pagination={{ clickable: true }}
                    onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                        setActiveIndex(swiper.realIndex);
                    }}
                    className="rounded-card overflow-hidden border border-line"
                    aria-label="Depoimentos de clientes"
                >
                    {cases.map((item) => (
                        <SwiperSlide key={item.photo.src} className="relative">
                            <div className="relative aspect-[4/3] @desktop:aspect-[21/9] w-full">
                                <Image
                                    src={item.photo.src}
                                    alt={item.photo.alt}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1280px) 100vw, 1200px"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                            </div>

                            <figure className="absolute bottom-0 left-0 right-0 p-5 @desktop:p-10">
                                <blockquote className="max-w-[52ch]">
                                    <p className="font-Poppins text-lg @desktop:text-2xl font-medium leading-snug tracking-[-0.01em] text-white mb-3">
                                        “{item.testimonial.quote}”
                                    </p>
                                    <figcaption className="text-xs @desktop:text-sm font-medium uppercase tracking-[0.12em] text-white/70">
                                        {item.testimonial.author}
                                    </figcaption>
                                </blockquote>
                            </figure>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {cases.length > 1 && (
                    <div className="mt-6 flex items-center gap-3">
                        {cases.map((item, index) => (
                            <button
                                key={item.photo.src}
                                type="button"
                                aria-label={`Ir para o depoimento ${index + 1} de ${cases.length}`}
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
                )}
            </ContainerGrid>
        </section>
    );
}
