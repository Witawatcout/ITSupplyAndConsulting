import { query } from "~~/server/utils/db";

export default defineEventHandler(async (event) => {
  const user = await requireAuth(event);
  if (user.role !== "admin") {
    throw createError({ statusCode: 403, statusMessage: "Forbidden: Admin only" });
  }

  const id = Number(event.context.params?.id);
  const body = await readBody<{ status?: string }>(event);

  await query(
    `UPDATE products SET status = ?, updated_at = NOW() WHERE id = ?;`,
    [body.status, id]
  );

  return { success: true };
});
