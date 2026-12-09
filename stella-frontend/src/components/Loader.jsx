export default function Loader() {
    return (
        <div className="w-full h-full min-h-[400px] flex flex-col justify-center items-center gap-3 p-6 font-sans text-[var(--color-text)]">
            <div className="relative w-12 h-12 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full border-[4px] border-[var(--color-primary)]/20 border-t-[var(--color-primary)] animate-spin" />
            </div>
            <span className="text-[13px] font-[var(--weight-medium)] text-[var(--color-text-muted)] tracking-wide">
                Loading...
            </span>
        </div>
    );
}