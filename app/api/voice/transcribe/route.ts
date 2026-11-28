import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { success: false, error: "SARVAM_API_KEY is not configured" },
      { status: 400 }
    );
  }

  try {
    const incoming = await req.formData();
    const file = incoming.get("file");
    const languageCode = (incoming.get("language_code") as string) || "hi-IN";

    if (!file || !(file instanceof Blob)) {
      return NextResponse.json(
        { success: false, error: "Audio file is required" },
        { status: 400 }
      );
    }

    const sarvamForm = new FormData();
    sarvamForm.append("file", file, "voice.webm");
    sarvamForm.append("language_code", languageCode);
    sarvamForm.append("model", "saarika:v2");

    const res = await fetch("https://api.sarvam.ai/speech-to-text", {
      method: "POST",
      headers: {
        "api-subscription-key": apiKey
      },
      body: sarvamForm
    });

    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json(
        { success: false, error: `Sarvam API error: ${res.status}`, details: errText },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json({
      success: true,
      engine: "Sarvam AI Saarika",
      language_code: data.language_code || languageCode,
      transcript: data.transcript || ""
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Transcription failed" },
      { status: 500 }
    );
  }
}

