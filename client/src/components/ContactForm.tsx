import { useState, type FormEvent } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { Button } from "./ui/button";

type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

interface ContactFormResponse {
  success: boolean;
  msg: string;
}

export default function ContactForm() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload: ContactPayload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    setPending(true);
    setStatus("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json() as ContactFormResponse;
      if (!response.ok || !data.success) {
        setStatus(data.msg || "Your message couldn't be sent. Please try again.");
        return;
      }
      form.reset();
      setStatus(data.msg || "Message sent. Thanks for reaching out!");
    } catch {
      setStatus("The message service is unavailable right now. Please email me directly.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <label className="block text-xs font-medium">
        Your name
        <input name="name" autoComplete="name" placeholder="How should I address you?" required maxLength={100} className="mt-2 min-h-12 w-full rounded-xl border border-[var(--page-border)] bg-[var(--page-bg)]/65 px-4 text-sm outline-none transition placeholder:text-[var(--page-muted)]/70 focus:border-[var(--page-accent)] focus:ring-2 focus:ring-[var(--page-accent-soft)]" />
      </label>
      <label className="block text-xs font-medium">
        Email address
        <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} className="mt-2 min-h-12 w-full rounded-xl border border-[var(--page-border)] bg-[var(--page-bg)]/65 px-4 text-sm outline-none transition placeholder:text-[var(--page-muted)]/70 focus:border-[var(--page-accent)] focus:ring-2 focus:ring-[var(--page-accent-soft)]" />
      </label>
      <label className="block text-xs font-medium">
        What&apos;s on your mind?
        <textarea name="message" rows={4} placeholder="Tell me a little about it..." required maxLength={4000} className="mt-2 w-full resize-y rounded-xl border border-[var(--page-border)] bg-[var(--page-bg)]/65 px-4 py-3 text-sm outline-none transition placeholder:text-[var(--page-muted)]/70 focus:border-[var(--page-accent)] focus:ring-2 focus:ring-[var(--page-accent-soft)]" />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={pending}>{pending ? "Sending…" : "Send message"} <Send size={14} aria-hidden="true" /></Button>
        <a className="inline-flex items-center gap-1 text-xs text-[var(--page-muted)] hover:text-[var(--page-accent)]" href="mailto:smdtarik1244@gmail.com">Or email directly <ArrowUpRight size={13} /></a>
      </div>
      <p className="min-h-5 text-xs text-[var(--page-muted)]" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
