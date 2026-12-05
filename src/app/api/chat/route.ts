import { NextResponse } from "next/server";
import { SYSTEM_PROMPT, scriptedAnswer } from "@/lib/knowledge";

export const runtime = "nodejs";

type Msg = { role: "user" | "assistant"; content: string };

// Simple per-visitor rate limit (best effort; resets when the server instance restarts).
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 20;

function limited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > MAX_PER_WINDOW;
}

export async function POST(req: Request) {
  let messages: Msg[] = [];
  try {
    const body = await req.json();
    messages = Array.isArray(body?.messages) ? body.messages : [];
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
  messages = messages
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-8)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 600) }));
  const last = messages.at(-1);
  if (!last || last.role !== "user") return NextResponse.json({ error: "No question" }, { status: 400 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) {
    return NextResponse.json({ reply: "You've asked a lot of questions! Give it a few minutes, or email Aryan directly at aryan.dandwekar2@gmail.com.", source: "limit" });
  }

  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ reply: scriptedAnswer(last.content), source: "scripted" });

  const model = process.env.GEMINI_MODEL || "gemini-flash-latest";
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
        generationConfig: { temperature: 0.5, maxOutputTokens: 500 },
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) throw new Error(`Gemini ${res.status}`);
    const data = await res.json();
    const text: string | undefined = data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("").trim();
    if (!text) throw new Error("Empty reply");
    return NextResponse.json({ reply: text, source: "gemini" });
  } catch (err) {
    console.error("chat fallback:", err);
    // Free-tier quota hit, network error, etc. Fall back so visitors still get an answer.
    return NextResponse.json({ reply: scriptedAnswer(last.content), source: "scripted" });
  }
}
