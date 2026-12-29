export function TitleSection({ subtitle, title, dark = false, className = "" }) {
    return (
        <div className={`mb-10 @desktop:mb-16 space-y-3 max-w-3xl ${className}`}>
            {subtitle && (
                <span className="block text-sm @desktop:text-base font-semibold uppercase tracking-widest text-primary">
                    {subtitle}
                </span>
            )}
            <h2 className={`font-Poppins text-4xl @desktop:text-5xl font-bold leading-[1.1] ${
                dark ? "text-white" : "text-ink"
            }`}>
                {title}
            </h2>
        </div>
    );
}
