import { query } from "~~/server/utils/db";

export default defineEventHandler(async (event) => {
  const user = await requireAuth(event);
  if (user.role !== "admin") {
    throw createError({
      statusCode: 403,
      statusMessage: "Forbidden: Admin only",
    });
  }

  const id = Number(event.context.params?.id);
  const body = await readBody<{ name?: string; brand_id?: number;  slug?: string }>(event);
  if (!body.name) {
    throw createError({ statusCode: 400, statusMessage: "Name is required" });
  }

  const slug = body.name
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-_]/g, "");

  await query(
    `UPDATE categories SET name=?, slug=?,brand_id=?, updated_at=NOW() WHERE id=?`,
    [body.name, slug,body.brand_id, id]
  );

  return { success: true };
});
