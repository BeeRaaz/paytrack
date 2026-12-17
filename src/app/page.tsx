import { DashboardOverview } from "@/components/dashboard-overview";
import { PageHeader } from "@/components/page-header";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Dashboard"
        description="Revenue, subscriptions, and payment health."
      />
      <DashboardOverview />
    </div>
  );
}
