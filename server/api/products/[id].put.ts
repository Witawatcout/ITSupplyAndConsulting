import { query } from "~~/server/utils/db";

export default defineEventHandler(async (event) => {
  const user = await requireAuth(event); // ✅ ตรวจสอบ token
  if (user.role !== "admin") {
    throw createError({
      statusCode: 403,
      statusMessage: "Forbidden: Admin only",
    });
  }
  const id = Number(event.context.params?.id);
  const body = await readBody<any>(event);

  // ✅ 1. ดึงรูปภาพเก่าทั้งหมดจาก DB ก่อน
  const oldImages: any = await query(
    `SELECT image_url FROM product_images WHERE product_id=?`,
    [id]
  );

  // ✅ 2. หารูปที่ถูกลบ (รูปเก่าที่ไม่อยู่ในรายการใหม่)
  const newImageUrls = (body.images || []).map((img: any) => img.image_url);
  const imagesToDelete = oldImages.filter(
    (old: any) => !newImageUrls.includes(old.image_url)
  );

  // ✅ 3. ลบไฟล์รูปภาพออกจาก server
  for (const img of imagesToDelete) {
    if (img.image_url) {
      try {
        await $fetch(`/api/upload`, {
          method: "DELETE",
          query: { url: img.image_url },
          headers: { Authorization: event.node.req.headers.authorization || "" },
        });
        console.log(`🗑️ Image deleted: ${img.image_url}`);
      } catch (err: any) {
        console.warn(`⚠️ Cannot delete image: ${img.image_url}`, err?.data || err);
      }
    }
  }

  // ✅ 4. ลบ image_url หลักถ้าไม่อยู่ในรายการใหม่
  const oldProduct: any = await query(
    `SELECT image_url FROM products WHERE id=?`,
    [id]
  );
  
  if (oldProduct[0]?.image_url && !newImageUrls.includes(oldProduct[0].image_url)) {
    try {
      await $fetch(`/api/upload`, {
        method: "DELETE",
        query: { url: oldProduct[0].image_url },
        headers: { Authorization: event.node.req.headers.authorization || "" },
      });
      console.log(`🗑️ Main image deleted: ${oldProduct[0].image_url}`);
    } catch (err: any) {
      console.warn(`⚠️ Cannot delete main image`, err?.data || err);
    }
  }

  // ✅ 5. อัปเดตข้อมูลสินค้า
  await query(
    `UPDATE products 
     SET brand_id=?, category_id=?, name=?, part_number=?, price=?, image_url=?, datasheet_url=?, description=?, status=?, best_selling=?, note=?, updated_at=NOW()
     WHERE id=?`,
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
      body.note ?? '',
      id,
    ]
  );

  // ✅ 6. ลบ attributes และ images เก่าออกจาก DB
  await query(`DELETE FROM product_attributes WHERE product_id=?`, [id]);
  await query(`DELETE FROM product_images WHERE product_id=?`, [id]);

  // ✅ 7. เพิ่ม attributes ใหม่
  if (body.attributes?.length) {
    for (const [i, a] of body.attributes.entries()) {
      await query(
        `INSERT INTO product_attributes (product_id, name, value, sort_order) VALUES (?, ?, ?, ?)`,
        [id, a.name, a.value, i + 1]
      );
    }
  }

  // ✅ 8. เพิ่ม images ใหม่
  if (body.images?.length) {
    for (const [i, img] of body.images.entries()) {
      await query(
        `INSERT INTO product_images (product_id, image_url, sort_order) VALUES (?, ?, ?)`,
        [id, img.image_url, i + 1]
      );
    }
  }

  return { success: true };
});