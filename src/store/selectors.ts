import type { Payment, Plan, Subscription } from "@/lib/types";

/** MRR from active subscriptions. Yearly prices are divided by 12. */
export function getMRR(subscriptions: Subscription[], plans: Plan[]): number {
  const plansById = new Map(plans.map((plan) => [plan.id, plan]));

  return subscriptions.reduce((total, subscription) => {
    if (subscription.status !== "active") return total;
    const plan = plansById.get(subscription.planId);
    if (!plan) return total;
    const monthly = plan.interval === "yearly" ? plan.price / 12 : plan.price;
    return total + monthly;
  }, 0);
}

/** Subscription counts for every status, including zeros. */
export function getCountsByStatus(
  subscriptions: Subscription[],
): Record<Subscription["status"], number> {
  const counts: Record<Subscription["status"], number> = {
    active: 0,
    trialing: 0,
    past_due: 0,
    canceled: 0,
  };

  for (const subscription of subscriptions) {
    counts[subscription.status] += 1;
  }

  return counts;
}

/** Paid totals by calendar month (YYYY-MM), oldest first. */
export function getRevenueByMonth(
  payments: Payment[],
): { month: string; revenue: number }[] {
  const totals = new Map<string, number>();

  for (const payment of payments) {
    if (payment.status !== "paid") continue;
    const month = payment.date.slice(0, 7);
    totals.set(month, (totals.get(month) ?? 0) + payment.amount);
  }

  return [...totals.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, revenue]) => ({ month, revenue }));
}

export function getPaymentsBySubscription(
  payments: Payment[],
  subscriptionId: string,
): Payment[] {
  return payments.filter(
    (payment) => payment.subscriptionId === subscriptionId,
  );
}

export function getPaymentsByCustomer(
  payments: Payment[],
  customerId: string,
): Payment[] {
  return payments.filter((payment) => payment.customerId === customerId);
}
