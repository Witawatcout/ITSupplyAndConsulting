import { query } from "~~/server/utils/db"

export default defineEventHandler(async (event) => {
  const user = await requireAuth(event)
  if (user.role !== "admin") {
    throw createError({ statusCode: 403, statusMessage: "Forbidden: Admin only" })
  }

  const id = Number(event.context.params?.id)
  await query(`DELETE FROM categories WHERE id=?`, [id])
  return { success: true }
})
