import { NextRequest, NextResponse } from "next/server";
import { callGemini, GeminiMessage } from "@/lib/gemini";

export async function POST(request: NextRequest) {
  try {
    const { messages } = (await request.json()) as {
      messages: GeminiMessage[];
    };

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Messages array is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey.trim() === "") {
      const lastUserMessage =
        messages[messages.length - 1]?.parts?.[0]?.text ?? "";
      return NextResponse.json({
        reply: `👋 Hi! I'm the KANAN AI Advisor — running in demo mode.\n\nYou asked: *"${lastUserMessage}"*\n\nTo enable full AI responses, add **GEMINI_API_KEY** to \`.env.local\` and restart. Get a free key at [aistudio.google.com](https://aistudio.google.com/app/apikey).\n\nIn the meantime, feel free to book a **free consultation** with our advisors! 🎓`,
      });
    }

    try {
      const reply = await callGemini(messages, apiKey);
      return NextResponse.json({ reply });
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      if (message === "RATE_LIMIT") {
        return NextResponse.json({
          reply:
            "⏳ I'm getting a lot of questions right now — please wait a moment and try again! Or **book a free consultation** and our advisors will personally answer your questions. 🎓",
        });
      }
      throw error;
    }
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred",
      },
      { status: 500 }
    );
  }
}
