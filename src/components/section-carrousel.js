import { CarrouselCards } from "./carrousel-cards";
import { ContainerGrid } from "./container";
import { TitleSection } from "./title-section";

export function SectionCarrousel({ id, subtitle, title, data }) {
    return (
        <section id={id} className="py-10 @desktop:py-28" >
            <ContainerGrid className="px-0 @desktop-px-3">
                <TitleSection
                    subtitle={subtitle}
                    title={title}
                />
                <CarrouselCards data={data} />
            </ContainerGrid>
        </section>
    )
}