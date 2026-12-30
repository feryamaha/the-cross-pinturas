"use client";

import { useState } from "react";
import { ContainerGrid } from "./container";
import { SplashOnHover } from "./fx/splash-on-hover";
import { useMagnetic } from "./fx/use-magnetic";
import { Reveal, RevealLines } from "./ui/reveal";
import { WHATSAPP_NUMBER } from "@/lib/constants";

const serviceOptions = [
    "Pintura interna",
    "Fachada externa",
    "Portões e ferragens",
    "Pintura para locação/devolução de imóveis",
    "Restauração e acabamento de superfícies pintadas",
    "Outro / ainda não sei",
];

export function SectionOrcamento() {
    const [service, setService] = useState(serviceOptions[0]);
    const [city, setCity] = useState("");
    const [area, setArea] = useState("");
    const [details, setDetails] = useState("");

    const message = [
        "Olá! Vim pelo site da THE CROSS e gostaria de pedir um orçamento.",
        `Serviço: ${service}`,
        city.trim() && `Cidade/bairro: ${city.trim()}`,
        area.trim() && `Medidas aproximadas: ${area.trim()}`,
        details.trim() && `Detalhes: ${details.trim()}`,
    ]
        .filter(Boolean)
        .join("\n");

    const whatsappUrl = WHATSAPP_NUMBER
        ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
        : null;

    // Validação mínima: cidade/bairro + (descrição ou medidas).
    const hasCity = city.trim().length > 0;
    const hasDetails = details.trim().length > 0 || area.trim().length > 0;
    const canSubmit = Boolean(whatsappUrl) && hasCity && hasDetails;
    const magnetic = useMagnetic();

    const inputClass =
        "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-paper text-base placeholder:text-neutral-400 focus:outline-none focus:border-primary transition-colors";

    const labelClass =
        "block text-sm font-medium mb-2 text-neutral-300";

    return (
        <section id="orcamento" className="bg-base scroll-mt-40">
            <ContainerGrid className="py-20 @desktop:py-28">
                <Reveal preset="scale" delay={0.1}>
                <SplashOnHover className="rounded-card bg-ink text-paper overflow-hidden">
                <div className="p-6 @tablet:p-10 @desktop:p-16">
                    <div className="grid gap-12 @desktop:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] @desktop:gap-20">
                        <div>
                            <p className="text-xs font-medium uppercase tracking-[0.12em] text-neutral-400 mb-5">
                                Orçamento sem compromisso
                            </p>
                            <RevealLines
                                as="h2"
                                lines={["Conte o que", "você precisa"]}
                                className="font-Poppins font-semibold text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] tracking-[-0.04em] text-paper max-w-[16ch] mb-6"
                            />
                            <Reveal preset="blur" delay={0.2}>
                            <p className="text-base @desktop:text-lg text-neutral-300 max-w-[46ch] leading-[1.6]">
                                Envie fotos do ambiente pelo WhatsApp ou preencha
                                o formulário. Respondemos com uma estimativa
                                inicial e, se precisar, agendamos a visita
                                técnica.
                            </p>
                            </Reveal>
                        </div>

                        <form
                            className="space-y-5"
                            onSubmit={(event) => event.preventDefault()}
                        >
                            <div>
                                <label htmlFor="orcamento-servico" className={labelClass}>
                                    Tipo de serviço
                                </label>
                                <select
                                    id="orcamento-servico"
                                    value={service}
                                    onChange={(event) => setService(event.target.value)}
                                    className={`${inputClass} appearance-none`}
                                >
                                    {serviceOptions.map((option) => (
                                        <option key={option} value={option} className="bg-ink text-paper">
                                            {option}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid grid-cols-1 @tablet:grid-cols-2 gap-5">
                                <div>
                                    <label htmlFor="orcamento-cidade" className={labelClass}>
                                        Cidade / bairro
                                    </label>
                                    <input
                                        id="orcamento-cidade"
                                        type="text"
                                        value={city}
                                        onChange={(event) => setCity(event.target.value)}
                                        placeholder="Ex.: Marília — Centro"
                                        className={`${inputClass} placeholder:text-neutral-400`}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="orcamento-medidas" className={labelClass}>
                                        Medidas aproximadas
                                    </label>
                                    <input
                                        id="orcamento-medidas"
                                        type="text"
                                        value={area}
                                        onChange={(event) => setArea(event.target.value)}
                                        placeholder="Ex.: sala de 4x5 m"
                                        className={`${inputClass} placeholder:text-neutral-400`}
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="orcamento-detalhes" className={labelClass}>
                                    Descrição do serviço
                                </label>
                                <textarea
                                    id="orcamento-detalhes"
                                    value={details}
                                    onChange={(event) => setDetails(event.target.value)}
                                    rows={4}
                                    placeholder="Ex.: pintura interna de sala e quarto, parede com mofo, portão enferrujado..."
                                    className={`${inputClass} placeholder:text-neutral-400 resize-y`}
                                />
                            </div>

                            {whatsappUrl ? (
                                <>
                                    <a
                                        href={canSubmit ? whatsappUrl : undefined}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-disabled={!canSubmit}
                                        onClick={(event) => {
                                            if (!canSubmit) event.preventDefault();
                                        }}
                                        {...(canSubmit
                                            ? {
                                                  onMouseMove: magnetic.onMouseMove,
                                                  onMouseLeave: magnetic.onMouseLeave,
                                              }
                                            : {})}
                                        className={`block w-full text-center py-4 px-8 rounded-pill font-semibold transition-[color,background-color,transform] duration-[250ms] ${
                                            canSubmit
                                                ? "bg-paper text-ink hover:bg-primary hover:text-white"
                                                : "bg-paper/40 text-ink/50 cursor-not-allowed"
                                        }`}
                                    >
                                        Enviar pelo WhatsApp
                                    </a>
                                    {!canSubmit && (
                                        <p className="text-sm text-neutral-400 text-center">
                                            Preencha cidade/bairro e descrição ou
                                            medidas aproximadas para liberar o envio.
                                        </p>
                                    )}
                                </>
                            ) : (
                                <>
                                    <button
                                        type="button"
                                        disabled
                                        className="w-full bg-paper text-ink py-4 px-8 rounded-pill font-semibold opacity-40 cursor-not-allowed"
                                    >
                                        Enviar pelo WhatsApp
                                    </button>
                                    <p className="text-sm text-neutral-400 text-center">
                                        {/* TODO(Fernando): configurar WHATSAPP_NUMBER em src/lib/constants.js para ativar o envio */}
                                        O canal de WhatsApp está sendo configurado. Em breve você
                                        poderá enviar seu pedido por aqui.
                                    </p>
                                </>
                            )}
                        </form>
                    </div>
                </div>
                </SplashOnHover>
                </Reveal>
            </ContainerGrid>
        </section>
    );
}
