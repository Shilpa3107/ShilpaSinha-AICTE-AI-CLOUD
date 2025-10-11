"use server";

import { moodBasedResponse } from "@/ai/flows/mood-based-response";
import { suggestRelaxationTips } from "@/ai/flows/tailored-relaxation-tips";
import type { Message } from "@/lib/types";

export async function getAiResponse(
  history: Message[],
  userInput: string
): Promise<{ response: string; mood: string }> {
  try {
    const result = await moodBasedResponse({ userInput });
    return {
      response: result.response,
      mood: result.mood,
    };
  } catch (error) {
    console.error("Error in getAiResponse:", error);
    return {
      response:
        "I'm sorry, I'm having a little trouble right now. Please try again in a moment.",
      mood: "neutral",
    };
  }
}

export async function getRelaxationTips(
  mood: string,
  stressLevel: string
): Promise<string[]> {
  try {
    const result = await suggestRelaxationTips({ mood, stressLevel });
    return result.relaxationTips;
  } catch (error) {
    console.error("Error in getRelaxationTips:", error);
    return [
      "I'm sorry, I couldn't fetch relaxation tips right now. Let's try again later.",
    ];
  }
}
