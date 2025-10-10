import { query } from "~~/server/utils/db"

export default defineEventHandler(async (event) => {
  const q = getQuery(event)
  const brand = q.brand as string | undefined
  const category = q.category as string | undefined

  let sql = `
    SELECT p.*, b.name AS brand_name, c.name AS category_name
    FROM products p
    JOIN brands b ON p.brand_id = b.id
    JOIN categories c ON p.category_id = c.id
    WHERE 1=1
  `
  const params: any[] = []

  if (brand) {
    sql += " AND b.slug = ?"
    params.push(brand)
  }

  if (category) {
    sql += " AND c.slug = ?"
    params.push(category)
  }

  sql += " ORDER BY p.created_at DESC"

  const products = await query(sql, params)
  return { products }
})
