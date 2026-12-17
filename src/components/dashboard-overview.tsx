"use client";

import { StatusBadge, type Status } from "@/components/status-badge";
import { StatCard } from "@/components/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCountsByStatus, getMRR } from "@/store/selectors";
import { useStore } from "@/store/useStore";
import type { Payment, Subscription } from "@/lib/types";

const subscriptionStatuses: Subscription["status"][] = [
  "active",
  "trialing",
  "past_due",
  "canceled",
];

const paymentStatuses: Payment["status"][] = [
  "paid",
  "pending",
  "failed",
  "refunded",
];

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function DashboardOverview() {
  const plans = useStore((state) => state.plans);
  const subscriptions = useStore((state) => state.subscriptions);
  const customers = useStore((state) => state.customers);
  const payments = useStore((state) => state.payments);

  const subscriptionCounts = getCountsByStatus(subscriptions);
  const paymentCounts = countByStatus(payments);
  const failedPayments = paymentCounts.failed;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Monthly revenue"
          value={currency.format(getMRR(subscriptions, plans))}
          hint="Active subscriptions"
        />
        <StatCard
          label="Active subscriptions"
          value={subscriptionCounts.active}
          hint={`${subscriptionCounts.trialing} trialing`}
        />
        <StatCard label="Customers" value={customers.length} />
        <StatCard
          label="Failed payments"
          value={failedPayments}
          hint="Charges that did not go through"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <StatusList
          title="Subscriptions"
          rows={subscriptionStatuses.map((status) => ({
            status,
            count: subscriptionCounts[status],
          }))}
        />
        <StatusList
          title="Payments"
          rows={paymentStatuses.map((status) => ({
            status,
            count: paymentCounts[status],
          }))}
        />
      </div>
    </div>
  );
}

function StatusList({
  title,
  rows,
}: {
  title: string;
  rows: { status: Status; count: number }[];
}) {
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {rows.map((row) => (
          <div key={row.status} className="flex items-center justify-between gap-3">
            <StatusBadge status={row.status} />
            <span className="text-sm tabular-nums text-muted-foreground">{row.count}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function countByStatus(payments: Payment[]): Record<Payment["status"], number> {
  const counts: Record<Payment["status"], number> = {
    paid: 0,
    pending: 0,
    failed: 0,
    refunded: 0,
  };

  for (const payment of payments) {
    counts[payment.status] += 1;
  }

  return counts;
}
