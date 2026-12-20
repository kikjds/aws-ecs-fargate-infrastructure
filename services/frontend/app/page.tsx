import Link from "next/link";
import ProductCard from "./components/productCard";

type ApiProduct = {
    id: number;
    name: string;
    description: string | null;
    price: string;
    stock: number;
};

export default async function Home() {
    let products: ApiProduct[] = [];

    try {
        const response = await fetch(`${process.env.PRODUCTS_API}/api/products`, {
            cache: "no-store",
        });
          console.log(response)
        if (response.ok) {
            products = await response.json();
        }
    } catch (error) {
        console.error("Could not load products:", error);
        products = [];
    }

    return (
        <main className="min-h-screen bg-zinc-50 px-6 py-12 dark:bg-zinc-950">
            <div className="mx-auto max-w-6xl">
                <header className="mb-8">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
                        Our products
                    </p>
                    <h1 className="text-3xl font-bold text-zinc-950 dark:text-white">
                        Catalog
                    </h1>
                    <Link href="/create" className="mt-4 inline-block rounded-xl bg-zinc-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 dark:bg-white dark:text-zinc-950 dark:hover:bg-violet-300">
                        Add product
                    </Link>
                </header>

                {products.length > 0 ? (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                id={product.id}
                                name={product.name}
                                description={product.description ?? "No product description."}
                                price={`${product.price} PLN`}
                                stock={product.stock}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-zinc-300 p-10 text-center text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
                        No products available, or products could not be loaded.
                    </div>
                )}
            </div>
        </main>
    );
}
