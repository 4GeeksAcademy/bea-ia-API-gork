"use client";

import { useEffect, useState } from "react";

// Define types for messages and token usage
interface Message {
  sender: "user" | "ai";
  text: string;
}

interface TokenUsage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const [tokenUsage, setTokenUsage] = useState<TokenUsage>({
    promptTokens: 0,
    completionTokens: 0,
    totalTokens: 0,
  });

  // Load conversation history on client after mount to avoid SSR/CSR mismatch.
  useEffect(() => {
    try {
      const savedMessages = localStorage.getItem("conversationHistory");
      if (savedMessages) {
        const parsed = JSON.parse(savedMessages);
        if (Array.isArray(parsed)) {
          setMessages(parsed);
        }
      }
    } catch {
      // Ignore malformed localStorage payloads.
    } finally {
      setHistoryLoaded(true);
    }
  }, []);

  // Save conversation history to localStorage after each message update
  useEffect(() => {
    if (!historyLoaded) return;
    localStorage.setItem("conversationHistory", JSON.stringify(messages));
  }, [messages, historyLoaded]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = { sender: "user", text: inputValue };
    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    setInputValue("");
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages,
        }),
      });

      if (!response.ok) {
        const errorPayload = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        const errorMessage =
          errorPayload?.error ?? `Error: ${response.status} ${response.statusText}`;
        throw new Error(errorMessage);
      }

      const data = await response.json();

      if (!data.message || !data.usage) {
        throw new Error("Respuesta de la API no válida.");
      }

      const aiMessage: Message = { sender: "ai", text: data.message };
      setMessages((prevMessages) => [...prevMessages, aiMessage]);

      // Update token usage
      const { prompt_tokens, completion_tokens } = data.usage;
      setTokenUsage((prevUsage) => ({
        promptTokens: prevUsage.promptTokens + prompt_tokens,
        completionTokens: prevUsage.completionTokens + completion_tokens,
        totalTokens: prevUsage.totalTokens + prompt_tokens + completion_tokens,
      }));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Ocurrió un error al procesar tu solicitud. Por favor, intenta nuevamente."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearConversation = () => {
    setMessages([]);
    if (typeof window !== "undefined") {
      localStorage.removeItem("conversationHistory");
    }
  };

  const showSkeleton = !historyLoaded && messages.length === 0;
  const canSend = inputValue.trim().length > 0 && !isLoading;

  return (
    <main className="chat-page">
      <div className="chat-glow chat-glow-a" aria-hidden="true" />
      <div className="chat-glow chat-glow-b" aria-hidden="true" />

      <section className="chat-shell">
        <header className="chat-header">
          <p className="chat-kicker">Asistente IA</p>
          <h1 className="chat-title">Conversa en tiempo real</h1>
        </header>

        <div className="chat-scroll" role="log" aria-live="polite">
        {showSkeleton && (
          <div className="chat-skeleton" aria-hidden="true">
            <div className="chat-skeleton-row left">
              <div className="chat-skeleton-bubble" />
            </div>
            <div className="chat-skeleton-row right">
              <div className="chat-skeleton-bubble" />
            </div>
            <div className="chat-skeleton-row left">
              <div className="chat-skeleton-bubble" />
            </div>
          </div>
        )}
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chat-row ${msg.sender === "user" ? "user" : "ai"}`}
            style={{ animationDelay: `${Math.min(index * 45, 300)}ms` }}
          >
            <div className={`chat-bubble ${msg.sender === "user" ? "user" : "ai"}`}>
              {msg.text}
            </div>
          </div>
        ))}
        </div>

        {isLoading && <div className="chat-status">Pensando...</div>}
        {error && <div className="chat-error">{error}</div>}

        <div className="chat-composer">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="chat-input"
            placeholder="Escribe tu mensaje..."
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSendMessage();
            }}
          />
          <button
            onClick={handleSendMessage}
            className="chat-send"
            disabled={!canSend}
            aria-label="Enviar"
          >
            Enviar
          </button>
        </div>

        <div className="chat-footer-grid">
          <button onClick={handleClearConversation} className="chat-clear">
            Borrar conversacion
          </button>

          <aside className="chat-metrics" aria-label="Metricas de tokens">
            <h2>Metricas de Tokens</h2>
            <div className="chat-metrics-grid">
              <span>Prompt</span>
              <b>{tokenUsage.promptTokens}</b>
              <span>Completado</span>
              <b>{tokenUsage.completionTokens}</b>
              <span>Total</span>
              <b>{tokenUsage.totalTokens}</b>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
