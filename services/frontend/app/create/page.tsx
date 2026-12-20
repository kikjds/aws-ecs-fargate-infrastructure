"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { createProduct } from "./actions";

const inputClass = "w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-950 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white";
const labelClass = "mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300";

export default function CreateProduct() {
    const [state, formAction, pending] = useActionState(createProduct, { error: "" });
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");

    return (
        <main className="grid min-h-screen place-items-center bg-zinc-50 px-6 py-12 dark:bg-zinc-950">
            <section className="w-full max-w-xl rounded-3xl border border-black/8 bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,0.08)] sm:p-8 dark:border-white/10 dark:bg-zinc-900">
                <div className="mb-8">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
                        New product
                    </p>
                    <h1 className="text-3xl font-bold text-zinc-950 dark:text-white">
                        Add product
                    </h1>
                </div>

                <form action={formAction} className="space-y-5">
                    {state.error && (
                        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
                            {state.error}
                        </p>
                    )}
                    <label className="block">
                        <span className={labelClass}>Name</span>
                        <input
                            className={inputClass}
                            name="name"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            required
                            maxLength={255}
                        />
                    </label>
                    <label className="block">
                        <span className={labelClass}>Description</span>
                        <textarea
                            className={`${inputClass} resize-y`}
                            name="description"
                            value={description}
                            onChange={(event) => setDescription(event.target.value)}
                            maxLength={255}
                            rows={4}
                        />
                    </label>
                    <div className="grid gap-5 sm:grid-cols-2">
                        <label className="block">
                            <span className={labelClass}>Price</span>
                            <input
                                className={inputClass}
                                name="price"
                                type="text"
                                inputMode="decimal"
                                pattern="[0-9]{1,8}(\.[0-9]{1,2})?"
                                placeholder="e.g. 29.99"
                                value={price}
                                onChange={(event) => setPrice(event.target.value)}
                                required
                            />
                        </label>
                        <label className="block">
                            <span className={labelClass}>Stock</span>
                            <input
                                className={inputClass}
                                name="stock"
                                type="number"
                                min="0"
                                max="2147483647"
                                step="1"
                                value={stock}
                                onChange={(event) => setStock(event.target.value)}
                                required
                            />
                        </label>
                    </div>
                    <button
                        type="submit"
                        disabled={pending}
                        className="w-full rounded-xl bg-zinc-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-zinc-950 dark:hover:bg-violet-300"
                    >
                        {pending ? "Saving..." : "Add product"}
                    </button>
                    <Link href="/" className="block text-center text-sm font-medium text-violet-700 hover:underline dark:text-violet-300">
                        Back to catalog
                    </Link>
                </form>
            </section>
        </main>
    );
}