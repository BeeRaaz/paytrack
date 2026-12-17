import { Suspense } from "react";

import { CustomersSkeleton } from "@/components/customers/customers-skeleton";
import { CustomersView } from "@/components/customers/customers-view";
import { PageHeader } from "@/components/page-header";

export default function CustomersPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Customers"
        description="People and companies billed through Paytrack."
      />
      {/* useUrlFilters reads the query string, so it needs a Suspense boundary. */}
      <Suspense fallback={<CustomersSkeleton />}>
        <CustomersView />
      </Suspense>
    </div>
  );
}
