import bcrypt from "bcrypt"
import { NextResponse } from "next/server"
import { sql } from "@/lib/db"

export async function POST(request) {
  try {
    const body = await request.json()
    const { name, email, password } = body

    // 1️⃣ Validation
    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, message: "Name, email and password are required" },
        { status: 400 }
      )
    }

    // 2️⃣ Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // 3️⃣ Insert into DB
    const result = await sql`
      INSERT INTO users (name, email, password)
      VALUES (${name}, ${email}, ${hashedPassword})
      RETURNING id, name, email
    `

    return NextResponse.json({
      success: true,
      data: result[0],
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { success: false, message: "Failed to create user" },
      { status: 500 }
    )
  }
}
