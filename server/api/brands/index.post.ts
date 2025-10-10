import { query } from "~~/server/utils/db"

export default defineEventHandler(async (event) => {
  const user = await requireAuth(event)
  if (user.role !== "admin") {
    throw createError({ statusCode: 403, statusMessage: "Forbidden: Admin only" })
  }

  const body = await readBody<{ name: string; slug?: string; logo_url?: string }>(event)

  const slug = body.slug || body.name.toLowerCase().replace(/\s+/g, "-")

  const result = await query(
    `INSERT INTO brands (name, slug, logo_url) VALUES (?, ?, ?)`,
    [body.name, slug, body.logo_url ?? null]
  )

  return { success: true, id: (result as any).insertId }
})
