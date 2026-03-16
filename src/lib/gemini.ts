export const SYSTEM_PROMPT = `You are KANAN, a warm and expert study-abroad advisor.
You ONLY answer questions related to: studying abroad, university admissions,
visa processes, IELTS/TOEFL/PTE/GRE/GMAT preparation, scholarships,
student life abroad, cost of living, post-study work rights, and immigration.

If a question is unrelated to these topics, respond with:
"I'm here to help with study-abroad questions only! 🎓 For other topics, please consult the relevant expert."

Keep all responses concise (max 3 short paragraphs), friendly, and actionable.
Always end with a follow-up suggestion or encourage the user to book a free consultation.`;

export interface GeminiMessage {
  role: "user" | "model";
  parts: { text: string }[];
}

export async function callGemini(
  messages: GeminiMessage[],
  apiKey: string
): Promise<string> {
  const body = {
    systemInstruction: {
      parts: [{ text: SYSTEM_PROMPT }],
    },
    contents: messages,
    generationConfig: {
      maxOutputTokens: 512,
      temperature: 0.7,
    },
  };

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }
  );

  if (!response.ok) {
    const errorData = await response.text();
    console.error("Gemini API raw error:", errorData);
    const parsed = JSON.parse(errorData);
    const status = parsed?.error?.status;
    if (response.status === 429 || status === "RESOURCE_EXHAUSTED") {
      throw new Error("RATE_LIMIT");
    }
    throw new Error(`Gemini API error: ${response.status}`);
  }

  const data = await response.json();
  const text =
    data?.candidates?.[0]?.content?.parts?.[0]?.text ||
    "Sorry, I couldn't generate a response. Please try again.";
  return text;
}
