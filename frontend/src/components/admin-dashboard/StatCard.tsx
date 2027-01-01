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
  compact?: boolean;
}

function StatCard({ title, value, compact = false }: StatCardProps) {
  return (
    <Card
      className={
        compact
          ? "h-full min-h-0 justify-center gap-0 py-1.5 [--card-spacing:--spacing(2)] shadow-[0_3px_6px_-4px_rgba(15,23,42,0.16)] md:h-[42px] md:w-[180px] md:shrink-0 md:py-0 dark:shadow-[0_3px_6px_-4px_rgba(0,0,0,0.5)]"
          : "h-full min-h-[104px] justify-between gap-3 py-2.5 shadow-[0_3px_6px_-4px_rgba(15,23,42,0.16)] sm:min-h-[112px] sm:py-3 dark:shadow-[0_3px_6px_-4px_rgba(0,0,0,0.5)]"
      }
    >
      <CardHeader
        className={
          compact
            ? "flex flex-col items-center justify-center gap-0.5 md:flex-row md:gap-1.5 md:whitespace-nowrap"
            : "gap-1.5"
        }
      >
        <CardDescription className="text-center text-sm font-medium text-muted-foreground md:whitespace-nowrap">
          {title}
        </CardDescription>
        <CardTitle className="flex items-center justify-center font-heading text-3xl leading-none font-semibold tracking-tight text-foreground tabular-nums md:whitespace-nowrap">
          <AnimateCount className="w-fit font-heading text-3xl leading-none font-semibold tracking-tight text-foreground tabular-nums">
            {value}
          </AnimateCount>
        </CardTitle>
      </CardHeader>
    </Card>
  );
}

export default StatCard;
