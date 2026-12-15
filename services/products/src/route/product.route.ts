import { Router } from "express"
import { createProduct, deleteProduct, getProducts, getSpecificProduct, updateProduct } from "../controller/product.controller.js"

const router = Router()

router.get("/products", getProducts)
router.get("/products/:id", getSpecificProduct)
router.post("/products", createProduct)
router.put("/products/:id", updateProduct)
router.delete("/products/:id", deleteProduct)

export default router
