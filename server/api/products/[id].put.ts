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

  await query(
    `UPDATE products SET brand_id=?, category_id=?, name=?, part_number=?, price=?, image_url=?, datasheet_url=?, description=?,status=?,best_selling=?, updated_at=NOW()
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
      id,
    ]
  );

  // clear old attributes & images
  await query(`DELETE FROM product_attributes WHERE product_id=?`, [id]);
  await query(`DELETE FROM product_images WHERE product_id=?`, [id]);

  // reinsert
  if (body.attributes?.length) {
    for (const [i, a] of body.attributes.entries()) {
      await query(
        `INSERT INTO product_attributes (product_id, name, value, sort_order) VALUES (?, ?, ?, ?)`,
        [id, a.name, a.value, i + 1]
      );
    }
  }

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
