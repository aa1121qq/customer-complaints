import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    if (!url) {
      return NextResponse.json(
        { ok: false, error: "Missing GOOGLE_SHEETS_WEBHOOK_URL" },
        { status: 500 }
      );
    }

    const r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const text = await r.text();

    if (!r.ok) {
      return NextResponse.json(
        { ok: false, error: "Sheets webhook error", details: text },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, sheetResponse: text });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e?.message || String(e) },
      { status: 500 }
    );
  }
}
