import { query } from "../utils/db"; // 👈 ใช้ alias ที่ตั้งไว้ใน nuxt.config.ts

export default defineEventHandler(async () => {
  try {
    const rows = await query(
      "SELECT id, username, password FROM users LIMIT 1"
    );
    return rows;
  } catch (err: any) {
    console.error("DB CONNECT ERROR:", err);
    return {
      ok: false,
      error: err.message,
    };
  }
});
