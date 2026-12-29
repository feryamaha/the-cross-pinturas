import { SectionHero } from "@/components/section-hero";
import { SectionServices } from "@/components/section-services";
import { SectionProcess } from "@/components/section-process";
import { SectionProof } from "@/components/section-proof";
import { SectionQuestions } from "@/components/section-questions";
import { SectionBanner } from "@/components/section-banner";
import { SectionOrcamento } from "@/components/section-orcamento";

export default function Home() {
    return (
        <>
            <SectionHero />
            <SectionServices />
            <SectionProcess />
            <SectionProof />
            <SectionQuestions />
            <SectionBanner />
            <SectionOrcamento />
        </>
    );
}
