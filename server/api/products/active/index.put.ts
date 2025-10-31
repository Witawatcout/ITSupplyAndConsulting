import { query } from "~~/server/utils/db";

export default defineEventHandler(async (event) => {
  const user = await requireAuth(event);
  if (user.role !== "admin") {
    throw createError({
      statusCode: 403,
      statusMessage: "Forbidden: Admin only",
    });
  }

  // อ่านข้อมูลจาก body
  const body = await readBody<{ id?: number; ids?: number[]; status?: string }>(event);

  const ids = body.ids || (body.id ? [body.id] : []);

  if (!ids.length) {
    throw createError({ statusCode: 400, statusMessage: "Missing id(s)" });
  }

  // ✅ อัปเดตหลาย id ได้ในคำสั่งเดียว
  const placeholders = ids.map(() => "?").join(",");
  const params = [body.status ?? "inactive", ...ids];

  await query(
    `UPDATE products 
     SET status = ?, updated_at = NOW() 
     WHERE id IN (${placeholders});`,
    params
  );

  return { success: true, updated: ids.length };
});
