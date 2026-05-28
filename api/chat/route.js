import { GoogleGenerativeAI } from "@google/generative-ai"
import { NextResponse } from "next/server"

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

export async function POST(req) {
  try {
    const { message } = await req.json()

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    })

    const result = await model.generateContent(message)
    const response = await result.response

    return NextResponse.json({
      reply: response.text(),
    })

  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Failed" }, { status: 500 })
  }
}