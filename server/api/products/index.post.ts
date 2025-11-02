import { query } from "~~/server/utils/db";
import { requireAuth } from "~~/server/utils/auth";

interface ProductBody {
  brand_id: number;
  category_id: number;
  name: string;
  part_number?: string;
  price?: number;
  image_url?: string;
  datasheet_url?: string;
  description?: string;
  attributes?: { name: string; value: string }[];
  images?: { image_url: string }[];
  status: string;
  best_selling?: number;
  note?: string;
}

export default defineEventHandler(async (event) => {
  const user = await requireAuth(event); // ✅ ตรวจสอบ token

  if (user.role !== "admin") {
    throw createError({
      statusCode: 403,
      statusMessage: "Forbidden: Admin only",
    });
  }
  const body = await readBody<ProductBody>(event);

  let slug = body.name
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");

  // 🔍 ตรวจว่ามี slug นี้อยู่แล้วหรือยัง
  const exists = await query(`SELECT id FROM products WHERE slug = ?`, [slug]);

  if (exists.length > 0) {
    // ถ้ามีอยู่แล้ว ให้เพิ่ม suffix ให้ไม่ซ้ำ
    slug = `${slug}-${Date.now()}`; // เช่น dell-poweredge-r260-1728793200000
  }

  const insertProduct = await query(
    `INSERT INTO products 
   (brand_id, category_id, name, part_number, price, image_url, datasheet_url, description, status, best_selling, slug, note)
   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      body.brand_id,
      body.category_id,
      body.name,
      body.part_number ?? null,
      body.price ?? 0,
      body.image_url ?? null,
      body.datasheet_url ?? null,
      body.description ?? null,
      body.status,
      body.best_selling,
      slug,
      body.note ?? "", // ✅ ค่า default ค่าว่าง
    ]
  );

  const insertId = (insertProduct as any).insertId;

  // insert attributes
  if (body.attributes?.length) {
    for (const [i, a] of body.attributes.entries()) {
      await query(
        `INSERT INTO product_attributes (product_id, name, value, sort_order) VALUES (?, ?, ?, ?)`,
        [insertId, a.name, a.value, i + 1]
      );
    }
  }

  // insert images
  if (body.images?.length) {
    for (const [i, img] of body.images.entries()) {
      await query(
        `INSERT INTO product_images (product_id, image_url, sort_order) VALUES (?, ?, ?)`,
        [insertId, img.image_url, i + 1]
      );
    }
  }

  return { success: true, id: insertId };
});
