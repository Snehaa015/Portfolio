"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  Send,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">(
    "idle"
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      );
      window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
      setStatus("sent");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          message,
          subject: `Portfolio Inquiry from ${name}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 border-t border-black/10"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#141612]/55">
            Contact
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#141612]">
            Let&apos;s build something together
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl bg-[#F4F5F0] border border-black/10 p-6 sm:p-7">
              <p className="text-sm sm:text-base text-[#141612]/80 leading-relaxed">
                I&apos;m actively looking for entry-level{" "}
                <strong className="font-semibold text-[#141612]">
                  Software Engineer (SDE)
                </strong>
                ,{" "}
                <strong className="font-semibold text-[#141612]">
                  Full Stack Developer
                </strong>
                , and{" "}
                <strong className="font-semibold text-[#141612]">
                  Frontend Developer
                </strong>{" "}
                opportunities. Feel free to reach out!
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-2">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&to=${PERSONAL_INFO.email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-between rounded-2xl bg-white border border-black/10 px-4 py-3 text-sm font-medium text-[#141612] hover:border-black/30 transition-colors min-w-0"
                  >
                    <span className="inline-flex items-center gap-2.5 truncate">
                      <Mail size={16} />
                      <span className="truncate">{PERSONAL_INFO.email}</span>
                    </span>
                    <ArrowUpRight size={15} className="shrink-0 opacity-60" />
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-2xl bg-white border border-black/10 px-3.5 py-3 text-xs font-medium text-[#141612] hover:border-black/30 transition-colors shrink-0"
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl bg-white border border-black/10 px-4 py-3 text-sm font-medium text-[#141612] hover:border-black/30 transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <ExternalLink size={16} />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight size={15} className="shrink-0 opacity-60" />
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl bg-white border border-black/10 px-4 py-3 text-sm font-medium text-[#141612] hover:border-black/30 transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <ExternalLink size={16} />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight size={15} className="shrink-0 opacity-60" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-[#F4F5F0] border border-black/10 p-6 sm:p-8 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#141612]/65 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl bg-white border border-black/15 px-4 py-2.5 text-sm text-[#141612] placeholder:text-[#141612]/40 focus:outline-none focus:border-[#141612]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#141612]/65 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-white border border-black/15 px-4 py-2.5 text-sm text-[#141612] placeholder:text-[#141612]/40 focus:outline-none focus:border-[#141612]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#141612]/65 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role or project..."
                  className="w-full rounded-xl bg-white border border-black/15 px-4 py-2.5 text-sm text-[#141612] placeholder:text-[#141612]/40 focus:outline-none focus:border-[#141612] resize-none"
                />
              </div>

              <div className="flex items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#141612] px-6 py-3 text-sm font-medium text-[#F4F5F0] transition-all hover:bg-[#2A2D26] disabled:opacity-60"
                >
                  <Send size={15} />
                  <span>
                    {status === "submitting" ? "Sending..." : "Send Message"}
                  </span>
                </button>

                {status === "sent" && (
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-4 py-2 text-xs font-medium text-emerald-800">
                    <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                    <span>Message sent, thank you! I&apos;ll get back to you soon.</span>
                  </div>
                )}
                {status === "error" && (
                  <p className="text-xs font-medium text-red-700">
                    Something went wrong. Please email directly.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
