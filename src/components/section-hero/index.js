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
        <section
            id="topo"
            className="relative w-full min-h-[100svh] flex items-end overflow-hidden"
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
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D12] via-[#0B0D12]/50 to-[#0B0D12]/20 @desktop:bg-gradient-to-r @desktop:from-[#0B0D12]/85 @desktop:via-[#0B0D12]/35 @desktop:to-transparent" />
                    </SwiperSlide>
                ))}
            </Swiper>

            <ContainerGrid className="relative z-10 w-full pb-16 pt-36 @desktop:pb-24 @desktop:pt-40">
                <div className="max-w-read-hero">
                    <span className="inline-block text-sm @desktop:text-base font-semibold uppercase tracking-widest text-primary mb-5">
                        Pinturas e Acabamentos · Marília/SP
                    </span>
                    <h1 className="font-Poppins font-bold text-white text-[clamp(2.4rem,7vw,4rem)] leading-[1.06] tracking-tight mb-5">
                        O maior pintor do mundo está pintando a sua casa.
                    </h1>
                    <p className="text-base italic text-white text-opacity-70 mb-6 @desktop:text-lg">
                        “A cruz é o pincel do Autor.”
                    </p>
                    <p className="text-base @desktop:text-lg text-white text-opacity-85 max-w-xl mb-9">
                        Pintura residencial e comercial em Marília e região, com
                        preparo, acabamento fino e entrega registrada.
                    </p>
                    <div className="flex flex-col @tablet:flex-row @tablet:items-center gap-4">
                        <a
                            href={primaryCta}
                            className="bg-primary py-3.5 px-7 rounded-full font-semibold text-base text-white hover:bg-primary-dark transition-all ease-linear text-center"
                        >
                            Pedir orçamento pelo WhatsApp
                        </a>
                        <a
                            href="#processo"
                            className="border border-white/50 py-3.5 px-7 rounded-full font-semibold text-base text-white hover:border-primary hover:text-primary transition-all ease-linear text-center"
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
                                className={`h-1.5 rounded-full transition-all ease-linear ${
                                    index === activeIndex
                                        ? "w-8 bg-primary"
                                        : "w-1.5 bg-white/50 hover:bg-white/80"
                                }`}
                            />
                        ))}
                        <span className="text-xs text-white/50">
                            Imagens ilustrativas
                        </span>
                    </div>
                </div>
            </ContainerGrid>
        </section>
    );
}
