import { promises as fs } from "fs";
import path from "path";
import { requireAuth } from "~~/server/utils/auth";
import { query } from "~~/server/utils/db";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();

  const user = await requireAuth(event);
  if (user.role !== "admin")
    throw createError({ statusCode: 403, statusMessage: "Forbidden" });

  // ✅ เปลี่ยนจาก readBody → getQuery
  const queryParam = getQuery(event);
  const url = queryParam.url as string;

  if (!url)
    throw createError({ statusCode: 400, statusMessage: "Missing url" });

  const uploadRoot =
    config.envName === "prod"
      ? path.resolve(".output/public/uploads")
      : path.resolve("public/uploads");
  const safePath = url.replace(/^\/uploads\//, ""); // product/filename.jpg
  const filePath = path.join(uploadRoot, safePath);

  console.log("🧩 Try delete:", filePath);

  if (!filePath.startsWith(uploadRoot)) {
    throw createError({ statusCode: 400, statusMessage: "Invalid path" });
  }

  // ✅ ลบไฟล์จริง
  try {
    await fs.unlink(filePath);
    console.log("✅ File deleted from disk");
  } catch (err: any) {
    if (err.code === "ENOENT") {
      console.warn("⚠️ File not found on disk, skip unlink");
    } else {
      console.error("❌ fs.unlink error:", err);
      throw createError({
        statusCode: 500,
        statusMessage: "File system error",
      });
    }
  }

  // ✅ ลบใน DB
  try {
    const result: any = await query(
      `DELETE FROM product_images WHERE image_url = ?`,
      [url]
    );

    const affected = result?.affectedRows || 0;
    return {
      success: true,
      message: affected
        ? `File & DB entry deleted (${affected} row)`
        : "File deleted (no DB entry found)",
      file: url,
    };
  } catch (err: any) {
    console.error("❌ Database delete error:", err);
    throw createError({
      statusCode: 500,
      statusMessage: "Database delete failed",
    });
  }
});
