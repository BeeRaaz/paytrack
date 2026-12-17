import { RiBankCardLine } from "@remixicon/react";

import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";

export default function PaymentsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Payments"
        description="Paid, pending, failed, and refunded charges."
      />
      <EmptyState
        icon={<RiBankCardLine />}
        title="No payment list yet"
        description="Payment rows will show amount, status, and date."
      />
    </div>
  );
}
