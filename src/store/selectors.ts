import type { Customer, Payment, Plan, Subscription } from "@/lib/types";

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

export type SubscriptionRow = Subscription & {
  customer: Customer | undefined;
  plan: Plan | undefined;
};

export type PaymentRow = Payment & {
  customer: Customer | undefined;
  plan: Plan | undefined;
};

/** Subscriptions joined with their customer and plan. */
export function getSubscriptionRows(
  subscriptions: Subscription[],
  customers: Customer[],
  plans: Plan[],
): SubscriptionRow[] {
  const customersById = new Map(customers.map((c) => [c.id, c]));
  const plansById = new Map(plans.map((p) => [p.id, p]));
  return subscriptions.map((subscription) => ({
    ...subscription,
    customer: customersById.get(subscription.customerId),
    plan: plansById.get(subscription.planId),
  }));
}

/** Payments joined with their customer and the plan of their subscription. */
export function getPaymentRows(
  payments: Payment[],
  customers: Customer[],
  subscriptions: Subscription[],
  plans: Plan[],
): PaymentRow[] {
  const customersById = new Map(customers.map((c) => [c.id, c]));
  const plansById = new Map(plans.map((p) => [p.id, p]));
  const subscriptionsById = new Map(subscriptions.map((s) => [s.id, s]));
  return payments.map((payment) => {
    const subscription = subscriptionsById.get(payment.subscriptionId);
    return {
      ...payment,
      customer: customersById.get(payment.customerId),
      plan: subscription ? plansById.get(subscription.planId) : undefined,
    };
  });
}

/** Plan price per month. Yearly prices are divided by 12. */
export function getMonthlyAmount(plan: Plan): number {
  return plan.interval === "yearly" ? plan.price / 12 : plan.price;
}

/** Sum of paid payments only. */
export function getTotalPaid(payments: Payment[]): number {
  return payments.reduce(
    (total, payment) =>
      payment.status === "paid" ? total + payment.amount : total,
    0,
  );
}

/** Subscribers per plan id. Canceled subscriptions are not counted. */
export function getSubscriberCounts(
  subscriptions: Subscription[],
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const subscription of subscriptions) {
    if (subscription.status === "canceled") continue;
    counts[subscription.planId] = (counts[subscription.planId] ?? 0) + 1;
  }
  return counts;
}

/** Newest first. Returns a copy. */
export function sortPaymentsByDate<T extends Payment>(payments: T[]): T[] {
  return [...payments].sort((a, b) => b.date.localeCompare(a.date));
}

/** Failed payments dated within the `days` days up to and including `asOf` (YYYY-MM-DD). */
export function getFailedPaymentsSince(
  payments: Payment[],
  asOf: string,
  days: number,
): Payment[] {
  // UTC math on the date parts, so time zones cannot shift the cutoff.
  const [year, month, day] = asOf.split("-").map(Number);
  const cutoff = new Date(Date.UTC(year, month - 1, day - days))
    .toISOString()
    .slice(0, 10);
  return payments.filter(
    (payment) =>
      payment.status === "failed" &&
      payment.date > cutoff &&
      payment.date <= asOf,
  );
}
