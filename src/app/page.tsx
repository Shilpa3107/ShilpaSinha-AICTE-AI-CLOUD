"use client";

import { ChatLayout } from "@/components/chat/chat-layout";

export default function Home() {
  return (
    <main className="flex h-[100dvh] flex-col items-center justify-center bg-muted/50">
      <ChatLayout />
    </main>
  );
}
