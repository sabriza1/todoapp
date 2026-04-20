import { Pool } from "pg"

console.log("DATABASE_URL:", process.env.DATABASE_URL) // 👈 ВОТ СЮДА

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
})

export default pool