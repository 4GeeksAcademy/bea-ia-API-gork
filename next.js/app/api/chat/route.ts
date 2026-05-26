interface ChatMessage {
  sender: "user" | "ai";
  text: string;
}

interface GroqCompletionResponse {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
}

export async function POST(request: Request) {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    return Response.json(
      { error: "Falta configurar GROQ_API_KEY en variables de entorno." },
      { status: 500 }
    );
  }

  try {
    const body = (await request.json()) as { messages?: ChatMessage[] };
    const messages = Array.isArray(body.messages) ? body.messages : [];

    if (messages.length === 0) {
      return Response.json({ error: "No se recibieron mensajes." }, { status: 400 });
    }

    const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: messages.map((message) => ({
          role: message.sender === "user" ? "user" : "assistant",
          content: message.text,
        })),
      }),
    });

    if (!groqResponse.ok) {
      const errorText = await groqResponse.text();
      return Response.json(
        { error: `Groq respondió con ${groqResponse.status}: ${errorText}` },
        { status: 502 }
      );
    }

    const data = (await groqResponse.json()) as GroqCompletionResponse;
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return Response.json({ error: "Respuesta de Groq sin contenido." }, { status: 502 });
    }

    return Response.json({
      message: content,
      usage: {
        prompt_tokens: data.usage?.prompt_tokens ?? 0,
        completion_tokens: data.usage?.completion_tokens ?? 0,
        total_tokens: data.usage?.total_tokens ?? 0,
      },
    });
  } catch {
    return Response.json(
      { error: "Ocurrió un error procesando la solicitud en el servidor." },
      { status: 500 }
    );
  }
}
