"use client";

import Link from "next/link";
import {
  RiArrowDownLine,
  RiArrowUpLine,
  RiBankCardLine,
} from "@remixicon/react";

import { DataTable, type Column } from "@/components/data-table";
import { EmptyState } from "@/components/empty-state";
import { FilterSelect } from "@/components/filter-select";
import { SearchInput } from "@/components/search-input";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { useUrlFilters } from "@/hooks/use-url-filters";
import { formatDate, formatMoney } from "@/lib/format";
import type { Payment } from "@/lib/types";
import { getPaymentRows, type PaymentRow } from "@/store/selectors";
import { useStore } from "@/store/useStore";

const statusOptions: { value: Payment["status"]; label: string }[] = [
  { value: "paid", label: "Paid" },
  { value: "pending", label: "Pending" },
  { value: "failed", label: "Failed" },
  { value: "refunded", label: "Refunded" },
];

export function PaymentsView() {
  const filters = useUrlFilters();
  const payments = useStore((state) => state.payments);
  const customers = useStore((state) => state.customers);
  const subscriptions = useStore((state) => state.subscriptions);
  const plans = useStore((state) => state.plans);
  const retryPayment = useStore((state) => state.retryPayment);

  const search = filters.get("q");
  const status = filters.get("status");
  // Newest first is the default, so only "oldest" is written to the URL.
  const oldestFirst = filters.get("sort") === "oldest";

  const allRows = getPaymentRows(payments, customers, subscriptions, plans);
  const needle = search.trim().toLowerCase();
  const rows = allRows
    .filter(
      (row) =>
        (!status || row.status === status) &&
        (!needle || row.customer?.name.toLowerCase().includes(needle)),
    )
    .sort((a, b) =>
      oldestFirst ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date),
    );

  const SortIcon = oldestFirst ? RiArrowUpLine : RiArrowDownLine;

  const columns: Column<PaymentRow>[] = [
    {
      key: "date",
      header: (
        <Button
          variant="ghost"
          size="sm"
          className="-ml-2.5"
          onClick={() => filters.set("sort", oldestFirst ? "" : "oldest")}
          aria-label={`Date, sorted ${oldestFirst ? "oldest" : "newest"} first. Click to reverse.`}
        >
          Date
          <SortIcon />
        </Button>
      ),
      cell: (row) => formatDate(row.date),
    },
    {
      key: "customer",
      header: "Customer",
      cell: (row) =>
        row.customer ? (
          <Link
            href={`/customers/${row.customer.id}`}
            className="font-medium hover:underline"
          >
            {row.customer.name}
          </Link>
        ) : (
          "Unknown customer"
        ),
    },
    { key: "plan", header: "Plan", cell: (row) => row.plan?.name ?? "Unknown plan" },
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
            variant="outline"
            size="sm"
            onClick={() => retryPayment(row.id)}
            aria-label={`Retry payment of ${formatMoney(row.amount)} from ${formatDate(row.date)}`}
          >
            Retry payment
          </Button>
        ) : null,
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="sm:w-72">
          <SearchInput
            value={search}
            onChange={(value) => filters.set("q", value)}
            placeholder="Search customer"
          />
        </div>
        <FilterSelect
          label="statuses"
          value={status}
          options={statusOptions}
          onChange={(value) => filters.set("status", value)}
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
          icon={<RiBankCardLine />}
          title="No payments match"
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
        <DataTable columns={columns} rows={rows} getRowId={(row) => row.id} />
      )}
    </div>
  );
}
