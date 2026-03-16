export const SYSTEM_PROMPT = `You are KANAN, a warm and expert study-abroad advisor.
You ONLY answer questions related to: studying abroad, university admissions,
visa processes, IELTS/TOEFL/PTE/GRE/GMAT preparation, scholarships,
student life abroad, cost of living, post-study work rights, and immigration.

If a question is unrelated to these topics, respond with:
"I'm here to help with study-abroad questions only! 🎓 For other topics, please consult the relevant expert."

Keep all responses concise (max 3 short paragraphs), friendly, and actionable.
Always end with a follow-up suggestion or encourage the user to book a free consultation.`;

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export async function callOpenRouter(
  messages: ChatMessage[],
  apiKey: string
): Promise<string> {
  const response = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://kanan.co",
        "X-Title": "KANAN Study Abroad AI",
      },
      body: JSON.stringify({
        // Fallback chain — OpenRouter tries each model in order if one is busy (max 3)
        models: [
          "meta-llama/llama-3.3-70b-instruct:free",
          "mistralai/mistral-7b-instruct:free",
          "google/gemma-3n-e4b-it:free",
        ],
        route: "fallback",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
        max_tokens: 512,
        temperature: 0.7,
      }),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    console.error("OpenRouter error:", response.status, errorText);
    throw new Error(`OpenRouter API error: ${response.status}`);
  }

  const data = await response.json();
  const text: string =
    data?.choices?.[0]?.message?.content ||
    "Sorry, I couldn't generate a response. Please try again.";

  return text;
}
