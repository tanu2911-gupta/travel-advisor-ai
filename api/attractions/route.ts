import { NextResponse } from "next/server";
import pool from "@/lib/db"; // SAME import path as users

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT 
        attraction_id,
        location_id,
        name,
        type,
        description,
        opening_hours,
        avg_rating,
        num_reviews,
        cost
      FROM attractions
      ORDER BY attraction_id ASC
    `);

    return NextResponse.json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch attractions" },
      { status: 500 }
    );
  }
}
