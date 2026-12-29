import Image from "next/image";
import {
    PaintRoller,
    Building2,
    Fence,
    Layers,
    KeyRound,
    Paintbrush,
    ClipboardCheck,
    ShieldCheck,
    Brush,
    Calculator,
    Clock,
    Images,
    Sparkles,
    BadgeCheck,
    Camera,
    MapPin,
} from "lucide-react";

export const iconMap = {
    PaintRoller,
    Building2,
    Fence,
    Layers,
    KeyRound,
    Paintbrush,
    ClipboardCheck,
    ShieldCheck,
    Brush,
    Calculator,
    Clock,
    Images,
    Sparkles,
    BadgeCheck,
    Camera,
    MapPin,
};

export function CardItem({ image, icon, title, description, badge }) {
    const Icon = iconMap[icon];

    return (
        <div className="w-full max-w-card-item overflow-hidden rounded-2xl border border-gray-border-card bg-gray-area-favorite h-full flex flex-col">
            <div className="relative w-full h-area-image-card overflow-hidden flex items-center justify-center bg-white bg-opacity-5">
                {image ? (
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 80vw, 25vw"
                    />
                ) : Icon ? (
                    <Icon
                        size={64}
                        strokeWidth={1.25}
                        className="text-primary"
                        aria-hidden="true"
                    />
                ) : null}
                {badge && (
                    <span className="absolute top-3 left-3 z-10 text-xs font-semibold uppercase tracking-wide bg-primary text-white py-1.5 px-4 rounded-full">
                        {badge}
                    </span>
                )}
            </div>
            <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-semibold mb-2">{title}</h3>
                {description && (
                    <p className="text-sm text-white text-opacity-70">{description}</p>
                )}
            </div>
        </div>
    );
}
