import { NextResponse } from "next/server";
import { appendRecord, isEmail } from "@/lib/store";

export async function POST(req: Request) {
  let body: Record<string, unknown> = {};
  try { body = await req.json(); } catch { /* handled below */ }
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim().toLowerCase();
  const message = String(body.message ?? "").trim();
  if (!name || name.length > 100) {
    return NextResponse.json({ error: "Please tell us your name." }, { status: 400 });
  }
  if (!isEmail(email) || email.length > 200) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (message.length < 5 || message.length > 4000) {
    return NextResponse.json({ error: "Please write a short message (5–4000 characters)." }, { status: 400 });
  }
  await appendRecord("contact.json", { name, email, message });
  return NextResponse.json({ message: "Thank you — your message is saved and we’ll reply by email." });
}
