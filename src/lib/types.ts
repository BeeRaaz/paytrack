export type Plan = {
  id: string;
  name: string;
  price: number;
  interval: "monthly" | "yearly";
  features: string[];
  active: boolean;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  billingAddress: string;
  paymentMethod: string;
  createdAt: string;
};

export type Subscription = {
  id: string;
  customerId: string;
  planId: string;
  status: "active" | "trialing" | "past_due" | "canceled";
  startDate: string;
  nextBillingDate: string;
};

export type Payment = {
  id: string;
  subscriptionId: string;
  customerId: string;
  amount: number;
  status: "paid" | "pending" | "failed" | "refunded";
  date: string;
};
