"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Keyboard } from "swiper/modules";
import "swiper/css";
import { ContainerGrid } from "../container";
import { getWhatsAppUrl } from "@/lib/constants";
import SalaInterna from "@/assets/hero/sala-interna.svg";
import FachadaExterna from "@/assets/hero/fachada-externa.svg";
import PortaoPintado from "@/assets/hero/portao-pintado.svg";
import PisoPintado from "@/assets/hero/piso-pintado.svg";

const slides = [
    {
        src: SalaInterna,
        alt: "Ilustração de uma sala interna recém-pintada",
    },
    {
        src: FachadaExterna,
        alt: "Ilustração de uma fachada externa de residência pintada",
    },
    {
        src: PortaoPintado,
        alt: "Ilustração de um portão residencial recém-pintado",
    },
    {
        src: PisoPintado,
        alt: "Ilustração de um piso de madeira envernizado ou revestido",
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
        <section
            id="topo"
            className="relative w-full min-h-[100svh] flex items-end @desktop:items-center overflow-hidden"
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
                        key={slide.alt}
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
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D12] via-[#0B0D12]/60 to-[#0B0D12]/30 @desktop:bg-gradient-to-r @desktop:from-[#0B0D12]/90 @desktop:via-[#0B0D12]/50 @desktop:to-transparent" />
                    </SwiperSlide>
                ))}
            </Swiper>

            <ContainerGrid className="relative z-10 w-full pb-20 pt-40 @desktop:py-0">
                <div className="max-w-content-desc-hero">
                    <span className="inline-block text-sm @tablet:text-base @desktop:text-lg font-semibold text-primary mb-4">
                        THE CROSS — Pinturas e Acabamentos · Marília/SP
                    </span>
                    <h1 className="text-4xl/normal @tablet:text-6xl/normal @desktop:text-7xl/normal font-Poppins font-bold text-white mb-4">
                        O maior pintor do mundo está pintando a sua casa.
                    </h1>
                    <p className="text-sm italic text-white text-opacity-70 mb-6 @tablet:text-base @desktop:text-lg">
                        “A cruz é o pincel do Autor.”
                    </p>
                    <p className="text-base mb-8 @tablet:text-lg @desktop:text-xl text-white text-opacity-80 max-w-2xl">
                        Pintura residencial e comercial em Marília e região, com
                        preparo, acabamento fino e entrega registrada.
                    </p>
                    <div className="flex flex-col items-start gap-4 @tablet:flex-row @tablet:items-center">
                        <a
                            href={primaryCta}
                            className="bg-primary py-4 px-8 rounded-full font-semibold hover:bg-primary-dark transition-all ease-linear text-center w-full @tablet:w-auto"
                        >
                            Pedir orçamento pelo WhatsApp
                        </a>
                        <a
                            href="#processo"
                            className="border border-white border-opacity-30 py-4 px-8 rounded-full font-semibold hover:border-primary hover:text-primary transition-all ease-linear text-center w-full @tablet:w-auto"
                        >
                            Ver como trabalhamos
                        </a>
                    </div>

                    <div className="mt-10 flex items-center gap-3">
                        {slides.map((slide, index) => (
                            <button
                                key={slide.alt}
                                type="button"
                                aria-label={`Ir para o slide ${index + 1} de ${slides.length}`}
                                aria-current={index === activeIndex}
                                onClick={() => swiperRef.current?.slideToLoop(index)}
                                className={`h-2.5 rounded-full transition-all ease-linear ${
                                    index === activeIndex
                                        ? "w-10 bg-primary"
                                        : "w-2.5 bg-white bg-opacity-30 hover:bg-white hover:bg-opacity-60"
                                }`}
                            />
                        ))}
                        <span className="ml-3 text-xs text-white text-opacity-50">
                            Imagens do carrossel são ilustrativas.
                        </span>
                    </div>
                </div>
            </ContainerGrid>
        </section>
    );
}
