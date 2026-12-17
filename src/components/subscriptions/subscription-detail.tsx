"use client";

import { useState } from "react";
import Link from "next/link";
import { RiArrowLeftLine, RiRepeatLine } from "@remixicon/react";

import { DataTable, type Column } from "@/components/data-table";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { CancelSubscriptionDialog } from "@/components/subscriptions/cancel-subscription-dialog";
import { ChangePlanDialog } from "@/components/subscriptions/change-plan-dialog";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate, formatMoney, intervalLabel } from "@/lib/format";
import type { Payment } from "@/lib/types";
import {
  getMonthlyAmount,
  getPaymentsBySubscription,
  sortPaymentsByDate,
} from "@/store/selectors";
import { useStore } from "@/store/useStore";

function BackLink() {
  return (
    <Link
      href="/subscriptions"
      className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
    >
      <RiArrowLeftLine className="size-4" />
      Back to subscriptions
    </Link>
  );
}

export function SubscriptionDetail({ id }: { id: string }) {
  const subscription = useStore((state) =>
    state.subscriptions.find((s) => s.id === id),
  );
  const customers = useStore((state) => state.customers);
  const plans = useStore((state) => state.plans);
  const payments = useStore((state) => state.payments);
  const changePlan = useStore((state) => state.changePlan);
  const cancelSubscription = useStore((state) => state.cancelSubscription);
  const retryPayment = useStore((state) => state.retryPayment);

  const [changeOpen, setChangeOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);

  if (!subscription) {
    return (
      <div className="flex flex-col gap-6">
        <BackLink />
        <EmptyState
          icon={<RiRepeatLine />}
          title="Subscription not found"
          description="This subscription does not exist or was removed."
          action={
            <Button variant="outline" asChild>
              <Link href="/subscriptions">View all subscriptions</Link>
            </Button>
          }
        />
      </div>
    );
  }

  const customer = customers.find((c) => c.id === subscription.customerId);
  const plan = plans.find((p) => p.id === subscription.planId);
  const customerName = customer?.name ?? "Unknown customer";
  const canceled = subscription.status === "canceled";

  const history = sortPaymentsByDate(getPaymentsBySubscription(payments, id));

  const columns: Column<Payment>[] = [
    { key: "date", header: "Date", cell: (row) => formatDate(row.date) },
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
      <PageHeader
        title={customerName}
        description={plan ? `${plan.name} subscription` : undefined}
        actions={
          <>
            <StatusBadge status={subscription.status} />
            <Button variant="outline" disabled={canceled} onClick={() => setChangeOpen(true)}>
              Change plan
            </Button>
            <Button variant="destructive" disabled={canceled} onClick={() => setCancelOpen(true)}>
              Cancel subscription
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle role="heading" aria-level={2}>Customer</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-1">
            {customer ? (
              <Link href={`/customers/${customer.id}`} className="font-medium hover:underline">
                {customer.name}
              </Link>
            ) : (
              <span className="font-medium">Unknown customer</span>
            )}
            <span className="text-muted-foreground">{customer?.email ?? "-"}</span>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle role="heading" aria-level={2}>Plan</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {plan ? (
              <>
                <div>
                  <span className="font-medium">{plan.name}</span>{" "}
                  <span className="text-muted-foreground">
                    {formatMoney(plan.price)}
                    {intervalLabel(plan.interval)}
                  </span>
                </div>
                <ul className="list-disc pl-5 text-muted-foreground">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </>
            ) : (
              <span className="text-muted-foreground">Unknown plan</span>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle role="heading" aria-level={2}>Billing</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
              <dt className="text-muted-foreground">Start</dt>
              <dd className="text-right">{formatDate(subscription.startDate)}</dd>
              <dt className="text-muted-foreground">Next billing</dt>
              {/* Canceled subscriptions will not bill again. */}
              <dd className="text-right">
                {canceled ? "-" : formatDate(subscription.nextBillingDate)}
              </dd>
              <dt className="text-muted-foreground">Monthly value</dt>
              <dd className="text-right">
                {plan && !canceled ? formatMoney(getMonthlyAmount(plan)) : "-"}
              </dd>
            </dl>
          </CardContent>
        </Card>
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="text-base font-medium">Payment history</h2>
        {history.length === 0 ? (
          <EmptyState title="No payments yet" description="Payments will appear here once billed." />
        ) : (
          <DataTable columns={columns} rows={history} getRowId={(row) => row.id} />
        )}
      </section>

      <ChangePlanDialog
        open={changeOpen}
        onOpenChange={setChangeOpen}
        plans={plans}
        currentPlanId={subscription.planId}
        onConfirm={(planId) => changePlan(subscription.id, planId)}
      />
      <CancelSubscriptionDialog
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        customerName={customerName}
        onConfirm={() => cancelSubscription(subscription.id)}
      />
    </div>
  );
}
