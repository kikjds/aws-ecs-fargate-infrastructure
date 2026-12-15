import assert from "node:assert/strict"
import { once } from "node:events"
import { test } from "node:test"
import { productIdSchema, productSchema } from "../src/validator/product.validator.js"

test("validates product values and ids", () => {
    assert.deepEqual(productSchema.parse({ name: " Product ", price: "0.00", stock: 0 }), {
        name: "Product", description: null, price: "0.00", stock: 0
    })
    assert.equal(productSchema.safeParse({ name: " ", price: "1.00", stock: 1 }).success, false)
    assert.equal(productSchema.safeParse({ name: "Product", description: "x".repeat(256), price: "1.00", stock: 1 }).success, false)
    for (const price of ["-1", "1.001", "100000000", 1]) {
        assert.equal(productSchema.safeParse({ name: "Product", price, stock: 1 }).success, false)
    }
    for (const stock of [-1, 1.5, 2147483648, "1"]) {
        assert.equal(productSchema.safeParse({ name: "Product", price: "1.00", stock }).success, false)
    }
    for (const id of ["0", "-1", "1.2", "1abc", "2147483648"]) {
        assert.equal(productIdSchema.safeParse(id).success, false)
    }
    assert.equal(productIdSchema.parse("1"), 1)
})

test("products CRUD API", { skip: !process.env.TEST_DATABASE_URL && "Set TEST_DATABASE_URL to a migrated test database" }, async () => {
    process.env.DATABASE_URL = process.env.TEST_DATABASE_URL
    const { default: app } = await import("../src/server.js")
    const { default: db } = await import("../src/db/db.js")
    const server = app.listen(0, "127.0.0.1")
    await once(server, "listening")
    const address = server.address()
    assert.ok(address && typeof address !== "string")
    const base = `http://127.0.0.1:${address.port}/api/products`
    let id: number | undefined

    try {
        const request = (path: string, method: string, body?: unknown) => fetch(`${base}${path}`, {
            method,
            headers: { "content-type": "application/json" },
            ...(body === undefined ? {} : { body: JSON.stringify(body) })
        })
        const product = { name: "Test product", description: "Test", price: "12.34", stock: 3 }

        assert.equal((await request("/bad", "GET")).status, 400)
        assert.equal((await request("", "POST", { ...product, stock: -1 })).status, 400)
        const malformed = await fetch(base, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: "{"
        })
        assert.equal(malformed.status, 400)
        const created = await request("", "POST", product)
        assert.equal(created.status, 201)
        const createdBody = await created.json() as typeof product & { id: number }
        id = createdBody.id
        assert.deepEqual(createdBody, { id, ...product })

        const list = await request("", "GET")
        assert.equal(list.status, 200)
        const products = await list.json() as Array<{ id: number }>
        assert.ok(products.some(item => item.id === id))

        const updated = { ...product, price: "0.00", stock: 0 }
        assert.equal((await request(`/${id}`, "PUT", updated)).status, 204)
        assert.equal((await request(`/${id}`, "PUT", updated)).status, 204)
        const fetched = await request(`/${id}`, "GET")
        assert.equal(fetched.status, 200)
        assert.deepEqual(await fetched.json(), { id, ...updated })

        assert.equal((await request(`/${id}`, "DELETE")).status, 204)
        assert.equal((await request(`/${id}`, "GET")).status, 404)
        assert.equal((await request(`/${id}`, "PUT", updated)).status, 404)
        assert.equal((await request(`/${id}`, "DELETE")).status, 404)
        id = undefined
    } finally {
        if (id !== undefined) await fetch(`${base}/${id}`, { method: "DELETE" })
        await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve()))
        await db.$client.end()
    }
})
