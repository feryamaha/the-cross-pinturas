import Image from "next/image";
import { ContainerGrid } from "./container";

const photos = [
    {
        src: "/images/the-cross/portao-branco-vista-rua.jpg",
        alt: "Portão branco entregue pela THE CROSS, visto da rua",
        caption: "Vista da rua",
        main: true,
    },
    {
        src: "/images/the-cross/portao-branco-frente.jpg",
        alt: "Portão branco entregue pela THE CROSS, vista frontal",
        caption: "Vista frontal",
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
        <section id="trabalhos" className="bg-base">
            <ContainerGrid className="py-20 @desktop:py-28">
                <div className="grid gap-12 @desktop:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] @desktop:gap-20 mb-12 @desktop:mb-16">
                    <div>
                        <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink2 mb-5">
                            Trabalho real
                        </p>
                        <h2 className="font-Poppins font-semibold text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1.05] tracking-[-0.04em] text-ink max-w-[16ch]">
                            Um portão branco, entregue em Marília
                        </h2>
                    </div>
                    <p className="text-base @desktop:text-lg text-ink2 max-w-[52ch] leading-[1.6] self-end">
                        Preparo, proteção e acabamento fino: este portão foi
                        entregue pela THE CROSS. As fotos mostram o resultado
                        final do serviço.
                    </p>
                </div>

                <div className="grid grid-cols-1 @desktop:grid-cols-12 gap-4 @desktop:gap-5">
                    {photos.map((photo) => (
                        <figure
                            key={photo.src}
                            className={`relative rounded-card overflow-hidden border border-line ${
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
                            <figcaption className="absolute bottom-3 left-3 text-[11px] font-medium uppercase tracking-[0.1em] bg-paper/90 backdrop-blur-sm text-ink py-1.5 px-3 rounded-pill">
                                {photo.caption}
                            </figcaption>
                        </figure>
                    ))}
                </div>
                <p className="mt-6 text-xs text-ink2">
                    Trabalho real entregue pela THE CROSS em Marília/SP.
                </p>
            </ContainerGrid>
        </section>
    );
}
