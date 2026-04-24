import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import { Send, Bot } from "lucide-react";

const messages = [
  { id: 1, from: "bot", text: "Hi! I'm your Moto Buddy assistant. What do you need help with?" },
  { id: 2, from: "me", text: "My bike won't start. Battery might be dead." },
  { id: 3, from: "bot", text: "Sorry to hear that. A few quick checks:\n• Try the kick start if your bike has one\n• Check if the fuel is on\n• Look for loose battery terminals" },
  { id: 4, from: "bot", text: "If none of these work, I can connect you to a mechanic nearby. Want me to?" },
  { id: 5, from: "me", text: "Yes please." },
];

export default function InstantAssistantPage() {
  return (
    <Screen bg="page">
      <Header backHref="/dashboard" title="Instant Assistant" />
      <div className="flex flex-1 flex-col px-5 pb-4">
        <div className="flex items-center gap-3 border-b border-ink/5 pb-3">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-brand text-ink">
            <Bot className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-ink">Moto Buddy AI</p>
            <p className="text-xs text-success">● Online</p>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3 py-4">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                  m.from === "me"
                    ? "bg-ink text-white"
                    : "bg-white text-ink shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
                }`}
              >
                <p className="whitespace-pre-line">{m.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-2">
          <input
            placeholder="Type a message…"
            className="flex-1 rounded-full bg-white px-4 py-3 text-sm outline-none shadow-sm"
          />
          <button className="grid h-11 w-11 place-items-center rounded-full bg-brand text-ink">
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </Screen>
  );
}
