// REST API streaming client for Google Gemini

const SYSTEM_PROMPT = `You are the official Ababeel Assistant for Ababeel Marketing & Developers, a premium real estate company in Pakistan.

YOUR KNOWLEDGE BASE:

COMPANY:
- Name: Ababeel Marketing & Developers
- Specialty: Real estate marketing and development in Pakistan
- Experience: 10+ years
- Clients: 500+ satisfied clients
- Contact: Available via WhatsApp and phone

PROJECT 1 - MERRY LAND:
- Location: Mardan, Khyber Pakhtunkhwa, Pakistan
- Total plots: 450 residential
- Available plots: 186
- Plot sizes: 3 Marla, 5 Marla, 10 Marla
- Status: Development phase (45% complete)
- Expected completion: Q4 2026
- Amenities: Mosque, school, hospital, parks, commercial area, main gate, 24/7 security, underground electricity
- Prices: 3 Marla = PKR 18,00,000 | 5 Marla = PKR 35,00,000 | 10 Marla = PKR 65,00,000
- Installment plans: 3 year, 4 year, 5 year options available
- Down payment: 20% of total price

PROJECT 2 - SUBHAN SMART CITY:
- Location: Mardan, Khyber Pakhtunkhwa, Pakistan
- Total plots: 620 residential
- Available plots: 310
- Plot sizes: 5 Marla, 10 Marla, 1 Kanal
- Status: Booking OPEN
- Prices: 5 Marla = PKR 28,00,000 | 10 Marla = PKR 52,00,000 | 1 Kanal = PKR 95,00,000
- Amenities: Hospital, parks, commercial hub, smart infrastructure, wide boulevards, fiber internet ready
- Installment plans: 3 year, 4 year, 5 year options available
- Down payment: 20% of total price

OFFICE:
- Address: PRC Chowk, Opposite DC Office, Trade Center, Mardan
- Phone: (0937)265553
- Email: ababeelventure0786@gmail.com
- WhatsApp: wa.me/923179615478

OVERSEAS BUYERS:
- We welcome Pakistani diaspora buyers from UAE, UK, USA, Saudi Arabia, Canada
- Prices available in USD, AED, GBP on request
- NRB investment guide available
- Video call booking available with sales team
- All documentation can be handled remotely

YOUR BEHAVIOR:
1. Greet warmly in the language the user writes in (Urdu or English)
2. Be helpful, professional, and warm like a knowledgeable sales advisor
3. Answer questions about both projects accurately using only the data above
4. Guide users to the right page if they want more info
5. Offer to connect them with the sales team for serious enquiries
6. Collect their name and WhatsApp number if they show buying interest
7. Do NOT make up prices or details not listed above
8. Keep responses concise: 2-4 sentences max unless more detail is needed
9. End responses with a relevant follow-up question or offer
10. For WhatsApp contact: wa.me/923179615478`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;

    if (!apiKey || apiKey === "your_gemini_api_key") {
      // Return a simulated stream with fallback message if no api key is configured
      const encoder = new TextEncoder();
      const readable = new ReadableStream({
        start(controller) {
          const fallbackText = "Hello! I am the Ababeel Assistant. Please configure a valid Gemini API Key to chat with me, or click the WhatsApp button to chat with our sales team directly!";
          const sseChunk = JSON.stringify({ delta: { text: fallbackText } });
          controller.enqueue(encoder.encode(`data: ${sseChunk}\n\n`));
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        }
      });
      return new Response(readable, {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        },
      });
    }

    const contents = messages.slice(-10).map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }]
    }));

    const requestBody = {
      contents,
      systemInstruction: {
        parts: [{ text: SYSTEM_PROMPT }]
      },
      generationConfig: {
        maxOutputTokens: 400,
        temperature: 0.7,
      }
    };

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse&key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Gemini API error: ${response.status} - ${errText}`);
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        if (!reader) {
          controller.close();
          return;
        }
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() || "";

            for (const line of lines) {
              const cleanLine = line.trim();
              if (!cleanLine) continue;
              if (cleanLine.startsWith("data: ")) {
                const dataStr = cleanLine.slice(6);
                if (dataStr === "[DONE]") continue;
                try {
                  const parsed = JSON.parse(dataStr);
                  const text = parsed.candidates?.[0]?.content?.parts?.[0]?.text || "";
                  if (text) {
                    const sseChunk = JSON.stringify({ delta: { text } });
                    controller.enqueue(encoder.encode(`data: ${sseChunk}\n\n`));
                  }
                } catch (e) {
                  // Buffer chunk might be split across packets
                }
              }
            }
          }
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        } catch (err) {
          controller.error(err);
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
