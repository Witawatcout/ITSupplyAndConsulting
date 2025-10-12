import { query } from "~~/server/utils/db"

export default defineEventHandler(async (event) => {
  const q = getQuery(event)


  let sql = `SELECT id, name, slug FROM categories`
  const params: any[] = []


  sql += ` ORDER BY name ASC`

  const categories = await query(sql, params)
  return { categories }
})
