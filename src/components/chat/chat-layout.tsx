"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { BrainCircuit } from "lucide-react";

import { ChatMessages } from "./chat-messages";
import { ChatInput } from "./chat-input";
import { getAiResponse, getRelaxationTips } from "@/app/actions";
import type { Message } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { RelaxationDialog } from "./relaxation-dialog";

const formSchema = z.object({
  message: z.string().min(1, "Message cannot be empty."),
});

export function ChatLayout() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "0",
      role: "assistant",
      content:
        "Hello! I'm Zenith, your personal mental health companion. How are you feeling today?",
      mood: "neutral",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRelaxationDialogOpen, setRelaxationDialogOpen] = useState(false);
  const [selectedMoodForTips, setSelectedMoodForTips] = useState<string | null>(
    null
  );
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: "",
    },
  });

  const openRelaxationDialog = (mood: string) => {
    setSelectedMoodForTips(mood);
    setRelaxationDialogOpen(true);
  };

  const handleStressLevelSelect = async (level: "low" | "medium" | "high") => {
    setRelaxationDialogOpen(false);
    if (!selectedMoodForTips) return;

    const userMessageForTips: Message = {
      id: `user-tip-req-${Date.now()}`,
      role: "user",
      content: `I'm feeling ${level} stress. What can I do?`,
    };
    setMessages((prev) => [...prev, userMessageForTips]);
    setIsLoading(true);

    try {
      const tips = await getRelaxationTips(selectedMoodForTips, level);
      const tipsMessage: Message = {
        id: `relax-tip-${Date.now()}`,
        role: "assistant",
        content:
          "Here are some relaxation tips you might find helpful:\n\n" +
          tips.map((tip) => `• ${tip}`).join("\n"),
      };
      setMessages((prev) => [...prev, tipsMessage]);
    } catch (error) {
       toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: "There was a problem fetching relaxation tips. Please try again.",
      });
    } finally {
      setIsLoading(false);
      setSelectedMoodForTips(null);
    }
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    const userInput = values.message;
    const newUserMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: userInput,
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setIsLoading(true);
    form.reset();

    try {
      const { response, mood } = await getAiResponse(messages, userInput);
      const newAssistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: response,
        mood: mood,
      };
      setMessages((prev) => [...prev, newAssistantMessage]);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description:
          "There was a problem with the AI response. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex h-full max-h-[calc(100dvh-4rem)] w-full max-w-2xl flex-col rounded-xl border bg-background shadow-2xl">
      <div className="flex items-center gap-3 p-4 border-b bg-muted/50 rounded-t-xl">
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground">
          <BrainCircuit size={20} />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-foreground">
          Zenith Chat
        </h1>
      </div>

      <ChatMessages
        messages={messages}
        isLoading={isLoading}
        onRelaxationRequest={openRelaxationDialog}
      />

      <div className="p-4 border-t bg-muted/50 rounded-b-xl">
        <ChatInput form={form} onSubmit={onSubmit} isLoading={isLoading} />
      </div>

      <RelaxationDialog
        open={isRelaxationDialogOpen}
        onOpenChange={setRelaxationDialogOpen}
        onSelectStressLevel={handleStressLevelSelect}
      />
    </div>
  );
}
