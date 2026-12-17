"use client";
import { useState } from "react";
import { Send } from "lucide-react";

export default function ContactForm() {
  const [state, setState] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true); setState(null);
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"), email: form.get("email"), message: form.get("message"),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setState({ kind: "ok", text: data.message });
      e.currentTarget.reset();
    } catch (err) {
      setState({ kind: "err", text: err instanceof Error ? err.message : "Something went wrong." });
    } finally { setBusy(false); }
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: 560 }}>
      <div className="field">
        <label htmlFor="contact-name">Your name</label>
        <input id="contact-name" name="name" type="text" required maxLength={100} />
      </div>
      <div className="field">
        <label htmlFor="contact-email">Email address</label>
        <input id="contact-email" name="email" type="email" required maxLength={200} />
      </div>
      <div className="field">
        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" name="message" required rows={6} maxLength={4000} />
      </div>
      <button className="btn" type="submit" disabled={busy}>
        {busy ? "Sending…" : <>Send message <Send size={16} /></>}
      </button>
      {state && <p className={`form-msg ${state.kind}`} role="status">{state.text}</p>}
    </form>
  );
}
