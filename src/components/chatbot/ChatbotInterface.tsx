"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { aiHealthChatbot } from "@/ai/flows/ai-health-chatbot";
import { Send, Loader2, Sparkles, User } from "lucide-react";
import { cn } from "@/lib/utils";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export function ChatbotInterface() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hello! I'm Aura Assistant. How can I help you with your health information today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo(0, scrollRef.current.scrollHeight);
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);

    try {
      const response = await aiHealthChatbot({ query: userMessage });
      setMessages(prev => [...prev, { role: "assistant", content: response.response }]);
    } catch (error) {
      console.error("Chat error", error);
      setMessages(prev => [...prev, { role: "assistant", content: "I'm sorry, I'm having trouble processing your request right now. Please try again later." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ScrollArea className="flex-1 p-4" viewportRef={scrollRef}>
        <div className="space-y-4">
          {messages.map((m, i) => (
            <div
              key={i}
              className={cn(
                "flex gap-3",
                m.role === "user" ? "flex-row-reverse" : "flex-row"
              )}
            >
              <Avatar className={cn(
                "h-8 w-8 mt-1",
                m.role === "assistant" ? "bg-primary text-primary-foreground" : "bg-muted"
              )}>
                {m.role === "assistant" ? <Sparkles size={14} /> : <User size={14} />}
                <AvatarFallback>{m.role === "assistant" ? "A" : "U"}</AvatarFallback>
              </Avatar>
              <div
                className={cn(
                  "max-w-[80%] rounded-2xl p-3 text-sm shadow-sm",
                  m.role === "user" 
                    ? "bg-primary text-primary-foreground rounded-tr-none" 
                    : "bg-secondary/50 text-foreground border border-secondary rounded-tl-none"
                )}
              >
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-3">
              <Avatar className="h-8 w-8 bg-primary text-primary-foreground">
                <Sparkles size={14} className="animate-pulse" />
              </Avatar>
              <div className="bg-secondary/50 border border-secondary rounded-2xl rounded-tl-none p-3 shadow-sm">
                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="p-4 border-t bg-muted/30">
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <Input
            placeholder="Type your health question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            className="focus-visible:ring-accent bg-background"
          />
          <Button type="submit" size="icon" disabled={loading || !input.trim()} className="bg-accent hover:bg-accent/90 shrink-0">
            <Send size={18} />
          </Button>
        </form>
        <p className="text-[10px] text-center text-muted-foreground mt-2 uppercase tracking-widest font-medium">
          Powered by AI • Consult a professional for medical advice
        </p>
      </div>
    </>
  );
}