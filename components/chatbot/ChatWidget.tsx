"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, MessageCircle, Loader2 } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const QUICK_REPLIES = [
  "Tell me about Merry Land",
  "Tell me about Subhan Smart City",
  "What are the prices?",
  "Installment plans",
  "I'm an overseas buyer",
  "Talk to sales team",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "As-salamu alaykum! 👋 I'm the Ababeel Assistant. I'm here to help you find the perfect plot in Merry Land Lahore or Subhan Smart City Gujranwala.\n\nWhat would you like to know?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasNew, setHasNew] = useState(true);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setHasNew(false);
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [open, messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.body) throw new Error("No stream");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let assistantText = "";
      const assistantId = (Date.now() + 1).toString();
      setMessages((prev) => [...prev, { id: assistantId, role: "assistant", content: "" }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");
        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6);
            if (data === "[DONE]") break;
            try {
              const parsed = JSON.parse(data);
              const delta = parsed.delta?.text || parsed.choices?.[0]?.delta?.content || "";
              assistantText += delta;
              setMessages((prev) =>
                prev.map((m) => (m.id === assistantId ? { ...m, content: assistantText } : m))
              );
            } catch {}
          }
        }
      }
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "assistant",
          content: "Sorry, I'm having trouble connecting. Please WhatsApp us directly for instant help!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating button */}
      <div className="fixed bottom-8 right-6 z-50">
        <motion.button
          onClick={() => setOpen(!open)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-2xl pulse-gold"
          style={{ background: "linear-gradient(135deg, #C9A84C, #E8C97A)" }}
          aria-label="Open chat"
        >
          <AnimatePresence mode="wait">
            {open ? (
              <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                <X size={22} className="text-[#0B1628]" />
              </motion.div>
            ) : (
              <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                <MessageCircle size={22} className="text-[#0B1628]" />
              </motion.div>
            )}
          </AnimatePresence>
          {hasNew && !open && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[9px] flex items-center justify-center font-bold">
              1
            </span>
          )}
        </motion.button>
      </div>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed bottom-28 right-6 z-50 w-[360px] max-w-[calc(100vw-24px)] flex flex-col rounded-lg overflow-hidden shadow-2xl"
            style={{
              background: "linear-gradient(180deg, #0D1E38 0%, #0B1628 100%)",
              border: "1px solid rgba(201,168,76,0.28)",
              height: "min(520px, calc(100vh - 160px))",
              boxShadow: "0 24px 60px rgba(11,22,40,0.5), 0 0 0 1px rgba(201,168,76,0.1)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center gap-3 px-4 py-3 shrink-0"
              style={{ borderBottom: "1px solid rgba(201,168,76,0.15)", background: "linear-gradient(180deg, #0D1E38 0%, #0F1E35 100%)" }}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-[#0B1628] shrink-0"
                style={{ background: "linear-gradient(135deg, #C9A84C, #E8C97A)", fontFamily: "Cormorant Garamond, serif", fontSize: 16 }}
              >
                A
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[#F5F0E8] text-sm font-medium">Ababeel Assistant</div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-[#8B9BB4] text-xs">Online · Typically replies instantly</span>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-[#8B9BB4] hover:text-[#C9A84C] transition-colors shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ overscrollBehavior: "contain" }}>
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className="max-w-[85%] px-4 py-3 rounded-lg text-sm leading-relaxed whitespace-pre-wrap"
                    style={
                      msg.role === "user"
                        ? { background: "rgba(201,168,76,0.2)", color: "#F5F0E8", border: "1px solid rgba(201,168,76,0.3)" }
                        : { background: "#1E3A5F", color: "#F5F0E8" }
                    }
                  >
                    {msg.content || (loading && msg.role === "assistant" ? (
                      <Loader2 size={16} className="animate-spin text-[#C9A84C]" />
                    ) : "")}
                  </div>
                </div>
              ))}
              {loading && messages[messages.length - 1]?.role === "user" && (
                <div className="flex justify-start">
                  <div className="px-4 py-3 rounded-lg" style={{ background: "#1E3A5F" }}>
                    <Loader2 size={16} className="animate-spin text-[#C9A84C]" />
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick replies */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2 flex flex-wrap gap-2 shrink-0">
                {QUICK_REPLIES.map((qr) => (
                  <button
                    key={qr}
                    onClick={() => sendMessage(qr)}
                    className="text-xs px-3 py-1.5 rounded-full transition-colors hover:bg-[rgba(201,168,76,0.2)]"
                    style={{ border: "1px solid rgba(201,168,76,0.4)", color: "#C9A84C" }}
                  >
                    {qr}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div
              className="px-4 py-3 flex items-center gap-2 shrink-0"
              style={{ borderTop: "1px solid rgba(201,168,76,0.15)" }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage(input)}
                placeholder="Ask anything about our projects..."
                className="flex-1 bg-transparent text-sm text-[#F5F0E8] placeholder:text-[#8B9BB4] outline-none"
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || loading}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-colors disabled:opacity-40"
                style={{ background: "rgba(201,168,76,0.9)" }}
              >
                <Send size={14} className="text-[#0B1628]" />
              </button>
            </div>

            {/* Footer */}
            <div className="text-center py-1.5 pb-2">
              <span className="text-[#8B9BB4] text-[10px]">Powered by Claude AI</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
