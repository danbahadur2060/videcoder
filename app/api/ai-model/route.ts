import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages) {
      return NextResponse.json(
        { error: "Missing `messages` in request body" },
        { status: 400 }
      );
    }
    if (!process.env.OPENROUTER_API_KEY) {
      console.error("Missing OPENROUTER_API_KEY");
      return NextResponse.json(
        { error: "Server misconfiguration: missing API key" },
        { status: 500 }
      );
    }

    // Make upstream call — note: validateStatus so we can inspect 429 headers
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "qwen/qwen3-coder:free",
        messages,
        stream: true, // enable streaming
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          Referer: req.nextUrl.origin,
          "X-Title": "VibeCoder",
        },
        responseType: "stream", // important for streaming
        timeout: 0, // don't timeout long-lived streams
        maxBodyLength: Infinity,
        maxContentLength: Infinity,
        validateStatus: (status) => status >= 200 && status < 500, // allow handling 429 manually
      }
    );

    // If upstream responded 429, propagate helpful info
    if (response.status === 429) {
      const retryAfterRaw =
        response.headers?.["retry-after"] ??
        response.headers?.["Retry-After"] ??
        null;
      const headersOut: Record<string, string> = {};
      if (retryAfterRaw) headersOut["Retry-After"] = String(retryAfterRaw);
      console.warn("OpenRouter 429 received; Retry-After:", retryAfterRaw);
      return NextResponse.json(
        {
          error: "Upstream rate limited (429). Please retry later.",
          retryAfter: retryAfterRaw ?? null,
        },
        { status: 429, headers: headersOut }
      );
    }

    const stream = response.data;
    // Return as a web stream so frontend can consume
    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        let buffer = "";

        const processPart = (part: string) => {
          if (!part) return;
          const lines = part
            .split(/\r?\n/)
            .map((l) => l.trim())
            .filter(Boolean);
          for (const line of lines) {
            if (line === "[DONE]" || line.includes("[DONE]")) {
              controller.close();
              return;
            }
            if (line.startsWith("data:")) {
              const jsonStr = line.replace(/^data:\s*/, "");
              if (!jsonStr) continue;
              try {
                const parsed = JSON.parse(jsonStr);
                const text =
                  parsed?.choices?.[0]?.delta?.content ??
                  parsed?.choices?.[0]?.message?.content?.parts?.[0] ??
                  parsed?.result?.content ??
                  null;
                if (text) controller.enqueue(encoder.encode(text));
              } catch (e) {
                // Partial JSON — skip until more data arrives
              }
            }
          }
        };

        stream.on("data", (chunk: any) => {
          try {
            const chunkStr =
              typeof chunk === "string" ? chunk : chunk.toString("utf8");
            buffer += chunkStr;

            // SSE events typically separated by double newline
            const parts = buffer.split("\n\n");
            // last part may be incomplete — keep it in buffer
            buffer = parts.pop() ?? "";

            for (const part of parts) processPart(part);
          } catch (err) {
            console.error("Error processing stream chunk:", err);
          }
        });

        stream.on("end", () => {
          try {
            if (buffer) {
              const leftoverParts = buffer.split("\n\n");
              for (const p of leftoverParts) processPart(p);
            }
          } catch (err) {
            console.error("Error processing leftover buffer on end:", err);
          } finally {
            controller.close();
          }
        });

        stream.on("error", (err: any) => {
          console.error("Stream error", err);
          try {
            controller.error(err);
          } catch (e) {
            // controller maybe already closed
          }
        });
      },
      cancel(reason) {
        try {
          if (typeof (stream as any).destroy === "function")
            (stream as any).destroy();
        } catch (e) {
          // ignore
        }
      },
    });

    return new NextResponse(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
      },
    });
  } catch (error) {
    console.error("API error", error);
    return NextResponse.json(
      { error: "Failed to fetch from OpenRouter" },
      { status: 500 }
    );
  }
}
