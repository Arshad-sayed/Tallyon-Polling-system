import { AnimateCount } from "@/components/unlumen-ui/animate-count";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export interface StatCardProps {
  title: string;
  value: number;
}

function StatCard({ title, value }: StatCardProps) {
  return (
    <Card className="h-full min-h-[104px] justify-between gap-3 py-2.5 shadow-[0_3px_6px_-4px_rgba(15,23,42,0.16)] sm:min-h-[112px] sm:py-3 dark:shadow-[0_3px_6px_-4px_rgba(0,0,0,0.5)]">
      <CardHeader className="gap-1.5">
        <CardDescription className="text-center text-sm font-medium text-muted-foreground">
          {title}
        </CardDescription>
        <CardTitle className="flex items-center justify-center font-heading text-3xl leading-none font-semibold tracking-tight text-foreground tabular-nums">
          <AnimateCount className="w-fit font-heading text-3xl leading-none font-semibold tracking-tight text-foreground tabular-nums">
            {value}
          </AnimateCount>
        </CardTitle>
      </CardHeader>
    </Card>
  );
}

export default StatCard;
