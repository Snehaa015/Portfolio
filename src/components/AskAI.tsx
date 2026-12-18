"use client";

import { useEffect, useState, type FormEvent } from "react";
import { MessageSquare, Send, Sparkles, X } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";

interface Message {
  role: "user" | "assistant";
  text: string;
}

const QUICK_PROMPTS = [
  "What are Sneha's top skills?",
  "Tell me about her projects",
  "What experience does she have?",
  "How can I contact her?",
];

function generateAnswer(query: string): string {
  const q = query.toLowerCase();

  if (q.includes("skill") || q.includes("tech") || q.includes("stack")) {
    return SKILL_CATEGORIES.map(
      (c) => `${c.category}: ${c.skills.join(", ")}`
    ).join("\n\n");
  }

  if (
    q.includes("project") ||
    q.includes("prepwise") ||
    q.includes("foldx") ||
    q.includes("tripnest") ||
    q.includes("finflow")
  ) {
    const matched = PROJECTS.find((p) => q.includes(p.id));
    if (matched) {
      return `${matched.title} (${matched.subtitle}, ${matched.duration}): ${matched.description}\n\nTech Stack: ${matched.techStack.join(", ")}\nLive: ${matched.liveUrl}`;
    }
    return PROJECTS.map(
      (p) => `• ${p.title} (${p.category}): ${p.description}`
    ).join("\n");
  }

  if (
    q.includes("experience") ||
    q.includes("intern") ||
    q.includes("work") ||
    q.includes("ibm") ||
    q.includes("amvelt") ||
    q.includes("flux")
  ) {
    return EXPERIENCES.map(
      (e) =>
        `• ${e.role} at ${e.organization} (${e.duration}): ${e.highlights[0]}`
    ).join("\n");
  }

  if (q.includes("education") || q.includes("college") || q.includes("cgpa")) {
    return `${EDUCATION.degree} at ${EDUCATION.institution}, ${EDUCATION.location} (${EDUCATION.duration}) — CGPA: ${EDUCATION.cgpa}.`;
  }

  if (q.includes("cert")) {
    return CERTIFICATIONS.map(
      (c) => `• ${c.title} — ${c.issuer} (${c.year})`
    ).join("\n");
  }

  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("hire") ||
    q.includes("resume")
  ) {
    return `You can reach ${PERSONAL_INFO.name} at ${PERSONAL_INFO.email}, connect on LinkedIn, or download her resume from the Hero section.`;
  }

  return `${PERSONAL_INFO.name} is a ${PERSONAL_INFO.title} (${EDUCATION.degree}, CGPA ${EDUCATION.cgpa}). Ask me about her skills, projects (PREPWISE, FOLDX, TripNest, Finflow), internships (Amvelt Venture Studio, IBM), certifications, or contact details!`;
}

export default function AskAI() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("open-ask-ai", onOpen);
    return () => window.removeEventListener("open-ask-ai", onOpen);
  }, []);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: `Hi! I'm Sneha's portfolio assistant. Ask me anything about her skills, projects, experience, or education.`,
    },
  ]);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = generateAnswer(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      { role: "assistant", text: reply },
    ]);
    setInput("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuery(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#141612] px-4 py-3 text-xs font-semibold text-[#F4F5F0] shadow-[0_10px_30px_rgba(20,22,18,0.25)] transition-transform hover:scale-105 active:scale-95"
        >
          <Sparkles size={15} />
          <span>Ask AI</span>
        </button>
      ) : (
        <div className="w-[calc(100vw-2.5rem)] sm:w-[370px] rounded-3xl bg-[#F4F5F0] border border-black/15 shadow-2xl overflow-hidden flex flex-col max-h-[75vh]">
          <div className="bg-[#141612] text-[#F4F5F0] px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare size={15} />
              <span className="text-xs font-semibold tracking-wide">
                Ask About Sneha
              </span>
            </div>
            <button
              type="button"
              aria-label="Close AI assistant"
              onClick={() => setOpen(false)}
              className="cursor-pointer rounded-full p-1 hover:bg-white/15"
            >
              <X size={15} />
            </button>
          </div>

          <div className="p-3.5 space-y-2.5 overflow-y-auto flex-1 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`rounded-2xl px-3.5 py-2.5 whitespace-pre-line leading-relaxed ${
                  m.role === "user"
                    ? "bg-[#141612] text-[#F4F5F0] ml-8"
                    : "bg-white border border-black/10 text-[#141612] mr-6"
                }`}
              >
                {m.text}
              </div>
            ))}

            <div className="flex flex-wrap gap-1.5 pt-1">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendQuery(q)}
                  className="cursor-pointer rounded-full bg-white border border-black/10 px-2.5 py-1 text-[11px] font-medium text-[#141612]/80 hover:border-black/30"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-2.5 border-t border-black/10 bg-white flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about skills, projects..."
              className="flex-1 bg-transparent px-2 py-1.5 text-xs text-[#141612] placeholder:text-[#141612]/45 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send question"
              className="cursor-pointer inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#141612] text-[#F4F5F0] hover:bg-[#2A2D26]"
            >
              <Send size={13} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
