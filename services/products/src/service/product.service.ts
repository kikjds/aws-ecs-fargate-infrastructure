import { eq } from "drizzle-orm"
import db from "../db/db.js"
import { productTable } from "../db/schema.js"
import type { ProductInput } from "../validator/product.validator.js"

export function getProducts() {
    return db.select().from(productTable)
}

export async function getProductById(id: number) {
    const [product] = await db.select().from(productTable).where(eq(productTable.id, id))
    return product
}

export async function createProduct(product: ProductInput) {
    const [result] = await db.insert(productTable).values(product)
    return getProductById(result.insertId)
}

export async function updateProduct(id: number, product: ProductInput) {
    const [result] = await db.update(productTable).set(product).where(eq(productTable.id, id))
    return result.affectedRows > 0
}

export async function deleteProduct(id: number) {
    const [result] = await db.delete(productTable).where(eq(productTable.id, id))
    return result.affectedRows > 0
}
