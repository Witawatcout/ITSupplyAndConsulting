import { query } from "~~/server/utils/db"

export default defineEventHandler(async (event) => {
  const user = await requireAuth(event)
  if (user.role !== "admin") {
    throw createError({ statusCode: 403, statusMessage: "Forbidden: Admin only" })
  }

  const id = Number(event.context.params?.id)
  const body = await readBody<{ name?: string; logo_url?: string }>(event)

  if (!body.name) {
    throw createError({ statusCode: 400, statusMessage: "Name is required" })
  }

  // 👇 แปลง name ให้เป็น slug โดยลบ space และตัวพิเศษออก
  const slug = body.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-_]/g, "")

  await query(
    `UPDATE brands SET name=?, slug=?, logo_url=?, updated_at=NOW() WHERE id=?`,
    [body.name, slug, body.logo_url, id]
  )

  return { success: true, name: body.name, slug }
})
