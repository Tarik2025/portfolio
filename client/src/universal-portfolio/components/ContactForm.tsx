import axios from "axios";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import api from "../../api";
import type { ApiErrorResponse } from "../../api-types";
import { CONTACT_MESSAGE_MAX_LENGTH } from "../../constants/contact";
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
      const response = await api.post<ContactFormResponse>("/api/messages", payload);
      if (!response.data.success) {
        setStatus(response.data.msg || "Your message couldn't be sent. Please try again.");
        return;
      }
      form.reset();
      setStatus(response.data.msg || "Your message has been sent.");
    } catch (error: unknown) {
      const message = axios.isAxiosError<ApiErrorResponse>(error)
        ? error.response?.data?.msg
        : undefined;
      setStatus(message || "The message service is unavailable right now. Please email me directly.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <label className="block text-xs font-medium">
        Your name
        <input name="name" autoComplete="name" placeholder="Enter your name." required maxLength={100} className="mt-2 min-h-12 w-full rounded-xl border border-[var(--page-border)] bg-[var(--page-bg)]/65 px-4 text-sm outline-none transition placeholder:text-[var(--page-muted)]/70 focus:border-[var(--page-accent)] focus:ring-2 focus:ring-[var(--page-accent-soft)]" />
      </label>
      <label className="block text-xs font-medium">
        Email address
        <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} className="mt-2 min-h-12 w-full rounded-xl border border-[var(--page-border)] bg-[var(--page-bg)]/65 px-4 text-sm outline-none transition placeholder:text-[var(--page-muted)]/70 focus:border-[var(--page-accent)] focus:ring-2 focus:ring-[var(--page-accent-soft)]" />
      </label>
      <label className="block text-xs font-medium">
        Message
        <textarea name="message" rows={4} placeholder="Describe your enquiry or project." required maxLength={CONTACT_MESSAGE_MAX_LENGTH} className="mt-2 w-full resize-y rounded-xl border border-[var(--page-border)] bg-[var(--page-bg)]/65 px-4 py-3 text-sm outline-none transition placeholder:text-[var(--page-muted)]/70 focus:border-[var(--page-accent)] focus:ring-2 focus:ring-[var(--page-accent-soft)]" />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={pending}>{pending ? "Sending…" : "Send message"} <Send size={14} aria-hidden="true" /></Button>
        <a className="inline-flex items-center gap-1 text-xs text-[var(--page-muted)] hover:text-[var(--page-accent)]" href="mailto:smdtarik1244@gmail.com">Or email directly <ArrowUpRight size={13} /></a>
      </div>
      <p className="min-h-5 text-xs text-[var(--page-muted)]" role="status" aria-live="polite" aria-atomic="true">
        {pending ? "Sending your message…" : status}
      </p>
    </form>
  );
}
