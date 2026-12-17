import { RiRepeatLine } from "@remixicon/react";

import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";

export default function SubscriptionsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Subscriptions"
        description="Active, trialing, past due, and canceled subscriptions."
      />
      <EmptyState
        icon={<RiRepeatLine />}
        title="No subscription list yet"
        description="Subscription rows will show customer, plan, status, and the next billing date."
      />
    </div>
  );
}
