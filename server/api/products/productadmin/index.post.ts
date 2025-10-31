// server/api/products/[slug].get.ts
import { query } from "~~/server/utils/db";

export default defineEventHandler(async (event) => {
  const user = await requireAuth(event); // ✅ ตรวจสอบ token

  if (user.role !== "admin") {
    throw createError({
      statusCode: 403,
      statusMessage: "Forbidden: Admin only",
    });
  }

  const reqSlug = await readBody(event);
  const slug = reqSlug.slug;

  if (!slug) {
    throw createError({ statusCode: 400, message: "Invalid product slug" });
  }

  // ✅ ดึงข้อมูลสินค้าหลัก
  const [product] = await query<any>(
    `SELECT p.*, b.name AS brand_name, c.name AS category_name
     FROM products p
     JOIN brands b ON p.brand_id = b.id
     JOIN categories c ON p.category_id = c.id
     WHERE p.slug = ?
     LIMIT 1`,
    [slug]
  );

  const attributes = await query(
    `SELECT name, value
     FROM product_attributes
     WHERE product_id = ?
     ORDER BY sort_order ASC`,
    [product.id]
  );

  // ✅ ดึง images
  const images = await query(
    `SELECT image_url
     FROM product_images
     WHERE product_id = ?
     ORDER BY sort_order ASC`,
    [product.id]
  );

  return { product, attributes, images };
});
