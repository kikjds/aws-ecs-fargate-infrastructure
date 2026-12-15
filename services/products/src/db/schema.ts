import { int, mysqlTable, varchar } from "drizzle-orm/mysql-core"

export const productTable = mysqlTable("products",{
    id: int().primaryKey().autoincrement(),
    name: varchar({ length: 255 }).notNull(),
    description: varchar({ length: 255 })
})