import type { Customer, Payment, Plan, Subscription } from "@/lib/types";

/** Billing snapshot date. Every payment falls in the 12 months ending on this day. */
export const AS_OF = "2026-12-16";
const WINDOW_START = "2025-12-16";

export const plans: Plan[] = [
  {
    id: "plan_starter",
    name: "Starter",
    price: 19,
    interval: "monthly",
    features: [
      "1 workspace",
      "3 members",
      "Email support",
      "30-day invoice history",
    ],
    active: true,
  },
  {
    id: "plan_pro",
    name: "Pro",
    price: 49,
    interval: "monthly",
    features: [
      "5 workspaces",
      "25 members",
      "Priority support",
      "Advanced reports",
      "Custom fields",
    ],
    active: true,
  },
  {
    id: "plan_pro_yearly",
    name: "Pro Annual",
    price: 470,
    interval: "yearly",
    features: [
      "5 workspaces",
      "25 members",
      "Priority support",
      "Advanced reports",
      "Custom fields",
      "2 months free",
    ],
    active: true,
  },
  {
    id: "plan_business",
    name: "Business",
    price: 149,
    interval: "monthly",
    features: [
      "Unlimited workspaces",
      "Unlimited members",
      "SSO",
      "Audit log",
      "Dedicated support",
      "99.9% uptime SLA",
    ],
    // Closed to new signups. Existing subscriptions still renew.
    active: false,
  },
];

export const customers: Customer[] = [
  {
    id: "cus_01",
    name: "Ava Patel",
    email: "ava.patel@northwind.io",
    billingAddress: "18 King St W, Toronto, ON M5H 1A1, Canada",
    paymentMethod: "Visa •••• 4242",
    createdAt: "2026-01-14",
  },
  {
    id: "cus_02",
    name: "Liam Chen",
    email: "liam.chen@harborlane.com",
    billingAddress: "500 Market St, San Francisco, CA 94105, USA",
    paymentMethod: "Mastercard •••• 5555",
    createdAt: "2026-03-12",
  },
  {
    id: "cus_03",
    name: "Sofia Alvarez",
    email: "sofia.alvarez@lumenstudio.co",
    billingAddress: "Calle de Alcalá 42, 28014 Madrid, Spain",
    paymentMethod: "Visa •••• 1881",
    createdAt: "2026-05-13",
  },
  {
    id: "cus_04",
    name: "Noah Williams",
    email: "noah.williams@brightpath.dev",
    billingAddress: "90 High Holborn, London WC1V 6LJ, UK",
    paymentMethod: "Visa •••• 0019",
    createdAt: "2026-06-19",
  },
  {
    id: "cus_05",
    name: "Maya Rahman",
    email: "maya.rahman@fieldnote.app",
    billingAddress: "12 Gulshan Ave, Dhaka 1212, Bangladesh",
    paymentMethod: "Mastercard •••• 8210",
    createdAt: "2026-02-14",
  },
  {
    id: "cus_06",
    name: "Ethan Brooks",
    email: "ethan.brooks@copperline.io",
    billingAddress: "200 Congress Ave, Austin, TX 78701, USA",
    paymentMethod: "Amex •••• 3782",
    createdAt: "2026-08-15",
  },
  {
    id: "cus_07",
    name: "Priya Shah",
    email: "priya.shah@orbitmail.co",
    billingAddress: "41 MG Road, Bengaluru 560001, India",
    paymentMethod: "Visa •••• 2424",
    createdAt: "2026-10-16",
  },
  {
    id: "cus_08",
    name: "Oliver Grant",
    email: "oliver.grant@westbridge.co",
    billingAddress: "77 Collins St, Melbourne VIC 3000, Australia",
    paymentMethod: "Visa •••• 5100",
    createdAt: "2026-04-06",
  },
  {
    id: "cus_09",
    name: "Hannah Kim",
    email: "hannah.kim@paperkite.kr",
    billingAddress: "23 Teheran-ro, Gangnam-gu, Seoul, South Korea",
    paymentMethod: "Mastercard •••• 4444",
    createdAt: "2026-09-02",
  },
  {
    id: "cus_10",
    name: "Lucas Ferreira",
    email: "lucas.ferreira@atalaia.com",
    billingAddress: "Av. Paulista 1000, São Paulo, SP 01310-100, Brazil",
    paymentMethod: "Visa •••• 9912",
    createdAt: "2026-12-09",
  },
  {
    id: "cus_11",
    name: "Emma Novak",
    email: "emma.novak@clearwater.eu",
    billingAddress: "Náměstí Republiky 7, 110 00 Prague, Czechia",
    paymentMethod: "Visa •••• 3184",
    createdAt: "2026-06-21",
  },
  {
    id: "cus_12",
    name: "Jonas Berg",
    email: "jonas.berg@fjordops.no",
    billingAddress: "Karl Johans gate 15, 0154 Oslo, Norway",
    paymentMethod: "Mastercard •••• 2720",
    createdAt: "2026-07-18",
  },
  {
    id: "cus_13",
    name: "Chloe Dubois",
    email: "chloe.dubois@ateliernord.fr",
    billingAddress: "14 Rue de Rivoli, 75004 Paris, France",
    paymentMethod: "Visa •••• 7721",
    createdAt: "2026-05-22",
  },
  {
    id: "cus_14",
    name: "Aaron Mitchell",
    email: "aaron.mitchell@redcedar.co",
    billingAddress: "800 Boylston St, Boston, MA 02199, USA",
    paymentMethod: "Bank account •••• 0091",
    createdAt: "2026-08-25",
  },
  {
    id: "cus_15",
    name: "Fatima Hassan",
    email: "fatima.hassan@qasrtech.ae",
    billingAddress: "Sheikh Zayed Rd, Dubai, United Arab Emirates",
    paymentMethod: "Visa •••• 1128",
    createdAt: "2026-05-03",
  },
  {
    id: "cus_16",
    name: "Leo Carter",
    email: "leo.carter@kindlinghq.com",
    billingAddress: "1 Queen St, Auckland 1010, New Zealand",
    paymentMethod: "Mastercard •••• 6011",
    createdAt: "2026-08-20",
  },
  {
    id: "cus_17",
    name: "Nina Kowalski",
    email: "nina.kowalski@balticgrid.pl",
    billingAddress: "ul. Marszałkowska 80, 00-517 Warsaw, Poland",
    paymentMethod: "Visa •••• 4040",
    createdAt: "2026-09-08",
  },
  {
    id: "cus_18",
    name: "Hugo Santos",
    email: "hugo.santos@riomail.pt",
    billingAddress: "Rua Augusta 120, 1100-053 Lisbon, Portugal",
    paymentMethod: "Visa •••• 6363",
    createdAt: "2026-06-14",
  },
  {
    id: "cus_19",
    name: "Grace Okonkwo",
    email: "grace.okonkwo@savannalabs.ng",
    billingAddress: "12 Adeola Odeku St, Victoria Island, Lagos, Nigeria",
    paymentMethod: "Mastercard •••• 7788",
    createdAt: "2026-07-11",
  },
  {
    id: "cus_20",
    name: "Ben Nakamura",
    email: "ben.nakamura@shinkansen.jp",
    billingAddress: "2-7-2 Marunouchi, Chiyoda-ku, Tokyo, Japan",
    paymentMethod: "Visa •••• 2222",
    createdAt: "2026-04-16",
  },
];

type SubscriptionSpec = {
  id: string;
  customerId: string;
  planId: string;
  status: Subscription["status"];
  startDate: string;
  /** Renewals on or after this date are not charged. Canceled subscriptions only. */
  cancelDate?: string;
};

/**
 * 20 customers, 30 subscriptions.
 * Ten customers keep a single subscription. Ten upgraded or returned, so each
 * has a canceled subscription plus a current one.
 */
const subscriptionSpecs: SubscriptionSpec[] = [
  {
    id: "sub_01",
    customerId: "cus_01",
    planId: "plan_pro",
    status: "active",
    startDate: "2026-01-14",
  },
  {
    id: "sub_02",
    customerId: "cus_02",
    planId: "plan_business",
    status: "active",
    startDate: "2026-03-12",
  },
  {
    id: "sub_03",
    customerId: "cus_03",
    planId: "plan_starter",
    status: "active",
    startDate: "2026-05-13",
  },
  {
    id: "sub_04",
    customerId: "cus_04",
    planId: "plan_pro",
    status: "active",
    startDate: "2026-06-19",
  },
  {
    id: "sub_05",
    customerId: "cus_05",
    planId: "plan_pro_yearly",
    status: "active",
    startDate: "2026-02-14",
  },
  {
    id: "sub_06",
    customerId: "cus_06",
    planId: "plan_business",
    status: "active",
    startDate: "2026-08-15",
  },
  {
    id: "sub_07",
    customerId: "cus_07",
    planId: "plan_starter",
    status: "active",
    startDate: "2026-10-16",
  },
  {
    id: "sub_08",
    customerId: "cus_08",
    planId: "plan_pro",
    status: "past_due",
    startDate: "2026-04-06",
  },
  {
    id: "sub_09",
    customerId: "cus_09",
    planId: "plan_starter",
    status: "past_due",
    startDate: "2026-09-02",
  },
  {
    id: "sub_10",
    customerId: "cus_10",
    planId: "plan_pro",
    status: "trialing",
    startDate: "2026-12-09",
  },

  {
    id: "sub_11",
    customerId: "cus_11",
    planId: "plan_starter",
    status: "canceled",
    startDate: "2026-06-21",
    cancelDate: "2026-09-21",
  },
  {
    id: "sub_12",
    customerId: "cus_11",
    planId: "plan_pro",
    status: "active",
    startDate: "2026-09-21",
  },
  {
    id: "sub_13",
    customerId: "cus_12",
    planId: "plan_starter",
    status: "canceled",
    startDate: "2026-07-18",
    cancelDate: "2026-10-18",
  },
  {
    id: "sub_14",
    customerId: "cus_12",
    planId: "plan_business",
    status: "active",
    startDate: "2026-10-18",
  },
  {
    id: "sub_15",
    customerId: "cus_13",
    planId: "plan_pro",
    status: "canceled",
    startDate: "2026-05-22",
    cancelDate: "2026-08-22",
  },
  {
    id: "sub_16",
    customerId: "cus_13",
    planId: "plan_pro_yearly",
    status: "active",
    startDate: "2026-08-22",
  },
  {
    id: "sub_17",
    customerId: "cus_14",
    planId: "plan_starter",
    status: "canceled",
    startDate: "2026-08-25",
    cancelDate: "2026-11-25",
  },
  {
    id: "sub_18",
    customerId: "cus_14",
    planId: "plan_pro",
    status: "trialing",
    startDate: "2026-12-05",
  },
  {
    id: "sub_19",
    customerId: "cus_15",
    planId: "plan_starter",
    status: "canceled",
    startDate: "2026-05-03",
    cancelDate: "2026-07-03",
  },
  {
    id: "sub_20",
    customerId: "cus_15",
    planId: "plan_pro",
    status: "past_due",
    startDate: "2026-07-03",
  },
  {
    id: "sub_21",
    customerId: "cus_16",
    planId: "plan_pro",
    status: "canceled",
    startDate: "2026-08-20",
    cancelDate: "2026-10-20",
  },
  {
    id: "sub_22",
    customerId: "cus_16",
    planId: "plan_business",
    status: "active",
    startDate: "2026-10-20",
  },
  {
    id: "sub_23",
    customerId: "cus_17",
    planId: "plan_starter",
    status: "canceled",
    startDate: "2026-09-08",
    cancelDate: "2026-10-08",
  },
  {
    id: "sub_24",
    customerId: "cus_17",
    planId: "plan_pro",
    status: "active",
    startDate: "2026-10-08",
  },
  {
    id: "sub_25",
    customerId: "cus_18",
    planId: "plan_starter",
    status: "canceled",
    startDate: "2026-06-14",
    cancelDate: "2026-08-14",
  },
  {
    id: "sub_26",
    customerId: "cus_18",
    planId: "plan_pro",
    status: "active",
    startDate: "2026-11-18",
  },
  {
    id: "sub_27",
    customerId: "cus_19",
    planId: "plan_starter",
    status: "canceled",
    startDate: "2026-07-11",
    cancelDate: "2026-08-11",
  },
  {
    id: "sub_28",
    customerId: "cus_19",
    planId: "plan_business",
    status: "active",
    startDate: "2026-11-04",
  },
  {
    id: "sub_29",
    customerId: "cus_20",
    planId: "plan_pro",
    status: "canceled",
    startDate: "2026-04-16",
    cancelDate: "2026-06-16",
  },
  {
    id: "sub_30",
    customerId: "cus_20",
    planId: "plan_starter",
    status: "trialing",
    startDate: "2026-12-12",
  },
];

/** Invoices that were collected and later refunded, keyed as subscriptionId:date. */
const REFUNDED = new Set([
  "sub_01:2026-03-14",
  "sub_02:2026-06-12",
  "sub_03:2026-07-13",
  "sub_08:2026-06-06",
  "sub_12:2026-09-21",
]);

const plansById = new Map(plans.map((plan) => [plan.id, plan]));

function addMonths(iso: string, months: number): string {
  const [year, month, day] = iso.split("-").map(Number);
  const shifted = new Date(Date.UTC(year, month - 1 + months, 1));
  const lastDay = new Date(
    Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth() + 1, 0),
  ).getUTCDate();
  shifted.setUTCDate(Math.min(day, lastDay));
  return shifted.toISOString().slice(0, 10);
}

function addDays(iso: string, days: number): string {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function billingDates(
  spec: SubscriptionSpec,
  interval: Plan["interval"],
): string[] {
  if (spec.status === "trialing") return [];

  const step = interval === "yearly" ? 12 : 1;
  const dates: string[] = [];

  for (
    let cursor = spec.startDate;
    cursor <= AS_OF;
    cursor = addMonths(cursor, step)
  ) {
    if (spec.cancelDate && cursor >= spec.cancelDate) break;
    if (cursor >= WINDOW_START) dates.push(cursor);
  }

  return dates;
}

function nextBillingDate(
  spec: SubscriptionSpec,
  interval: Plan["interval"],
  charged: string[],
): string {
  if (spec.status === "trialing") return addDays(spec.startDate, 14);
  if (spec.status === "canceled") return spec.cancelDate ?? spec.startDate;
  if (spec.status === "past_due")
    return charged[charged.length - 1] ?? spec.startDate;

  const step = interval === "yearly" ? 12 : 1;
  let cursor = spec.startDate;
  while (cursor <= AS_OF) cursor = addMonths(cursor, step);
  return cursor;
}

function paymentStatus(
  spec: SubscriptionSpec,
  date: string,
  dates: string[],
): Payment["status"] {
  if (REFUNDED.has(`${spec.id}:${date}`)) return "refunded";

  const latest = dates[dates.length - 1];
  const previous = dates[dates.length - 2];
  if (spec.status === "past_due" && (date === latest || date === previous))
    return "failed";

  // The closing charge of this canceled subscription never cleared.
  if (spec.id === "sub_21" && date === latest) return "failed";

  if (spec.status === "active" && date >= "2026-12-12") return "pending";
  return "paid";
}

const built = subscriptionSpecs.map((spec) => {
  const plan = plansById.get(spec.planId);
  if (!plan) throw new Error(`Unknown plan ${spec.planId}`);

  const dates = billingDates(spec, plan.interval);
  return {
    subscription: {
      id: spec.id,
      customerId: spec.customerId,
      planId: spec.planId,
      status: spec.status,
      startDate: spec.startDate,
      nextBillingDate: nextBillingDate(spec, plan.interval, dates),
    } satisfies Subscription,
    payments: dates.map((date) => ({
      subscriptionId: spec.id,
      customerId: spec.customerId,
      amount: plan.price,
      status: paymentStatus(spec, date, dates),
      date,
    })),
  };
});

export const subscriptions: Subscription[] = built.map(
  (entry) => entry.subscription,
);

export const payments: Payment[] = built
  .flatMap((entry) => entry.payments)
  .sort(
    (a, b) =>
      a.date.localeCompare(b.date) ||
      a.subscriptionId.localeCompare(b.subscriptionId),
  )
  .map((payment, index) => ({
    id: `pay_${String(index + 1).padStart(3, "0")}`,
    ...payment,
  }));
