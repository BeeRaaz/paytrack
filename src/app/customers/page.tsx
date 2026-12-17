import { RiGroupLine } from "@remixicon/react";

import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";

export default function CustomersPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Customers"
        description="People and companies billed through Paytrack."
      />
      <EmptyState
        icon={<RiGroupLine />}
        title="No customer list yet"
        description="Customer rows will show name, email, and payment method."
      />
    </div>
  );
}
