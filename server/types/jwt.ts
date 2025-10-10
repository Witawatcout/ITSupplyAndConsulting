// /types/jwt.ts
export interface JwtUserPayload {
  username: string
  role: string
  email?: string
  iat?: number
  exp?: number
}
