"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Keyboard } from "swiper/modules";
import "swiper/css";
import { ContainerGrid } from "../container";
import { getWhatsAppUrl } from "@/lib/constants";

const slides = [
    {
        src: "/images/the-cross/hero/ambiente-interno-pintado.webp",
        alt: "Ambiente interno recém-pintado",
    },
    {
        src: "/images/the-cross/hero/fachada-externa-pintada.webp",
        alt: "Fachada externa de residência recém-pintada",
    },
    {
        src: "/images/the-cross/hero/portao-pintado.webp",
        alt: "Portão residencial recém-pintado",
    },
];

const primaryCta = getWhatsAppUrl(
    "Olá! Vim pelo site da THE CROSS e quero pedir um orçamento."
) ?? "#orcamento";

export function SectionHero() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [reducedMotion, setReducedMotion] = useState(false);
    const swiperRef = useRef(null);

    useEffect(() => {
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");
        setReducedMotion(media.matches);
        const onChange = (event) => setReducedMotion(event.matches);
        media.addEventListener("change", onChange);
        return () => media.removeEventListener("change", onChange);
    }, []);

    const pauseAutoplay = () => swiperRef.current?.autoplay?.stop();
    const resumeAutoplay = () => {
        if (!reducedMotion) swiperRef.current?.autoplay?.start();
    };

    return (
        <section className="bg-base px-3 @desktop:px-6 pt-4 @desktop:pt-6">
            <div
                className="relative w-full min-h-[640px] @desktop:min-h-[82svh] overflow-hidden rounded-card bg-black flex items-end"
                onMouseEnter={pauseAutoplay}
                onMouseLeave={resumeAutoplay}
                onFocus={pauseAutoplay}
                onBlur={resumeAutoplay}
            >
                <Swiper
                    modules={[Autoplay, Keyboard]}
                    loop={true}
                    speed={1200}
                    autoplay={
                        reducedMotion
                            ? false
                            : {
                                  delay: 3000,
                                  disableOnInteraction: false,
                                  pauseOnMouseEnter: true,
                              }
                    }
                    keyboard={{ enabled: true, onlyInViewport: true }}
                    onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                        setActiveIndex(swiper.realIndex);
                    }}
                    style={{ position: "absolute", inset: 0, zIndex: 0 }}
                    className="hero-swiper"
                    aria-label="Carrossel de ambientes pintados"
                >
                    {slides.map((slide, index) => (
                        <SwiperSlide
                            key={slide.src}
                            className="relative !h-full"
                            style={{ height: "100%" }}
                        >
                            <div className="relative w-full h-full">
                                <Image
                                    src={slide.src}
                                    alt={slide.alt}
                                    fill
                                    priority={index === 0}
                                    className="object-cover"
                                    sizes="100vw"
                                />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
                            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent" />
                        </SwiperSlide>
                    ))}
                </Swiper>

                <ContainerGrid className="relative z-10 w-full pb-10 @desktop:pb-14 pt-28">
                    <div className="max-w-[720px]">
                        <p className="text-[11px] @desktop:text-xs font-medium uppercase tracking-[0.16em] text-neutral-300 mb-6">
                            THE CROSS · Pinturas e Acabamentos · Marília/SP
                        </p>
                        <h1 className="font-Poppins font-semibold text-white text-[clamp(2.4rem,5.4vw,5.4rem)] leading-[1.02] tracking-[-0.04em] mb-6">
                            O maior pintor do mundo está pintando a sua casa.
                        </h1>
                        <p className="text-sm italic text-neutral-300 mb-4">
                            “A cruz é o pincel do Autor.”
                        </p>
                        <p className="text-base @desktop:text-lg text-neutral-50/75 max-w-[58ch] leading-[1.55] mb-9">
                            Pintura residencial e comercial em Marília e região,
                            com preparo, acabamento fino e entrega registrada.
                        </p>
                        <div className="flex flex-col @tablet:flex-row @tablet:items-center gap-4">
                            <a
                                href={primaryCta}
                                className="bg-paper text-ink py-3.5 px-7 rounded-pill font-semibold text-[15px] hover:bg-primary hover:text-white transition-colors duration-200 text-center"
                            >
                                Pedir orçamento pelo WhatsApp
                            </a>
                            <a
                                href="#processo"
                                className="border border-white/40 py-3.5 px-7 rounded-pill font-semibold text-[15px] text-white hover:border-primary hover:text-primary transition-colors duration-200 text-center"
                            >
                                Ver como trabalhamos
                            </a>
                        </div>

                        <div className="mt-10 flex items-center gap-4">
                            {slides.map((slide, index) => (
                                <button
                                    key={slide.src}
                                    type="button"
                                    aria-label={`Ir para o slide ${index + 1} de ${slides.length}`}
                                    aria-current={index === activeIndex}
                                    onClick={() => swiperRef.current?.slideToLoop(index)}
                                    className={`h-1.5 rounded-full transition-all duration-200 ${
                                        index === activeIndex
                                            ? "w-8 bg-primary"
                                            : "w-1.5 bg-white/50 hover:bg-white/80"
                                    }`}
                                />
                            ))}
                            <span className="text-[11px] uppercase tracking-[0.12em] text-white/45">
                                Imagens ilustrativas
                            </span>
                        </div>
                    </div>
                </ContainerGrid>
            </div>
        </section>
    );
}
