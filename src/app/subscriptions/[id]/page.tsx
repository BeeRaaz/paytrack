import { SubscriptionDetail } from "@/components/subscriptions/subscription-detail";

// In this Next.js version params is a Promise.
export default async function SubscriptionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <SubscriptionDetail id={id} />;
}
