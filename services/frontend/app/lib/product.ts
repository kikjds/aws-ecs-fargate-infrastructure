import { z } from "zod";

export const productSchema = z.object({
    name: z.string().max(255).trim().min(1),
    description: z.string().max(255).nullish().transform((value) => value ?? null),
    price: z.string().regex(/^\d{1,8}(\.\d{1,2})?$/),
    stock: z.number().int().min(0).max(2147483647),
});

export function parseProductForm(formData: FormData) {
    const stock = formData.get("stock");

    return productSchema.safeParse({
        name: formData.get("name"),
        description: formData.get("description"),
        price: formData.get("price"),
        stock: typeof stock === "string" && /^\d+$/.test(stock) ? Number(stock) : NaN,
    });
}
