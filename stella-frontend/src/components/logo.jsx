export default function Logo({ className = "", size = "md", variant = "light" }) {
    const sizes = {
        sm: {
            img: "w-10 h-10",
            title: "text-[22px] -ml-1.5",
            subtitle: "mt-0.5 text-[7px] tracking-[0.22em]",
        },
        md: {
            img: "w-11 h-11",
            title: "text-[22px] ml-1.5",
            subtitle: "mt-2 text-[8.5px] tracking-[0.24em]",
        },
        lg: {
            img: "w-14 h-14",
            title: "text-[38px]",
            subtitle: "mt-1.5 text-[10px] tracking-[0.28em]",
        },
    };

    const current = sizes[size] || sizes.md;
    const isDark = variant === "dark";

    return (
        <div className={`flex items-center select-none ${className}`}>
            <img
                src="/Logo.png"
                alt="Stella Logo"
                className={`${current.img} object-contain shrink-0 ${
                    isDark ? "mix-blend-screen brightness-110" : "mix-blend-multiply"
                }`}
            />
            <div className={`flex flex-col ${current.title}`}>
                <span
                    className={`font-semibold tracking-normal leading-[0.95] ${
                        isDark ? "text-white" : "text-[var(--color-primary)]"
                    }`}
                >
                    Stella
                </span>
                <span
                    className={`${current.subtitle} font-medium uppercase leading-none pl-[2px] ${
                        isDark ? "text-white/70" : "text-[var(--color-text-muted)]"
                    }`}
                >
                    FASHION STORE
                </span>
            </div>
        </div>
    );
}