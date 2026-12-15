import { decimal, int, mysqlTable, varchar } from "drizzle-orm/mysql-core"

export const productTable = mysqlTable("products",{
    id: int().primaryKey().autoincrement(),
    name: varchar({ length: 255 }).notNull(),
    description: varchar({ length: 255 }),
    price: decimal({ precision: 10, scale: 2 }).notNull(),
    stock: int().notNull()
})