"use client";
import Link from "next/link";
import { useState } from "react";
import { Mail, Send } from "lucide-react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setState(null);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setState({ kind: "ok", text: data.message });
      setEmail("");
    } catch (err) {
      setState({ kind: "err", text: err instanceof Error ? err.message : "Something went wrong." });
    } finally { setBusy(false); }
  }

  return (
    <div className="newsletter">
      <Mail size={30} color="var(--accent)" />
      <span className="eyebrow" style={{ display: "block", marginTop: 12 }}>The Quartz Letter</span>
      <h2>Beautiful finds, once a week.</h2>
      <p className="muted" style={{ maxWidth: 480, margin: "0 auto" }}>
        New comparisons and buying guides, chosen with care. No spam, ever.
      </p>
      <form onSubmit={submit}>
        <label htmlFor="newsletter-email" className="muted" style={{ position: "absolute", left: -9999 }}>
          Email address
        </label>
        <input id="newsletter-email" type="email" required placeholder="Your email address"
          value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className="btn" type="submit" disabled={busy}>
          {busy ? "Joining…" : <>Subscribe <Send size={16} /></>}
        </button>
      </form>
      {state && <p className={`form-msg ${state.kind}`} role="status">{state.text}</p>}
      <p className="muted" style={{ fontSize: 12.5, marginTop: 16 }}>
        By subscribing you agree to our <Link href="/privacy" style={{ color: "var(--accent2)", textDecoration: "underline" }}>privacy policy</Link>.
      </p>
    </div>
  );
}
