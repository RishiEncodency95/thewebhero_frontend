export default function ContentSkeleton({ label, className = '' }: { label: string; className?: string }) {
    return (
        <section role="status" className={`border-t border-slate-100 bg-slate-50 px-4 py-8 sm:px-6 lg:px-20 ${className}`}>
            <span className="sr-only">{label}</span>
            <div aria-hidden="true" className="max-w-xl space-y-4 motion-safe:animate-pulse">
                <div className="h-5 w-32 rounded-full bg-violet-100" />
                <div className="h-10 w-4/5 rounded-lg bg-slate-200" />
                <div className="h-4 w-full rounded-full bg-slate-200/80" />
                <div className="h-4 w-2/3 rounded-full bg-slate-200/80" />
            </div>
        </section>
    );
}
