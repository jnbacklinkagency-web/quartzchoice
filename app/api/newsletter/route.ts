import { NextResponse } from "next/server";
import { appendRecord, isEmail, readRecords } from "@/lib/store";

export async function POST(req: Request) {
  let email = "";
  try { email = String((await req.json()).email ?? "").trim().toLowerCase(); }
  catch { /* handled below */ }
  if (!isEmail(email) || email.length > 200) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  const existing = await readRecords("newsletter.json");
  if (existing.some((r) => r.email === email)) {
    return NextResponse.json({ message: "You’re already subscribed — welcome back." });
  }
  await appendRecord("newsletter.json", { email });
  return NextResponse.json({ message: "Welcome to The Quartz Letter. Please check your inbox." });
}
