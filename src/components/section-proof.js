import Image from "next/image";
import { ContainerGrid } from "./container";
import { TitleSection } from "./title-section";

const photos = [
    {
        src: "/images/the-cross/portao-branco-vista-rua.jpg",
        alt: "Portão branco entregue pela THE CROSS, visto da rua",
        caption: "Vista da rua — portão branco",
        main: true,
    },
    {
        src: "/images/the-cross/portao-branco-frente.jpg",
        alt: "Portão branco entregue pela THE CROSS, vista frontal",
        caption: "Vista frontal detalhada",
        main: false,
    },
    {
        src: "/images/the-cross/portao-branco-interna.jpg",
        alt: "Portão branco entregue pela THE CROSS, vista interna",
        caption: "Vista interna",
        main: false,
    },
];

export function SectionProof() {
    return (
        <section id="trabalhos" className="bg-[#0E1015] text-white py-16 @desktop:py-28">
            <ContainerGrid>
                <TitleSection
                    dark
                    subtitle="Trabalho real"
                    title="Um portão branco, entregue em Marília"
                />
                <p className="text-base @desktop:text-lg text-white/70 max-w-2xl mb-12 @desktop:mb-16">
                    Preparo, proteção e acabamento fino — este portão foi
                    entregue pela THE CROSS. As fotos mostram o resultado
                    final do serviço.
                </p>

                <div className="grid grid-cols-1 @desktop:grid-cols-12 gap-4 @desktop:gap-6">
                    {photos.map((photo) => (
                        <figure
                            key={photo.src}
                            className={`relative rounded-2xl overflow-hidden ${
                                photo.main
                                    ? "aspect-[4/3] @desktop:col-span-7 @desktop:row-span-2 @desktop:aspect-auto"
                                    : "aspect-[4/3] @desktop:col-span-5 @desktop:aspect-[16/10]"
                            }`}
                        >
                            <Image
                                src={photo.src}
                                alt={photo.alt}
                                fill
                                className="object-cover"
                                sizes={
                                    photo.main
                                        ? "(max-width: 1280px) 100vw, 60vw"
                                        : "(max-width: 1280px) 100vw, 40vw"
                                }
                            />
                            <figcaption className="absolute bottom-3 left-3 text-xs font-medium bg-black/55 backdrop-blur-sm text-white/90 py-1.5 px-3 rounded-full">
                                {photo.caption}
                            </figcaption>
                        </figure>
                    ))}
                </div>
                <p className="mt-6 text-xs text-white/45">
                    Trabalho real entregue pela THE CROSS em Marília/SP.
                </p>
            </ContainerGrid>
        </section>
    );
}
