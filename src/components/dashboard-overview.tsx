"use client";

import Link from "next/link";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { DataTable, type Column } from "@/components/data-table";
import { EmptyState } from "@/components/empty-state";
import { StatusBadge, type Status } from "@/components/status-badge";
import { StatCard } from "@/components/stat-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { formatDate, formatMoney, formatMoneyRounded } from "@/lib/format";
import { AS_OF } from "@/lib/mock-data";
import {
  getCountsByStatus,
  getFailedPaymentsSince,
  getMRR,
  getPaymentRows,
  getRevenueByMonth,
  sortPaymentsByDate,
  type PaymentRow,
} from "@/store/selectors";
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

const chartConfig = {
  revenue: { label: "Revenue", color: "var(--chart-3)" },
} satisfies ChartConfig;

const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** "2026-12" -> "Dec 26". Built from the parts so time zones cannot shift it. */
function monthLabel(month: string): string {
  const [year, m] = month.split("-");
  return `${MONTH_NAMES[Number(m) - 1]} ${year.slice(2)}`;
}

const recentColumns: Column<PaymentRow>[] = [
  { key: "date", header: "Date", cell: (row) => formatDate(row.date) },
  {
    key: "customer",
    header: "Customer",
    cell: (row) =>
      row.customer ? (
        <Link href={`/customers/${row.customer.id}`} className="font-medium hover:underline">
          {row.customer.name}
        </Link>
      ) : (
        "Unknown customer"
      ),
  },
  { key: "plan", header: "Plan", cell: (row) => row.plan?.name ?? "Unknown plan" },
  { key: "amount", header: "Amount", align: "right", cell: (row) => formatMoney(row.amount) },
  { key: "status", header: "Status", cell: (row) => <StatusBadge status={row.status} /> },
];

export function DashboardOverview() {
  const plans = useStore((state) => state.plans);
  const subscriptions = useStore((state) => state.subscriptions);
  const customers = useStore((state) => state.customers);
  const payments = useStore((state) => state.payments);

  const subscriptionCounts = getCountsByStatus(subscriptions);
  const paymentCounts = countByStatus(payments);
  const failedLast30 = getFailedPaymentsSince(payments, AS_OF, 30).length;
  const revenueByMonth = getRevenueByMonth(payments).map((point) => ({
    ...point,
    label: monthLabel(point.month),
  }));
  const recentRows = sortPaymentsByDate(
    getPaymentRows(payments, customers, subscriptions, plans),
  ).slice(0, 8);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Monthly revenue"
          value={formatMoneyRounded(getMRR(subscriptions, plans))}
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
          value={failedLast30}
          hint="Failures in the last 30 days"
        />
      </div>

      <Card size="sm">
        <CardHeader>
          <CardTitle role="heading" aria-level={2}>Revenue by month</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-64 w-full">
            <BarChart data={revenueByMonth} accessibilityLayer>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis
                width={56}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value: number) => formatMoneyRounded(value)}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    formatter={(value) => formatMoney(Number(value))}
                  />
                }
              />
              <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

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

      <Card size="sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle role="heading" aria-level={2}>Recent payments</CardTitle>
          <Button variant="outline" size="sm" asChild>
            <Link href="/payments">View all payments</Link>
          </Button>
        </CardHeader>
        <CardContent>
          {recentRows.length === 0 ? (
            <EmptyState title="No payments yet" description="Payments will appear here once billed." />
          ) : (
            <DataTable columns={recentColumns} rows={recentRows} getRowId={(row) => row.id} />
          )}
        </CardContent>
      </Card>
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
        <CardTitle role="heading" aria-level={2}>{title}</CardTitle>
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
