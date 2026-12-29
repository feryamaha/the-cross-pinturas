"use client";

import { useState } from "react";
import { ContainerGrid } from "./container";
import { TitleSection } from "./title-section";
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

    const inputClass =
        "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink text-base placeholder:text-ink/40 focus:outline-none focus:border-primary transition-colors";

    return (
        <section id="orcamento" className="bg-ink text-white py-16 @desktop:py-28">
            <ContainerGrid>
                <TitleSection
                    dark
                    subtitle="Orçamento sem compromisso"
                    title="Conte o que você precisa"
                />
                <div className="max-w-2xl mx-auto rounded-3xl border border-white/10 bg-ink-soft p-6 @desktop:p-10 space-y-5">
                    <div>
                        <label htmlFor="orcamento-servico" className="block text-sm font-medium mb-2 text-white/80">
                            Tipo de serviço
                        </label>
                        <select
                            id="orcamento-servico"
                            value={service}
                            onChange={(event) => setService(event.target.value)}
                            className={`${inputClass} bg-ink-soft text-white border-white/15 focus:border-primary`}
                        >
                            {serviceOptions.map((option) => (
                                <option key={option} value={option} className="bg-ink-soft text-white">
                                    {option}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-1 @tablet:grid-cols-2 gap-5">
                        <div>
                            <label htmlFor="orcamento-cidade" className="block text-sm font-medium mb-2 text-white/80">
                                Cidade / bairro
                            </label>
                            <input
                                id="orcamento-cidade"
                                type="text"
                                value={city}
                                onChange={(event) => setCity(event.target.value)}
                                placeholder="Ex.: Marília — Centro"
                                className={`${inputClass} bg-ink-soft text-white border-white/15 placeholder:text-white/40 focus:border-primary`}
                            />
                        </div>
                        <div>
                            <label htmlFor="orcamento-medidas" className="block text-sm font-medium mb-2 text-white/80">
                                Medidas aproximadas
                            </label>
                            <input
                                id="orcamento-medidas"
                                type="text"
                                value={area}
                                onChange={(event) => setArea(event.target.value)}
                                placeholder="Ex.: sala de 4x5 m"
                                className={`${inputClass} bg-ink-soft text-white border-white/15 placeholder:text-white/40 focus:border-primary`}
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="orcamento-detalhes" className="block text-sm font-medium mb-2 text-white/80">
                            Descrição do serviço
                        </label>
                        <textarea
                            id="orcamento-detalhes"
                            value={details}
                            onChange={(event) => setDetails(event.target.value)}
                            rows={4}
                            placeholder="Ex.: pintura interna de sala e quarto, parede com mofo, portão enferrujado..."
                            className={`${inputClass} bg-ink-soft text-white border-white/15 placeholder:text-white/40 focus:border-primary resize-y`}
                        />
                    </div>

                    {whatsappUrl ? (
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full text-center bg-primary py-4 px-8 rounded-full font-semibold text-white hover:bg-primary-dark transition-all ease-linear"
                        >
                            Enviar pelo WhatsApp
                        </a>
                    ) : (
                        <>
                            <button
                                type="button"
                                disabled
                                className="w-full bg-primary py-4 px-8 rounded-full font-semibold text-white opacity-50 cursor-not-allowed"
                            >
                                Enviar pelo WhatsApp
                            </button>
                            <p className="text-sm text-white/50 text-center">
                                {/* TODO(Fernando): configurar WHATSAPP_NUMBER em src/lib/constants.js para ativar o envio */}
                                O canal de WhatsApp está sendo configurado. Em breve você
                                poderá enviar seu pedido por aqui.
                            </p>
                        </>
                    )}
                </div>
            </ContainerGrid>
        </section>
    );
}
