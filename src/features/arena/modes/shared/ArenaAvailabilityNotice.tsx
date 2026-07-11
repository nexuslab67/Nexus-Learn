import { Card } from "@/src/components/ui/Card";

export function ArenaAvailabilityNotice({ message }: { message?: string }) {
  if (!message) return null;

  return (
    <Card className="border-tertiary/35 bg-tertiary-container/20">
      <p className="text-sm font-semibold text-on-tertiary-container">{message}</p>
    </Card>
  );
}
