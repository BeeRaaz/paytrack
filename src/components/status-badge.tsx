import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Payment, Subscription } from "@/lib/types";

export type Status = Subscription["status"] | Payment["status"];

const statusStyles: Record<Status, string> = {
  active: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  paid: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  trialing: "bg-blue-500/15 text-blue-700 dark:text-blue-300",
  past_due: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
  pending: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
  failed: "bg-red-500/15 text-red-700 dark:text-red-300",
  canceled: "bg-red-500/15 text-red-700 dark:text-red-300",
  refunded: "bg-zinc-500/15 text-zinc-600 dark:text-zinc-300",
};

const statusLabels: Record<Status, string> = {
  active: "Active",
  paid: "Paid",
  trialing: "Trialing",
  past_due: "Past due",
  pending: "Pending",
  failed: "Failed",
  canceled: "Canceled",
  refunded: "Refunded",
};

export function StatusBadge({
  status,
  className,
}: {
  status: Status;
  className?: string;
}) {
  return (
    <Badge variant="secondary" className={cn(statusStyles[status], className)}>
      {statusLabels[status]}
    </Badge>
  );
}
