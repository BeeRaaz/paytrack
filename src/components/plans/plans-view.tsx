"use client";

import { useState } from "react";
import { RiAddLine, RiPriceTag3Line } from "@remixicon/react";

import { DataTable, type Column } from "@/components/data-table";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { PlanDialog, type PlanInput } from "@/components/plans/plan-dialog";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { formatMoney, intervalLabel } from "@/lib/format";
import type { Plan } from "@/lib/types";
import { getSubscriberCounts } from "@/store/selectors";
import { useStore } from "@/store/useStore";

// Ids look like "plan_pro_yearly". A numeric suffix keeps them unique.
function makePlanId(name: string, plans: Plan[]): string {
  const base = `plan_${name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "new"}`;
  let id = base;
  for (let n = 2; plans.some((plan) => plan.id === id); n++) id = `${base}_${n}`;
  return id;
}

export function PlansView() {
  const plans = useStore((state) => state.plans);
  const subscriptions = useStore((state) => state.subscriptions);
  const createPlan = useStore((state) => state.createPlan);
  const updatePlan = useStore((state) => state.updatePlan);
  const togglePlanActive = useStore((state) => state.togglePlanActive);

  const [dialogOpen, setDialogOpen] = useState(false);
  // null means "create"; a plan means "edit".
  const [editing, setEditing] = useState<Plan | null>(null);

  const subscriberCounts = getSubscriberCounts(subscriptions);

  function openCreate() {
    setEditing(null);
    setDialogOpen(true);
  }

  function openEdit(plan: Plan) {
    setEditing(plan);
    setDialogOpen(true);
  }

  function handleSubmit(input: PlanInput) {
    if (editing) {
      updatePlan(editing.id, input);
    } else {
      createPlan({ id: makePlanId(input.name, plans), ...input });
    }
  }

  const columns: Column<Plan>[] = [
    {
      key: "plan",
      header: "Plan",
      cell: (plan) => (
        <div>
          <div className="font-medium">{plan.name}</div>
          {plan.features.length > 0 ? (
            <div className="text-xs text-muted-foreground">
              {plan.features.slice(0, 2).join(" · ")}
            </div>
          ) : null}
        </div>
      ),
    },
    {
      key: "price",
      header: "Price",
      cell: (plan) => (
        <>
          {formatMoney(plan.price)}
          <span className="text-muted-foreground">{intervalLabel(plan.interval)}</span>
        </>
      ),
    },
    {
      key: "subscribers",
      header: "Subscribers",
      align: "right",
      cell: (plan) => subscriberCounts[plan.id] ?? 0,
    },
    {
      key: "active",
      header: "Active",
      cell: (plan) => (
        <Switch
          checked={plan.active}
          onCheckedChange={() => togglePlanActive(plan.id)}
          aria-label={`${plan.name} active`}
        />
      ),
    },
    {
      key: "actions",
      header: <span className="sr-only">Actions</span>,
      align: "right",
      cell: (plan) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => openEdit(plan)}
          aria-label={`Edit ${plan.name}`}
        >
          Edit
        </Button>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Plans"
        description="Prices and features customers can subscribe to."
        actions={
          <Button onClick={openCreate}>
            <RiAddLine />
            New plan
          </Button>
        }
      />

      {plans.length === 0 ? (
        <EmptyState
          icon={<RiPriceTag3Line />}
          title="No plans yet"
          description="Create a plan so customers can subscribe."
          action={<Button onClick={openCreate}>New plan</Button>}
        />
      ) : (
        <DataTable columns={columns} rows={plans} getRowId={(plan) => plan.id} />
      )}

      <PlanDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        plan={editing}
        plans={plans}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
