import { NextResponse } from "next/server";

interface WhatsAppAction {
  mode?: "send" | "decision";
  dealId?: string;
  artisanPhone?: string;
  title?: string;
  messageText?: string;
  action?: "1" | "2" | "3" | "approve" | "counter" | "decline";
  counterPrice?: number;
  notes?: string;
}

async function sendTwilioWhatsApp(bodyText: string, toOverride?: string) {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_WHATSAPP_FROM;
  const to = toOverride
    ? toOverride.startsWith("whatsapp:")
      ? toOverride
      : `whatsapp:${toOverride}`
    : process.env.ARTISAN_WHATSAPP_TO;

  if (!sid || !token || !from || !to) {
    return { sent: false as const, reason: "Twilio credentials not configured" };
  }

  try {
    const params = new URLSearchParams({
      From: from,
      To: to,
      Body: bodyText
    });

    const auth = Buffer.from(`${sid}:${token}`).toString("base64");
    const res = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: params.toString()
      }
    );

    const data = await res.json();
    if (!res.ok) {
      return {
        sent: false as const,
        reason: data?.message || `Twilio error ${res.status}`
      };
    }

    return {
      sent: true as const,
      sid: data.sid as string,
      status: data.status as string,
      to
    };
  } catch (err: any) {
    return { sent: false as const, reason: err?.message || "Twilio request failed" };
  }
}

export async function POST(req: Request) {
  try {
    const body: WhatsAppAction = await req.json();

    if (body.mode === "send") {
      const fullText = `*Spirit Approval Gate — ${body.title || "Notification"}*\n\n${
        body.messageText || ""
      }`;
      const twilio = await sendTwilioWhatsApp(fullText, body.artisanPhone);
      return NextResponse.json({
        success: true,
        deliveredVia: twilio.sent ? "twilio" : "simulator",
        twilio,
        timestamp: new Date().toISOString()
      });
    }

    let statusMessage = "";
    let committedToBuyer = false;

    if (body.action === "1" || body.action === "approve") {
      statusMessage =
        "✅ APPROVED: The artisan has accepted this deal on WhatsApp. Funds locked in Escrow; raw material procurement initiated.";
      committedToBuyer = true;
    } else if (body.action === "2" || body.action === "counter") {
      statusMessage = `💬 COUNTER-OFFER: The artisan has proposed ₹${
        body.counterPrice || "Revised Price"
      } with note: "${body.notes || "Slightly extended lead time for natural drying"}".`;
      committedToBuyer = false;
    } else {
      statusMessage =
        "❌ DECLINED: Artisan declined due to current workshop capacity constraint. No commitments made to buyer.";
      committedToBuyer = false;
    }

    const twilio = await sendTwilioWhatsApp(statusMessage, body.artisanPhone);

    return NextResponse.json({
      success: true,
      committedToBuyer,
      deliveredVia: twilio.sent ? "twilio" : "simulator",
      twilio,
      timestamp: new Date().toISOString(),
      statusMessage,
      artisanPhone: body.artisanPhone,
      ruleEnforced:
        "Artisan In Charge: Nothing is committed to a buyer until the artisan says YES on WhatsApp."
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
