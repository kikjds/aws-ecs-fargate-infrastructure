import type { Request, Response } from "express"
import * as productService from "../service/product.service.js"
import { productIdSchema, productSchema } from "../validator/product.validator.js"

export async function getProducts(_req: Request, res: Response) {
    const products = await productService.getProducts()
    return res.status(200).json(products)
}

export async function getSpecificProduct(req: Request, res: Response) {
    const id = productIdSchema.safeParse(req.params.id)
    if (!id.success) return res.status(400).json({ message: "Invalid product id" })

    const product = await productService.getProductById(id.data)
    if (!product) return res.status(404).json({ message: "Product not found" })

    return res.status(200).json(product)
}

export async function createProduct(req: Request, res: Response) {
    const product = productSchema.safeParse(req.body)
    if (!product.success) return res.status(400).json({ message: "Invalid product data" })

    const createdProduct = await productService.createProduct(product.data)
    if (!createdProduct) throw new Error("Created product could not be found")

    return res.status(201).json(createdProduct)
}

export async function updateProduct(req: Request, res: Response) {
    const id = productIdSchema.safeParse(req.params.id)
    if (!id.success) return res.status(400).json({ message: "Invalid product id" })

    const product = productSchema.safeParse(req.body)
    if (!product.success) return res.status(400).json({ message: "Invalid product data" })

    const updated = await productService.updateProduct(id.data, product.data)
    if (!updated) return res.status(404).json({ message: "Product not found" })

    return res.sendStatus(204)
}

export async function deleteProduct(req: Request, res: Response) {
    const id = productIdSchema.safeParse(req.params.id)
    if (!id.success) return res.status(400).json({ message: "Invalid product id" })

    const deleted = await productService.deleteProduct(id.data)
    if (!deleted) return res.status(404).json({ message: "Product not found" })

    return res.sendStatus(204)
}
