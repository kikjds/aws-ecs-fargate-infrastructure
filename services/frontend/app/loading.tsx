export default function Loading() {
    return (
        <main
            role="status"
            className="min-h-screen bg-zinc-50 px-6 py-12 dark:bg-zinc-950"
        >
            <span className="sr-only">Loading content...</span>
            <div aria-hidden="true" className="mx-auto max-w-6xl animate-pulse motion-reduce:animate-none">
                <div className="mb-8 space-y-3">
                    <div className="h-4 w-32 rounded-full bg-violet-200 dark:bg-violet-900" />
                    <div className="h-9 w-48 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
                    <div className="h-11 w-36 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {[1, 2, 3].map((card) => (
                        <div key={card} className="w-full max-w-sm overflow-hidden rounded-3xl border border-black/8 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-zinc-900">
                            <div className="grid h-56 place-items-center bg-gradient-to-br from-violet-100 via-fuchsia-50 to-amber-100 dark:from-violet-950 dark:via-fuchsia-950 dark:to-amber-950">
                                <div className="h-32 w-32 rounded-[2rem] bg-white/70 dark:bg-white/10" />
                            </div>
                            <div className="space-y-4 p-6">
                                <div className="flex items-center justify-between gap-4">
                                    <div className="h-6 w-36 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
                                    <div className="h-7 w-16 rounded-full bg-violet-100 dark:bg-violet-950" />
                                </div>
                                <div className="space-y-2">
                                    <div className="h-4 w-full rounded-full bg-zinc-100 dark:bg-zinc-800" />
                                    <div className="h-4 w-3/4 rounded-full bg-zinc-100 dark:bg-zinc-800" />
                                </div>
                                <div className="h-11 w-full rounded-xl bg-zinc-200 dark:bg-zinc-800" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
