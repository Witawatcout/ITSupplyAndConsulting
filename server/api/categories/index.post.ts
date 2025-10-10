import { query } from "~~/server/utils/db"

export default defineEventHandler(async (event) => {
  const user = await requireAuth(event)
  if (user.role !== "admin") {
    throw createError({ statusCode: 403, statusMessage: "Forbidden: Admin only" })
  }

  const body = await readBody<{ brand_id: number; name: string; slug?: string }>(event)

  const slug = body.slug || body.name.toLowerCase().replace(/\s+/g, "-")

  const result = await query(
    `INSERT INTO categories (brand_id, name, slug) VALUES (?, ?, ?)`,
    [body.brand_id, body.name, slug]
  )

  return { success: true, id: (result as any).insertId }
})
