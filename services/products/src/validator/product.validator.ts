import { z } from "zod"

export const productSchema = z.object({
    name: z.string().max(255).trim().min(1),
    description: z.string().max(255).nullish().transform(value => value ?? null),
    price: z.string().regex(/^\d{1,8}(\.\d{1,2})?$/),
    stock: z.number().int().min(0).max(2147483647)
})

export const productIdSchema = z.string()
    .regex(/^[1-9]\d*$/)
    .transform(Number)
    .pipe(z.number().int().max(2147483647))

export type ProductInput = z.infer<typeof productSchema>
