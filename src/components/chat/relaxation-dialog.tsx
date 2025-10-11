import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

interface RelaxationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectStressLevel: (level: "low" | "medium" | "high") => void;
}

export function RelaxationDialog({
  open,
  onOpenChange,
  onSelectStressLevel,
}: RelaxationDialogProps) {
  const levels: ("low" | "medium" | "high")[] = ["low", "medium", "high"];

  const handleSelect = (level: 'low' | 'medium' | 'high') => {
    onSelectStressLevel(level);
    onOpenChange(false);
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>How would you rate your stress level?</AlertDialogTitle>
          <AlertDialogDescription>
            This will help me tailor the relaxation tips for you.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="gap-2 sm:justify-center pt-4">
          {levels.map((level) => (
            <Button
              key={level}
              variant="outline"
              onClick={() => handleSelect(level)}
              className="capitalize w-full sm:w-auto"
            >
              {level}
            </Button>
          ))}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
