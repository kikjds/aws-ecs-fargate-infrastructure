import assert from "node:assert/strict";
import { test } from "node:test";
import { parseProductForm, productSchema } from "../app/lib/product.ts";

test("validates product values", () => {
    const valid = { name: " Product ", description: null, price: "12.34", stock: 0 };
    assert.deepEqual(productSchema.parse(valid), {
        name: "Product", description: null, price: "12.34", stock: 0,
    });
    const invalid = [
        { ...valid, name: " " },
        { ...valid, name: "x".repeat(256) },
        { ...valid, description: "x".repeat(256) },
        { ...valid, price: "-1" },
        { ...valid, price: "1.001" },
        { ...valid, price: "100000000" },
        { ...valid, stock: -1 },
        { ...valid, stock: 1.5 },
        { ...valid, stock: 2147483648 },
    ];

    for (const product of invalid) {
        assert.equal(productSchema.safeParse(product).success, false);
    }
});

test("form parsing rejects missing and invalid stock", () => {
    const form = new FormData();
    form.set("name", "Product");
    form.set("description", "");
    form.set("price", "1.00");
    assert.equal(parseProductForm(form).success, false);
    for (const stock of ["", "-1", "1.5", "2147483648"]) {
        form.set("stock", stock);
        assert.equal(parseProductForm(form).success, false);
    }
    form.set("stock", "0");
    assert.equal(parseProductForm(form).success, true);
});
