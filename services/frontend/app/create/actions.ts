"use server";

import { redirect } from "next/navigation";
import { parseProductForm } from "../lib/product";

export async function createProduct(
    _previousState: { error: string },
    formData: FormData,
): Promise<{ error: string }> {
    const product = parseProductForm(formData);
    if (!product.success) {
        return { error: "Check the product details and fill in all required fields." };
    }

    let response: Response;
    try {
        response = await fetch(`${process.env.PRODUCTS_API}/api/products`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product.data),
        });
    } catch (error) {
        console.error("Could not connect to the products service:", error);
        return { error: "Could not connect to the products service. Please try again." };
    }

    if (!response.ok) {
        console.error("Could not create product. API status:", response.status);
        return { error: "Could not create the product. Please try again." };
    }

    redirect("/");
}
