import Express, { type ErrorRequestHandler, type Request, type Response } from "express"
import productRoutes from "./route/product.route.js"

const app = Express()

app.use(Express.json())
app.use("/api", productRoutes)

app.get("/", (req: Request, res: Response) => {
    res.status(200).json({
        message: "hello world"
    })
})

const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
    if (error instanceof SyntaxError && "status" in error && error.status === 400) {
        return res.status(400).json({ message: "Invalid JSON" })
    }

    console.error(error)
    return res.status(500).json({ message: "Internal server error" })
}

app.use(errorHandler)

export default app