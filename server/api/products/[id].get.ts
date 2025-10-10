import { query } from "~~/server/utils/db";

export default defineEventHandler(async (event) => {
  const id = Number(event.context.params?.id);
  if (!id)
    throw createError({ statusCode: 400, message: "Invalid product id" });

  const [product] = await query<any>(
    `SELECT p.*, b.name AS brand_name, c.name AS category_name
     FROM products p
     JOIN brands b ON p.brand_id = b.id
     JOIN categories c ON p.category_id = c.id
     WHERE p.id = ?`,
    [id]
  );

  if (!product || product.status =='inactive')
    throw createError({ statusCode: 404, message: "Product not found" });


  const attributes = await query(
    `SELECT name, value FROM product_attributes WHERE product_id = ? ORDER BY sort_order ASC`,
    [id]
  );
  const images = await query(
    `SELECT image_url FROM product_images WHERE product_id = ? ORDER BY sort_order ASC`,
    [id]
  );

  return { product, attributes, images };
});
