import { Card } from "@/components/common/ui/card";
import { typography } from "@/config/typography";

type PlaceholderPanelProps = {
  title: string;
  description: string;
};

export function PlaceholderPanel({ title, description }: PlaceholderPanelProps) {
  return (
    <Card>
      <h2 className={typography.h3}>{title}</h2>
      <p className="mt-2 max-w-2xl text-sm text-muted">{description}</p>
    </Card>
  );
}
