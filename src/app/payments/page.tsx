import { Suspense } from "react";

import { PageHeader } from "@/components/page-header";
import { PaymentsSkeleton } from "@/components/payments/payments-skeleton";
import { PaymentsView } from "@/components/payments/payments-view";

export default function PaymentsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Payments"
        description="Paid, pending, failed, and refunded charges."
      />
      {/* useUrlFilters reads the query string, so it needs a Suspense boundary. */}
      <Suspense fallback={<PaymentsSkeleton />}>
        <PaymentsView />
      </Suspense>
    </div>
  );
}
