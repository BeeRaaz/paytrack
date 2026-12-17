import { Suspense } from "react";

import { CustomerDetail } from "@/components/customers/customer-detail";
import { Skeleton } from "@/components/ui/skeleton";

// In this Next.js version params is a Promise. Awaiting it is runtime data,
// so it happens inside a Suspense boundary.
async function CustomerContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CustomerDetail id={id} />;
}

export default function CustomerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<Skeleton className="h-64 w-full" />}>
      <CustomerContent params={params} />
    </Suspense>
  );
}
