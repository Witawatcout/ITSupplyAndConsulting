import { query } from "~~/server/utils/db";
import { requireAuth } from "~~/server/utils/auth";

export default defineEventHandler(async (event) => {
  const user = await requireAuth(event);
  if (user.role !== "admin") {
    throw createError({
      statusCode: 403,
      statusMessage: "Forbidden: Admin only",
    });
  }

  const body = await readBody<any>(event);

  if (!Array.isArray(body) || body.length === 0) {
    throw createError({
      statusCode: 400,
      statusMessage: "Missing products array",
    });
  }

  const config = useRuntimeConfig();

  const deletedResults: any[] = [];

  for (const item of body) {
    const product = item.original || item;
    const id = product.id;
    const imageUrl = product.image_url;

    if (!id) continue;

    try {
      // 🧩 1. ดึงรูปทั้งหมดของสินค้านี้จากฐานข้อมูล
      const images: any[] = await query(
        `SELECT image_url FROM product_images WHERE product_id = ?`,
        [id]
      );

      // 🔹 ลบภาพหลัก (image_url) ถ้ามี
      const allImages = [
        ...(imageUrl ? [imageUrl] : []),
        ...images.map((img) => img.image_url),
      ];

      for (const url of allImages) {
        if (!url) continue;
        try {
          await $fetch(`/api/upload`, {
            method: "DELETE",
            query: { url },
            headers: {
              Authorization: event.node.req.headers.authorization || "",
            },
          });
          console.log(`🧩 Image deleted: ${url}`);
        } catch (err: any) {
          console.warn(
            `⚠️ Cannot delete image ${url} for product #${id}:`,
            err?.data || err
          );
        }
      }

      // 🔹 2. ลบสินค้าในฐานข้อมูล
      await query(`DELETE FROM products WHERE id = ?`, [id]);
      await query(`DELETE FROM product_images WHERE product_id = ?`, [id]);
      await query(`DELETE FROM product_attributes WHERE product_id = ?`, [id]);

      deletedResults.push({ id, success: true });
    } catch (err: any) {
      console.error(`❌ Error deleting product #${id}:`, err);
      deletedResults.push({ id, success: false, error: err?.message });
    }
  }

  return {
    success: true,
    message: `Deleted ${deletedResults.length} product(s)`,
    results: deletedResults,
  };
});
