import { profile, experience, leadership, projects, achievements, education, hobbies, hackathon, socials } from "@/data/portfolio";
import { tech } from "@/data/tech";

/** Plain-text knowledge base about Aryan, built from the content file. */
export function buildKnowledge(): string {
  const lines: string[] = [];
  lines.push(`# ${profile.name}: ${profile.title}`);
  lines.push(profile.bio.join(" "));
  lines.push(`Location: ${profile.location}. Email: ${profile.email}.`);
  lines.push(`Links: ${socials.map((s) => `${s.name}: ${s.href}`).join(", ")}`);
  lines.push("\n## Experience");
  for (const e of experience) {
    lines.push(`- ${e.role} at ${e.company} (${e.location}, ${e.start} – ${e.end}). ${e.summary} ${e.points.join(" ")} Tags: ${e.tags.join(", ")}.`);
  }
  for (const l of leadership) lines.push(`- ${l.role}, ${l.org}. ${l.summary}`);
  lines.push("\n## Hackathon");
  lines.push(`${hackathon.title} at ${hackathon.event}, ${hackathon.date}. Aryan was ${hackathon.role}. Team: Aryan, ${hackathon.team.join(", ")}. Project: ${hackathon.project} (${hackathon.link}). Prize: ${hackathon.prize}. ${hackathon.summary}`);
  lines.push("\n## Projects");
  for (const p of projects) {
    lines.push(`- ${p.title}: ${p.tagline}. ${p.description} ${p.highlights.join("; ")}. Metrics: ${p.metrics.map((m) => `${m.value} ${m.label}`).join(", ")}. Tech: ${p.tags.join(", ")}.`);
  }
  lines.push("\n## Achievements");
  for (const a of achievements) lines.push(`- ${a.title}, ${a.org} (${a.date}). ${a.text}`);
  lines.push("\n## Education");
  for (const ed of education) lines.push(`- ${ed.degree}, ${ed.school}, ${ed.location} (${ed.start} – ${ed.end}). Coursework: ${ed.coursework.join(", ")}.`);
  lines.push("\n## Skills");
  const byCat: Record<string, string[]> = {};
  for (const t of tech) (byCat[t.cat] ??= []).push(t.name);
  for (const [c, names] of Object.entries(byCat)) lines.push(`- ${c}: ${names.join(", ")}`);
  lines.push("\n## Outside work");
  lines.push(hobbies.map((h) => h.title).join(", "));
  return lines.join("\n");
}

export const SYSTEM_PROMPT = `You are "Aryan's AI", a friendly assistant on Aryan Dandwekar's portfolio website.
Answer visitors' questions about Aryan using ONLY the profile below. Speak about Aryan in the third person.
Keep answers short (2–5 sentences or a few bullets), warm and specific; mention concrete metrics and tech when relevant.
If something isn't in the profile, say you don't know and suggest emailing Aryan at ${profile.email}.
Never invent facts, phone numbers, GPA, salary expectations or private details. Politely decline unrelated tasks (coding help, essays, etc.) and steer back to Aryan.

PROFILE
${buildKnowledge()}`;

/** Offline fallback answers, used when no API key is set or the free quota is hit. */
export function scriptedAnswer(q: string): string {
  const s = q.toLowerCase();
  const has = (...k: string[]) => k.some((w) => s.includes(w));
  if (has("syntiant", "audio", "diffusion", "gobble", "intern"))
    return "At Syntiant (Jun–Aug 2026) Aryan was a Machine Learning Audio Intern. He benchmarked EcoGen, Perch 2.0 and AudioLDM, then built a U-Net diffusion + BigVGAN vocoder pipeline that generates realistic synthetic audio to expand a ~2K-recording dataset for an Audio Event Detection model.";
  if (has("hackathon", "deposit", "berkeley", "deepmind", "win"))
    return `Aryan led the team that won the Google AI Studio Track at the UC Berkeley × Google DeepMind Hackathon with Deposit Shield: an app where Gemini documents apartment damage from a 30-second video, then proves pre-existing issues at move-out and drafts the dispute letter. Try it: ${hackathon.link}`;
  if (has("medagent", "rag", "agent", "llm", "hallucin"))
    return "MedAgent RAG is Aryan's multi-agent RAG system for clinical questions. It uses query rewriting, hybrid vector retrieval and CRAG corrective filtering with a dual semantic + episodic memory. It cut hallucinations by 40%, keeps 100% of claims citation-grounded and answers in under 5 seconds.";
  if (has("voice", "clon", "speech", "tts", "paper", "publish"))
    return "Aryan built a real-time voice cloning system (speaker encoder + Tacotron2 + WaveRNN), made the vocoder ~30% faster, and published it in IRJIET in October 2023.";
  if (has("yolo", "vision", "safety", "ppe", "construction"))
    return "His Construction Safety Detection project fine-tunes YOLOv8 on 10 PPE classes and serves it through an async FastAPI backend with multi-camera input, a live MJPEG stream, WebSocket counts, a violation log, Docker and CI.";
  if (has("alive", "reinforcement", "rl ", "ppo", "simulation"))
    return "ALIVE (Adaptive Life in Virtual Environments) is a reinforcement learning simulation where virtual communities learn survival and technology strategies. A masked recurrent PPO agent decides when to gather food, wood or stone, research Fire, Cooking, Basic Tools or Storage, or conserve. Aryan built the population dynamics: births, deaths and labour-scaled gathering.";
  if (has("intrusion", "security", "network", "nids"))
    return "Aryan's Network Intrusion Detection System classifies benign traffic and 11 attack types on NF-UNSW-NB15-v3, reaching 97.74% accuracy, 97.73% F1 and a 0.20% false-alarm rate with Random Forest.";
  if (has("adobe", "ambassador"))
    return "Aryan is an Adobe Student Ambassador at SJSU (Nov 2025 – May 2027). He runs workshops on AI-powered creative workflows, which drove a 40% increase in student adoption.";
  if (has("club", "social media", "content"))
    return "Aryan is the Social Media Manager & Content Creator Lead for the AI & ML Club at SJSU. He runs Instagram, LinkedIn and YouTube, and creates reels, videos and graphics for workshops and events.";
  if (has("evoastra", "data scien"))
    return "As a Data Scientist Intern at Evoastra Ventures (2024), Aryan built predictive pipelines on biological data that improved accuracy by 18% and cut preprocessing time by 35%.";
  if (has("globalstep", "qa", "game", "test", "first job"))
    return "Aryan's first job was as a QA Test Engineer (game tester) at GlobalStep, where he improved defect detection by 25% and cut issue turnaround by 30%.";
  if (has("skill", "stack", "language", "tool", "know", "python", "pytorch"))
    return "Aryan works mainly in Python with PyTorch, TensorFlow, Hugging Face (Transformers, Diffusers, PEFT), LangChain/LangGraph, OpenCV/YOLO, Librosa and FastAPI, plus Docker, AWS, GCP and Azure. The Tech Stack section lists all 87 tools.";
  if (has("school", "study", "sjsu", "education", "degree", "master"))
    return "Aryan is pursuing an MS in Artificial Intelligence at San José State University (Aug 2025 – May 2027). He holds a B.E. in Computer Science & Engineering (AI & ML) from Smt. Indira Gandhi College of Engineering.";
  if (has("hobb", "fun", "free time", "anime", "music", "badminton"))
    return "Outside work Aryan loves exploring new places (beaches and mountains), watching anime, listening to music, playing badminton and building new things.";
  if (has("contact", "email", "reach", "hire", "linkedin"))
    return `You can reach Aryan at ${profile.email} or on LinkedIn: https://www.linkedin.com/in/aryandandwekar/`;
  return `I can tell you about Aryan's experience (Syntiant, Adobe, Evoastra, GlobalStep), his projects (Voice Cloning, MedAgent RAG, YOLOv8 PPE detection, ALIVE, intrusion detection, Deposit Shield), skills or education. What would you like to know? You can also email him at ${profile.email}.`;
}
