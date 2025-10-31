import { query } from "~~/server/utils/db"
import { requireAuth } from "~~/server/utils/auth"

export default defineEventHandler(async (event) => {
  const user = await requireAuth(event)
  if (user.role !== "admin") {
    throw createError({ statusCode: 403, statusMessage: "Forbidden: Admin only" })
  }

  const body = await readBody<any>(event)

  if (!Array.isArray(body) || body.length === 0) {
    throw createError({ statusCode: 400, statusMessage: "Missing products array" })
  }

  const config = useRuntimeConfig()

  const deletedResults: any[] = []

  for (const item of body) {
    const product = item.original || item
    const id = product.id
    const imageUrl = product.image_url

    if (!id) continue

    try {
      // 🔹 1. ลบภาพใน /api/upload (ถ้ามี)
      if (imageUrl) {
        try {
          await $fetch(`/api/upload`, {
            method: "DELETE",
            query: { url: imageUrl },
            headers: { Authorization: event.node.req.headers.authorization || "" },
          })
          console.log(`🧩 Image deleted for product #${id}`)
        } catch (err: any) {
          console.warn(`⚠️ Cannot delete image for product #${id}:`, err?.data || err)
        }
      }

      // 🔹 2. ลบสินค้าในฐานข้อมูล
      await query(`DELETE FROM products WHERE id = ?`, [id])
      await query(`DELETE FROM product_images WHERE product_id = ?`, [id])
      await query(`DELETE FROM product_attributes WHERE product_id = ?`, [id])

      deletedResults.push({ id, success: true })
    } catch (err: any) {
      console.error(`❌ Error deleting product #${id}:`, err)
      deletedResults.push({ id, success: false, error: err?.message })
    }
  }

  return {
    success: true,
    message: `Deleted ${deletedResults.length} product(s)`,
    results: deletedResults,
  }
})
