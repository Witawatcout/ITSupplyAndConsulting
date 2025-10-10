import { query } from "~~/server/utils/db"

export default defineEventHandler(async (event) => {
  const q = getQuery(event)
  const search = q.search ? `%${q.search}%` : "%"
  const brands = await query(
    `SELECT id, name, slug, logo_url FROM brands WHERE name LIKE ? ORDER BY name ASC`,
    [search]
  )
  return { brands }
})
