import { query } from "~~/server/utils/db"

export default defineEventHandler(async (event) => {
  const contact = await query(
    `SELECT * FROM contact_messages`
  )
  return { contact }
})
