import { query } from "~~/server/utils/db"

export default defineEventHandler(async (event) => {
  const q = getQuery(event)
  const brandId = q.brand_id ? Number(q.brand_id) : null

  let sql = `SELECT id, brand_id, name, slug FROM categories`
  const params: any[] = []

  if (brandId) {
    sql += ` WHERE brand_id=?`
    params.push(brandId)
  }

  sql += ` ORDER BY name ASC`

  const categories = await query(sql, params)
  return { categories }
})
