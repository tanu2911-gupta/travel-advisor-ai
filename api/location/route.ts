import { NextResponse } from "next/server"
import pool from "@/lib/db"

export async function GET() {
  try {
    const apiKey = process.env.IPSTACK_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { success: false, message: "IPSTACK API key missing" },
        { status: 500 }
      )
    }

    const ipAddress = "8.8.8.8" // later dynamic
    const response = await fetch(
      `http://api.ipstack.com/${ipAddress}?access_key=${apiKey}`
    )

    if (!response.ok) {
      throw new Error("IPSTACK fetch failed")
    }

    const data = await response.json()

    const city = data.city
    const state = data.region_name
    const country = data.country_name

    // 1️⃣ Check if location already exists
    const check = await pool.query(
      `SELECT location_id FROM locations 
       WHERE city=$1 AND state=$2 AND country=$3`,
      [city, state, country]
    )

    let locationId

    // 2️⃣ Insert if not exists
    if (check.rows.length === 0) {
      const insert = await pool.query(
        `INSERT INTO locations (city, state, country)
         VALUES ($1, $2, $3)
         RETURNING location_id`,
        [city, state, country]
      )
      locationId = insert.rows[0].location_id
    } else {
      locationId = check.rows[0].location_id
    }

    return NextResponse.json({
      success: true,
      location_id: locationId,
      city,
      state,
      country,
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { success: false, message: "Location detection failed" },
      { status: 500 }
    )
  }
}
