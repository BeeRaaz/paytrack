import { create } from "zustand";
import {
  customers as seedCustomers,
  payments as seedPayments,
  plans as seedPlans,
  subscriptions as seedSubscriptions,
} from "@/lib/mock-data";
import type { Customer, Payment, Plan, Subscription } from "@/lib/types";

type Store = {
  plans: Plan[];
  customers: Customer[];
  subscriptions: Subscription[];
  payments: Payment[];
  changePlan: (subscriptionId: string, planId: string) => void;
  cancelSubscription: (id: string) => void;
  retryPayment: (paymentId: string) => void;
  createPlan: (plan: Plan) => void;
  updatePlan: (id: string, patch: Partial<Omit<Plan, "id">>) => void;
  togglePlanActive: (id: string) => void;
};

export const useStore = create<Store>((set) => ({
  // Copies so later edits do not mutate the mock-data exports.
  plans: seedPlans.slice(),
  customers: seedCustomers.slice(),
  subscriptions: seedSubscriptions.slice(),
  payments: seedPayments.slice(),

  changePlan: (subscriptionId, planId) =>
    set((state) => {
      // Skip unknown plans so a subscription never points at a missing price.
      if (!state.plans.some((plan) => plan.id === planId)) return state;
      return {
        subscriptions: state.subscriptions.map((subscription) =>
          subscription.id === subscriptionId
            ? { ...subscription, planId }
            : subscription,
        ),
      };
    }),

  cancelSubscription: (id) =>
    set((state) => ({
      subscriptions: state.subscriptions.map((subscription) =>
        subscription.id === id
          ? { ...subscription, status: "canceled" }
          : subscription,
      ),
    })),

  // Failed charges only. Pending, paid, and refunded payments stay as they are.
  // If it was the subscription's last failed payment, a past_due subscription becomes active.
  retryPayment: (paymentId) =>
    set((state) => {
      const target = state.payments.find((payment) => payment.id === paymentId);
      if (!target || target.status !== "failed") return state;

      const payments = state.payments.map((payment) =>
        payment.id === paymentId
          ? { ...payment, status: "paid" as const }
          : payment,
      );
      const stillFailing = payments.some(
        (payment) =>
          payment.subscriptionId === target.subscriptionId &&
          payment.status === "failed",
      );
      if (stillFailing) return { payments };

      return {
        payments,
        subscriptions: state.subscriptions.map((subscription) =>
          subscription.id === target.subscriptionId &&
          subscription.status === "past_due"
            ? { ...subscription, status: "active" as const }
            : subscription,
        ),
      };
    }),

  createPlan: (plan) =>
    set((state) => {
      if (state.plans.some((existing) => existing.id === plan.id)) return state;
      return { plans: [...state.plans, plan] };
    }),

  updatePlan: (id, patch) =>
    set((state) => ({
      plans: state.plans.map((plan) =>
        plan.id === id ? { ...plan, ...patch, id: plan.id } : plan,
      ),
    })),

  togglePlanActive: (id) =>
    set((state) => ({
      plans: state.plans.map((plan) =>
        plan.id === id ? { ...plan, active: !plan.active } : plan,
      ),
    })),
}));
