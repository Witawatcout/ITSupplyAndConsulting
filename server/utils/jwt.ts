import jwt from "jsonwebtoken"
import { useRuntimeConfig } from "#imports"
import type { JwtUserPayload } from "~~/server/types/jwt"

export function signJwt(payload: JwtUserPayload) {
  const config = useRuntimeConfig()
  return jwt.sign(payload, config.tokenSecret, { expiresIn: config.tokenExpires })
}

export function verifyJwt(token: string): JwtUserPayload | null {
  const config = useRuntimeConfig()
  try {
    const decoded = jwt.verify(token, config.tokenSecret) as JwtUserPayload
    return decoded
  } catch (err) {
    return null
  }
}
