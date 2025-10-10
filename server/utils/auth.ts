// /server/middleware/auth.ts
import { verifyJwt } from "~~/server/utils/jwt"

export async function requireAuth(event: any) {
  const token = getHeader(event, "authorization")?.replace("Bearer ", "")
  if (!token) {
    throw createError({ statusCode: 401, statusMessage: "No token provided" })
  }

  const payload = verifyJwt(token)
  if (!payload) {
    throw createError({ statusCode: 401, statusMessage: "Invalid token" })
  }

  // เพิ่มข้อมูล user เข้า context เพื่อใช้งานต่อได้
  event.context.user = payload
  return payload
}
