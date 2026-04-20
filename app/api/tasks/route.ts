import pool from "@/lib/db"

// GET
export async function GET() {
  try {
    console.log("GET START")

    const result = await pool.query("SELECT * FROM tasks")

    console.log("GET OK:", result.rows)

    return Response.json(result.rows)
  } catch (err: any) {
    console.log("GET ERROR FULL:", err.message)
    console.log(err)

    return Response.json(
      { error: err.message },
      { status: 500 }
    )
  }
}

// POST
export async function POST(req: Request) {
  try {
    const body = await req.json()

    console.log("POST BODY:", body)

    const result = await pool.query(
      "INSERT INTO tasks (title, completed) VALUES ($1, false) RETURNING *",
      [body.title]
    )

    console.log("POST OK:", result.rows[0])

    return Response.json(result.rows[0])
  } catch (err: any) {
    console.log("POST ERROR FULL:", err.message)
    console.log(err)

    return Response.json(
      { error: err.message },
      { status: 500 }
    )
  }
}
