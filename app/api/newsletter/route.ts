import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();
    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }
    console.log("Newsletter signup:", email);
    return NextResponse.json({ success: true, message: "You're subscribed! Welcome to the Ababeel community." });
  } catch {
    return NextResponse.json({ error: "Subscription failed" }, { status: 500 });
  }
}
