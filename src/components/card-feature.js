import { iconMap } from "./card-item";

export function CardFeature({ step, icon, title, description }) {
    const Icon = iconMap[icon];

    return (
        <div className="rounded-2xl border border-gray-border-card bg-gray-area-favorite p-6 h-full">
            <div className="flex items-center gap-4 mb-4">
                {step && (
                    <span className="w-10 h-10 shrink-0 rounded-full bg-primary text-white font-Poppins font-bold flex items-center justify-center">
                        {step}
                    </span>
                )}
                {Icon && (
                    <span className="w-10 h-10 shrink-0 rounded-xl bg-white bg-opacity-5 border border-white border-opacity-10 flex items-center justify-center">
                        <Icon size={22} className="text-primary" aria-hidden="true" />
                    </span>
                )}
            </div>
            <h3 className="text-lg font-semibold mb-2">{title}</h3>
            <p className="text-sm text-white text-opacity-70">{description}</p>
        </div>
    );
}
