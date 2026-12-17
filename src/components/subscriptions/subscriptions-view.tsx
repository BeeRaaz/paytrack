"use client";

import { useRouter } from "next/navigation";
import { RiRepeatLine } from "@remixicon/react";

import { DataTable, type Column } from "@/components/data-table";
import { EmptyState } from "@/components/empty-state";
import { FilterSelect } from "@/components/filter-select";
import { SearchInput } from "@/components/search-input";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { useUrlFilters } from "@/hooks/use-url-filters";
import { formatDate, formatMoney, intervalLabel } from "@/lib/format";
import type { Subscription } from "@/lib/types";
import { getSubscriptionRows, type SubscriptionRow } from "@/store/selectors";
import { useStore } from "@/store/useStore";

const statusOptions: { value: Subscription["status"]; label: string }[] = [
  { value: "active", label: "Active" },
  { value: "trialing", label: "Trialing" },
  { value: "past_due", label: "Past due" },
  { value: "canceled", label: "Canceled" },
];

const columns: Column<SubscriptionRow>[] = [
  {
    key: "customer",
    header: "Customer",
    cell: (row) => (
      <div className="flex flex-col">
        <span className="font-medium">{row.customer?.name ?? "Unknown customer"}</span>
        <span className="text-xs text-muted-foreground">{row.customer?.email ?? "-"}</span>
      </div>
    ),
  },
  { key: "plan", header: "Plan", cell: (row) => row.plan?.name ?? "Unknown plan" },
  { key: "status", header: "Status", cell: (row) => <StatusBadge status={row.status} /> },
  {
    key: "nextBilling",
    header: "Next billing",
    // Canceled subscriptions will not bill again.
    cell: (row) => (row.status === "canceled" ? "-" : formatDate(row.nextBillingDate)),
  },
  {
    key: "amount",
    header: "Amount",
    align: "right",
    cell: (row) =>
      row.plan ? `${formatMoney(row.plan.price)}${intervalLabel(row.plan.interval)}` : "-",
  },
];

export function SubscriptionsView() {
  const router = useRouter();
  const filters = useUrlFilters();
  const plans = useStore((state) => state.plans);
  const customers = useStore((state) => state.customers);
  const subscriptions = useStore((state) => state.subscriptions);

  const search = filters.get("q");
  const status = filters.get("status");
  const planId = filters.get("plan");

  const allRows = getSubscriptionRows(subscriptions, customers, plans);
  const needle = search.trim().toLowerCase();
  const rows = allRows.filter(
    (row) =>
      (!status || row.status === status) &&
      (!planId || row.planId === planId) &&
      (!needle ||
        row.customer?.name.toLowerCase().includes(needle) ||
        row.customer?.email.toLowerCase().includes(needle)),
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="sm:w-72">
          <SearchInput
            value={search}
            onChange={(value) => filters.set("q", value)}
            placeholder="Search customer or email"
          />
        </div>
        <FilterSelect
          label="statuses"
          value={status}
          options={statusOptions}
          onChange={(value) => filters.set("status", value)}
        />
        <FilterSelect
          label="plans"
          value={planId}
          options={plans.map((plan) => ({ value: plan.id, label: plan.name }))}
          onChange={(value) => filters.set("plan", value)}
        />
        {filters.hasFilters ? (
          <Button variant="ghost" onClick={filters.clear}>
            Clear filters
          </Button>
        ) : null}
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        Showing {rows.length} of {allRows.length}
      </p>

      {rows.length === 0 ? (
        <EmptyState
          icon={<RiRepeatLine />}
          title="No subscriptions match"
          description="Try a different search or clear the filters."
          action={
            filters.hasFilters ? (
              <Button variant="outline" onClick={filters.clear}>
                Clear filters
              </Button>
            ) : undefined
          }
        />
      ) : (
        <DataTable
          columns={columns}
          rows={rows}
          getRowId={(row) => row.id}
          onRowClick={(row) => router.push(`/subscriptions/${row.id}`)}
        />
      )}
    </div>
  );
}
