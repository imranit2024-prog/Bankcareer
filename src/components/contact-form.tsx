"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { contactTopics } from "@/config/content.config";
import { useAuth } from "@/components/auth-context";

export function ContactForm() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(contactTopics[0] ?? "General enquiry");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setState("sending");
    setError(null);
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      setState("error");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      setState("error");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please describe your question (at least 10 characters).");
      setState("error");
      return;
    }
    // Static site: the message is acknowledged locally (no server, no email delivery).
    setState("sent");
    setMessage("");
  };

  const inputClass =
    "focus-ring w-full rounded-xl border border-ink-200 bg-white px-3.5 py-3 text-sm text-ink-900 placeholder:text-ink-400";

  if (state === "sent") {
    return (
      <div className="surface-card p-6 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-jade-50 text-jade-600">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h2 className="mt-4 text-lg font-extrabold text-ink-950">Message received</h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-ink-600">
          Support replies within one working day to <strong>{email}</strong>. If your message is about a payment, include the order
          reference shown on your confirmation or failure screen.
        </p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="focus-ring mt-5 inline-flex items-center gap-2 rounded-xl border border-ink-200 px-4 py-2.5 text-[13px] font-bold text-ink-700 hover:border-brand-300"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="surface-card p-6">
      <h2 className="text-lg font-extrabold text-ink-950">Support contact form</h2>
      <p className="mt-1 text-[12.5px] text-ink-500">
        Purchases, access problems, content feedback, live-class schedules or institutional enquiries.
      </p>

      <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">Name</span>
          <input value={name} onChange={(e) => setName(e.target.value)} required minLength={2} className={inputClass} placeholder="Your name" />
        </label>
        <label className="block">
          <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">Email</span>
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required className={inputClass} placeholder="you@example.com" />
        </label>
        <label className="block">
          <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">
            Phone <span className="font-medium normal-case text-ink-400">(optional)</span>
          </span>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} placeholder="+880 1XXX-XXXXXX" />
        </label>
        <label className="block">
          <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">Topic</span>
          <select value={topic} onChange={(e) => setTopic(e.target.value)} className={inputClass}>
            {contactTopics.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">Message</span>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            minLength={10}
            rows={5}
            className={inputClass}
            placeholder="Tell us what you need — include an order reference if this is about a payment."
          />
        </label>
      </div>

      {error ? (
        <p className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[12.5px] font-semibold text-rose-700">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={state === "sending"}
        className="focus-ring mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3.5 text-sm font-black text-white transition hover:bg-brand-700 disabled:opacity-60"
      >
        {state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {state === "sending" ? "Sending…" : "Send message"}
      </button>
      <p className="mt-2 text-center text-[11px] text-ink-400">
        Static demo — this form validates locally and does not send anything anywhere.
      </p>
    </form>
  );
}
