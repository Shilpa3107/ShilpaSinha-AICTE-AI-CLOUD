import React, { useEffect, useRef } from "react";
import type { Message } from "@/lib/types";
import { ChatAvatar } from "./chat-avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";
import { Skeleton } from "../ui/skeleton";

interface ChatMessagesProps {
  messages: Message[];
  isLoading: boolean;
  onRelaxationRequest: (mood: string) => void;
}

export function ChatMessages({
  messages,
  isLoading,
  onRelaxationRequest,
}: ChatMessagesProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const renderRelaxationButton = (message: Message) => {
    const showButton =
      message.mood && ["anxious", "sad", "angry", "stressed"].includes(message.mood);
    if (showButton && !isLoading) {
      return (
        <Button
          variant="outline"
          size="sm"
          className="mt-4 bg-card hover:bg-card/80"
          onClick={() => onRelaxationRequest(message.mood!)}
        >
          <Sparkles className="mr-2 h-4 w-4" />
          Get Relaxation Tips
        </Button>
      );
    }
    return null;
  };

  return (
    <div ref={scrollAreaRef} className="flex-1 overflow-y-auto p-6 space-y-6">
      {messages.map((message) => (
        <div
          key={message.id}
          className={cn(
            "flex items-start gap-3 animate-in fade-in zoom-in-95",
            message.role === "user" ? "justify-end" : "justify-start"
          )}
        >
          {message.role === "assistant" && (
            <ChatAvatar role="assistant" mood={message.mood} />
          )}
          <div
            className={cn(
              "max-w-[75%] rounded-xl px-4 py-3 shadow-sm",
              message.role === "user"
                ? "bg-primary text-primary-foreground"
                : "bg-accent text-accent-foreground"
            )}
          >
            <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
            {message.role === "assistant" && renderRelaxationButton(message)}
          </div>
          {message.role === "user" && <ChatAvatar role="user" />}
        </div>
      ))}
      {isLoading && (
        <div className="flex items-start gap-3 justify-start animate-in fade-in zoom-in-95">
          <ChatAvatar role="assistant" />
          <div
            className={cn(
              "flex flex-col gap-2 rounded-xl px-4 py-3 shadow-sm bg-accent"
            )}
          >
            <Skeleton className="h-4 w-48 bg-accent-foreground/10" />
            <Skeleton className="h-4 w-32 bg-accent-foreground/10" />
          </div>
        </div>
      )}
    </div>
  );
}
