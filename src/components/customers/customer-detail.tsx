"use client";

import Link from "next/link";
import { RiArrowLeftLine, RiGroupLine } from "@remixicon/react";

import { DataTable, type Column } from "@/components/data-table";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate, formatMoney, intervalLabel } from "@/lib/format";
import type { Payment } from "@/lib/types";
import {
  getPaymentsByCustomer,
  getSubscriptionRows,
  getTotalPaid,
  sortPaymentsByDate,
  type SubscriptionRow,
} from "@/store/selectors";
import { useStore } from "@/store/useStore";

function BackLink() {
  return (
    <Link
      href="/customers"
      className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
    >
      <RiArrowLeftLine className="size-4" />
      Back to customers
    </Link>
  );
}

export function CustomerDetail({ id }: { id: string }) {
  const customers = useStore((state) => state.customers);
  const subscriptions = useStore((state) => state.subscriptions);
  const plans = useStore((state) => state.plans);
  const payments = useStore((state) => state.payments);
  const retryPayment = useStore((state) => state.retryPayment);

  const customer = customers.find((c) => c.id === id);

  if (!customer) {
    return (
      <div className="flex flex-col gap-6">
        <BackLink />
        <EmptyState
          icon={<RiGroupLine />}
          title="Customer not found"
          description="This customer does not exist or was removed."
          action={
            <Button variant="outline" asChild>
              <Link href="/customers">View all customers</Link>
            </Button>
          }
        />
      </div>
    );
  }

  const customerPayments = getPaymentsByCustomer(payments, id);
  const history = sortPaymentsByDate(customerPayments);
  const subscriptionRows = getSubscriptionRows(
    subscriptions.filter((s) => s.customerId === id),
    customers,
    plans,
  );
  const activeCount = subscriptionRows.filter((s) => s.status === "active").length;
  const failedCount = customerPayments.filter((p) => p.status === "failed").length;

  // Plan name for each payment, via its subscription.
  const planNameBySubscription = new Map(
    subscriptionRows.map((s) => [s.id, s.plan?.name]),
  );

  const subscriptionColumns: Column<SubscriptionRow>[] = [
    {
      key: "plan",
      header: "Plan",
      cell: (row) => (
        <Link href={`/subscriptions/${row.id}`} className="font-medium hover:underline">
          {row.plan?.name ?? "Unknown plan"}
        </Link>
      ),
    },
    {
      key: "price",
      header: "Price",
      cell: (row) =>
        row.plan ? `${formatMoney(row.plan.price)}${intervalLabel(row.plan.interval)}` : "-",
    },
    { key: "status", header: "Status", cell: (row) => <StatusBadge status={row.status} /> },
    { key: "start", header: "Started", cell: (row) => formatDate(row.startDate) },
    {
      key: "next",
      header: "Next billing",
      // Canceled subscriptions will not bill again.
      cell: (row) => (row.status === "canceled" ? "-" : formatDate(row.nextBillingDate)),
    },
  ];

  const paymentColumns: Column<Payment>[] = [
    { key: "date", header: "Date", cell: (row) => formatDate(row.date) },
    {
      key: "plan",
      header: "Plan",
      cell: (row) => planNameBySubscription.get(row.subscriptionId) ?? "Unknown plan",
    },
    {
      key: "amount",
      header: "Amount",
      align: "right",
      cell: (row) => formatMoney(row.amount),
    },
    { key: "status", header: "Status", cell: (row) => <StatusBadge status={row.status} /> },
    {
      key: "actions",
      header: <span className="sr-only">Actions</span>,
      align: "right",
      cell: (row) =>
        row.status === "failed" ? (
          <Button
            size="sm"
            variant="outline"
            onClick={() => retryPayment(row.id)}
            aria-label={`Retry payment of ${formatMoney(row.amount)} from ${formatDate(row.date)}`}
          >
            Retry payment
          </Button>
        ) : null,
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <BackLink />
      <PageHeader title={customer.name} description={customer.email} />

      <Card>
        <CardHeader>
          <CardTitle role="heading" aria-level={2}>Billing profile</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Email</dt>
              <dd>{customer.email}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Payment method</dt>
              <dd>{customer.paymentMethod}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Billing address</dt>
              <dd>{customer.billingAddress}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Customer since</dt>
              <dd>{formatDate(customer.createdAt)}</dd>
            </div>
          </dl>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Total paid" value={formatMoney(getTotalPaid(customerPayments))} />
        <StatCard label="Active subscriptions" value={activeCount} />
        <StatCard label="Failed payments" value={failedCount} />
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="text-base font-medium">Subscriptions</h2>
        {subscriptionRows.length === 0 ? (
          <EmptyState title="No subscriptions" description="This customer has not subscribed to a plan." />
        ) : (
          <DataTable
            columns={subscriptionColumns}
            rows={subscriptionRows}
            getRowId={(row) => row.id}
          />
        )}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-base font-medium">Payment history</h2>
        {history.length === 0 ? (
          <EmptyState title="No payments yet" description="Payments will appear here once billed." />
        ) : (
          <DataTable columns={paymentColumns} rows={history} getRowId={(row) => row.id} />
        )}
      </section>
    </div>
  );
}
