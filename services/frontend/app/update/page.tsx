import { redirect } from "next/navigation";
import { parseProductForm } from "../lib/product";

type ApiProduct = {
    id: number;
    name: string;
    description: string | null;
    price: string;
    stock: number;
};

export default async function UpdateProduct({
    searchParams,
}: {
    searchParams: Promise<{ id?: string }>;
}) {
    const { id } = await searchParams;
    const productId = Number(id);
    let product: ApiProduct | null = null;
    let errorMessage = "";

    if (!id || !Number.isInteger(productId) || productId < 1) {
        errorMessage = "Invalid product ID.";
    } else {
        try {
            const response = await fetch(
                `${process.env.PRODUCTS_API}/api/products/${productId}`,
                { cache: "no-store" },
            );

            if (response.ok) {
                product = await response.json();
            } else if (response.status === 404) {
                errorMessage = "Product not found.";
            } else {
                errorMessage = "Could not load the product.";
            }
        } catch {
            errorMessage = "Could not connect to the products service.";
        }
    }

    async function saveProduct(formData: FormData) {
        "use server";

        const result = parseProductForm(formData);
        if (!result.success) {
            throw new Error("Check the product details and fill in all required fields.");
        }

        const response = await fetch(
            `${process.env.PRODUCTS_API}/api/products/${productId}`,
            {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(result.data),
            },
        );

        if (!response.ok) {
            throw new Error(`Could not update the product. API status: ${response.status}`);
        }

        redirect("/");
    }

    return (
        <main className="grid min-h-screen place-items-center bg-zinc-50 px-6 py-12 dark:bg-zinc-950">
            <section className="w-full max-w-xl rounded-3xl border border-black/8 bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,0.08)] sm:p-8 dark:border-white/10 dark:bg-zinc-900">
                <div className="mb-8">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
                        Edit
                    </p>
                    <h1 className="text-3xl font-bold text-zinc-950 dark:text-white">
                        Update product
                    </h1>
                </div>

                {errorMessage ? (
                    <div
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
                    >
                        {errorMessage}
                    </div>
                ) : (
                    product && (
                        <form action={saveProduct} className="space-y-5">
                            <label className="block">
                                <span className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                                    Name
                                </span>
                                <input
                                    name="name"
                                    defaultValue={product.name}
                                    required
                                    maxLength={255}
                                    className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-950 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                                />
                            </label>

                            <label className="block">
                                <span className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                                    Description
                                </span>
                                <textarea
                                    name="description"
                                    defaultValue={product.description ?? ""}
                                    maxLength={255}
                                    rows={4}
                                    className="w-full resize-y rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-950 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                                />
                            </label>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <label className="block">
                                    <span className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                                        Price
                                    </span>
                                    <input
                                        name="price"
                                        type="text"
                                        inputMode="decimal"
                                        pattern="[0-9]{1,8}(\.[0-9]{1,2})?"
                                        defaultValue={product.price}
                                        required
                                        className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-950 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                                    />
                                </label>

                                <label className="block">
                                    <span className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                                        Stock
                                    </span>
                                    <input
                                        name="stock"
                                        type="number"
                                        min="0"
                                        max="2147483647"
                                        defaultValue={product.stock}
                                        required
                                        className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-950 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                                    />
                                </label>
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-xl bg-zinc-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 active:scale-[0.98] dark:bg-white dark:text-zinc-950 dark:hover:bg-violet-300"
                            >
                                Save changes
                            </button>
                        </form>
                    )
                )}
            </section>
        </main>
    );
}