import { query } from "~~/server/utils/db"

export default defineEventHandler(async (event) => {
  const user = await requireAuth(event); // ✅ ตรวจสอบ token
  if (user.role !== "admin") {
    throw createError({
      statusCode: 403,
      statusMessage: "Forbidden: Admin only",
    });
  }
  const id = Number(event.context.params?.id)
  if (!id) throw createError({ statusCode: 400, message: "Invalid id" })

  await query(`DELETE FROM products WHERE id=?`, [id])
  return { success: true }
})
