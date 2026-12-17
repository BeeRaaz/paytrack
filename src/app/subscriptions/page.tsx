import { Suspense } from "react";

import { PageHeader } from "@/components/page-header";
import { SubscriptionsSkeleton } from "@/components/subscriptions/subscriptions-skeleton";
import { SubscriptionsView } from "@/components/subscriptions/subscriptions-view";

export default function SubscriptionsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Subscriptions"
        description="Active, trialing, past due, and canceled subscriptions."
      />
      {/* useUrlFilters reads the query string, so it needs a Suspense boundary. */}
      <Suspense fallback={<SubscriptionsSkeleton />}>
        <SubscriptionsView />
      </Suspense>
    </div>
  );
}
