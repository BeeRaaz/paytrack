import { Suspense } from "react";

import { SubscriptionDetail } from "@/components/subscriptions/subscription-detail";
import { Skeleton } from "@/components/ui/skeleton";

// In this Next.js version params is a Promise. Awaiting it is runtime data,
// so it happens inside a Suspense boundary.
async function SubscriptionContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <SubscriptionDetail id={id} />;
}

export default function SubscriptionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<Skeleton className="h-64 w-full" />}>
      <SubscriptionContent params={params} />
    </Suspense>
  );
}
