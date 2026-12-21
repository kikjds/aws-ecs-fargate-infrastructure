"use client";

import Link from "next/link";
import { useState } from "react";

export type Product = {
    id: number;
    name: string;
    description: string;
    price: string;
    stock: number;
}

export default function ProductCard(product: Product) {
    const [quantity, setQuantity] = useState(1);
    const selectedQuantity = Math.min(quantity, product.stock);

    return (
        <article className="group w-full max-w-sm overflow-hidden rounded-3xl border border-black/8 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,23,42,0.14)] dark:border-white/10 dark:bg-zinc-900">
            <div className="relative h-56 overflow-hidden bg-gradient-to-br from-violet-100 via-fuchsia-50 to-amber-100 dark:from-violet-950 dark:via-fuchsia-950 dark:to-amber-950">
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/40 blur-2xl" />
                <div className="absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-violet-300/30 blur-2xl" />

                <div className="absolute inset-0 grid place-items-center">
                    <div className="grid h-32 w-32 place-items-center rounded-[2rem] border border-white/70 bg-white/70 shadow-[0_20px_40px_rgba(76,29,149,0.16)] backdrop-blur-sm transition duration-500 group-hover:-rotate-3 group-hover:scale-105 dark:border-white/10 dark:bg-white/10">
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            className="h-16 w-16 text-violet-600 dark:text-violet-300"
                        >
                            <path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z" />
                            <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
                        </svg>
                    </div>
                </div>
            </div>

            <div className="p-6">
                <div className="mb-3 flex items-start justify-between gap-4">
                    <h2 className="text-xl font-semibold leading-tight text-zinc-950 dark:text-white">
                        {product.name}
                    </h2>
                    <span className="shrink-0 rounded-full bg-violet-100 px-3 py-1 text-sm font-bold text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
                        {product.price}
                    </span>
                </div>

                <p className="min-h-12 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {product.description}
                </p>

                <div className="mt-5 flex items-center justify-between gap-4">
                    <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Quantity</span>
                    <div className="flex items-center rounded-xl border border-zinc-200 dark:border-zinc-700">
                        <button type="button" aria-label="Decrease quantity" disabled={selectedQuantity <= 1} onClick={() => setQuantity(selectedQuantity - 1)} className="px-4 py-2 text-zinc-700 disabled:opacity-40 dark:text-zinc-300">−</button>
                        <span aria-live="polite" className="min-w-6 text-center text-sm text-zinc-950 dark:text-white">{selectedQuantity}</span>
                        <button type="button" aria-label="Increase quantity" disabled={selectedQuantity >= product.stock} onClick={() => setQuantity(selectedQuantity + 1)} className="px-4 py-2 text-zinc-700 disabled:opacity-40 dark:text-zinc-300">+</button>
                    </div>
                </div>
                {product.stock === 0 && <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Out of stock</p>}
                <button type="button" disabled className="mt-5 w-full cursor-not-allowed rounded-xl bg-zinc-950 px-4 py-3 text-sm font-semibold text-white opacity-50 dark:bg-white dark:text-zinc-950">
                    Purchase (coming soon)
                </button>
                <Link href={`/update?id=${product.id}`} className="mt-4 block text-center text-sm font-medium text-violet-700 hover:underline dark:text-violet-300">
                    Edit product
                </Link>
            </div>
        </article>
    );
}