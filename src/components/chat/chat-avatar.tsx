import { Bot, User, Smile, Frown, Angry, Meh, HeartPulse } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface ChatAvatarProps {
  role: "user" | "assistant";
  mood?: string;
}

const MoodIcon = ({ mood }: { mood?: string }) => {
  const className = "h-5 w-5";
  switch (mood) {
    case "happy":
      return <Smile className={className} />;
    case "sad":
      return <Frown className={className} />;
    case "angry":
      return <Angry className={className} />;
    case "anxious":
      return <HeartPulse className={className} />;
    case "neutral":
      return <Meh className={className} />;
    default:
      return <Bot className={className} />;
  }
};

export function ChatAvatar({ role, mood }: ChatAvatarProps) {
  if (role === "user") {
    return (
      <Avatar className="w-8 h-8">
        <AvatarFallback className="bg-secondary text-secondary-foreground">
          <User className="w-4 h-4" />
        </AvatarFallback>
      </Avatar>
    );
  }

  return (
    <Avatar className="w-8 h-8">
      <AvatarFallback className="bg-primary text-primary-foreground">
        <MoodIcon mood={mood} />
      </AvatarFallback>
    </Avatar>
  );
}
