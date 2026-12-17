import { RiPriceTag3Line } from "@remixicon/react";

import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";

export default function PlansPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Plans"
        description="Prices and features customers can subscribe to."
      />
      <EmptyState
        icon={<RiPriceTag3Line />}
        title="No plan list yet"
        description="Plan rows will show price, interval, and whether the plan is active."
      />
    </div>
  );
}
