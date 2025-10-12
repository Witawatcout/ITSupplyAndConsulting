// server/api/products/[slug].get.ts
import { query } from "~~/server/utils/db";

export default defineEventHandler(async (event) => {
  const slug = event.context.params?.id;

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

  if (!product || product.status === "inactive") {
    throw createError({ statusCode: 404, message: "Product not found" });
  }

  // ✅ ดึง attributes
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

  // ✅ ดึง "สินค้าในหมวดเดียวกัน" (ยกเว้นตัวเอง)
  const related = await query(
    `SELECT p.id, p.name, p.slug, p.image_url, p.price, p.best_selling,
            b.name AS brand_name, c.name AS category_name
     FROM products p
     JOIN brands b ON p.brand_id = b.id
     JOIN categories c ON p.category_id = c.id
     WHERE p.category_id = ?
       AND p.id != ?
       AND p.status = 'active'
     ORDER BY p.best_selling DESC, p.created_at DESC
     LIMIT 8`,
    [product.category_id, product.id]
  );

  // ✅ ดึงสินค้า "แนะนำ" จากหมวดอื่น (best selling)
  let recommended: any[] = [];
  const more = await query(
    `SELECT p.id, p.name, p.slug, p.image_url, p.price, p.best_selling,
            b.name AS brand_name, c.name AS category_name
     FROM products p
     JOIN brands b ON p.brand_id = b.id
     JOIN categories c ON p.category_id = c.id
     WHERE p.status = 'active' AND p.best_selling = 1 AND p.id != ?
     ORDER BY RAND()
     LIMIT 8`,
    [product.id]
  );

  // ✅ รวมทั้งหมดแล้วกรองซ้ำ (กันสินค้าซ้ำกับ related)
  const merged = [...related, ...more];
  recommended = Array.from(new Map(merged.map((p) => [p.id, p])).values())
    .filter((p) => !related.some((r) => r.id === p.id)) // เอาออกถ้าซ้ำกับ related
    .map((p) => ({ ...p, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ sort, ...rest }) => rest);

  // ✅ ส่งกลับทั้งหมด
  return { product, attributes, images, related, recommended };
});
