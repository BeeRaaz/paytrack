"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { RiGroupLine } from "@remixicon/react";

import { DataTable, type Column } from "@/components/data-table";
import { EmptyState } from "@/components/empty-state";
import { SearchInput } from "@/components/search-input";
import { Button } from "@/components/ui/button";
import { useUrlFilters } from "@/hooks/use-url-filters";
import { formatDate, formatMoney } from "@/lib/format";
import type { Customer } from "@/lib/types";
import { getPaymentsByCustomer, getTotalPaid } from "@/store/selectors";
import { useStore } from "@/store/useStore";

type CustomerRow = Customer & { activeCount: number; totalPaid: number };

export function CustomersView() {
  const router = useRouter();
  const filters = useUrlFilters();
  const customers = useStore((state) => state.customers);
  const subscriptions = useStore((state) => state.subscriptions);
  const payments = useStore((state) => state.payments);

  const search = filters.get("q");
  const needle = search.trim().toLowerCase();

  const allRows: CustomerRow[] = customers.map((customer) => ({
    ...customer,
    activeCount: subscriptions.filter(
      (s) => s.customerId === customer.id && s.status === "active",
    ).length,
    totalPaid: getTotalPaid(getPaymentsByCustomer(payments, customer.id)),
  }));
  const rows = allRows.filter(
    (row) =>
      !needle ||
      row.name.toLowerCase().includes(needle) ||
      row.email.toLowerCase().includes(needle),
  );

  const columns: Column<CustomerRow>[] = [
    {
      key: "customer",
      header: "Customer",
      cell: (row) => (
        <div className="flex flex-col">
          <Link href={`/customers/${row.id}`} className="font-medium hover:underline">
            {row.name}
          </Link>
          <span className="text-xs text-muted-foreground">{row.email}</span>
        </div>
      ),
    },
    { key: "method", header: "Payment method", cell: (row) => row.paymentMethod },
    {
      key: "active",
      header: "Active subscriptions",
      align: "right",
      cell: (row) => row.activeCount,
    },
    {
      key: "paid",
      header: "Total paid",
      align: "right",
      cell: (row) => formatMoney(row.totalPaid),
    },
    { key: "since", header: "Customer since", cell: (row) => formatDate(row.createdAt) },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="sm:w-72">
          <SearchInput
            value={search}
            onChange={(value) => filters.set("q", value)}
            placeholder="Search name or email"
          />
        </div>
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
          icon={<RiGroupLine />}
          title="No customers match"
          description="Try a different search."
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
          onRowClick={(row) => router.push(`/customers/${row.id}`)}
        />
      )}
    </div>
  );
}
