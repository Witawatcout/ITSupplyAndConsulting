import { query } from "~~/server/utils/db";

export default defineEventHandler(async (event) => {
  const user = await requireAuth(event);
  if (user.role !== "admin") {
    throw createError({ statusCode: 403, statusMessage: "Forbidden: Admin only" });
  }

  // ✅ ไม่ต้องรับ brand_id แล้ว
  const body = await readBody<{ name: string; slug?: string }>(event);

  // ✅ generate slug อัตโนมัติ
  const slug = body.slug || body.name.toLowerCase().replace(/\s+/g, "-");

  // ✅ insert เฉพาะ name, slug
  const result = await query(
    `INSERT INTO categories (name, slug) VALUES (?, ?)`,
    [body.name, slug]
  );

  return { success: true, id: (result as any).insertId };
});
