"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { formatMoney, intervalLabel } from "@/lib/format";
import type { Plan } from "@/lib/types";

export function ChangePlanDialog({
  open,
  onOpenChange,
  plans,
  currentPlanId,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  plans: Plan[];
  currentPlanId: string;
  onConfirm: (planId: string) => void;
}) {
  const [selected, setSelected] = useState(currentPlanId);
  const activePlans = plans.filter((plan) => plan.active);

  function handleOpenChange(next: boolean) {
    // Start from the current plan each time the dialog opens.
    if (next) setSelected(currentPlanId);
    onOpenChange(next);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Change plan</DialogTitle>
          <DialogDescription>Pick the plan this subscription should move to.</DialogDescription>
        </DialogHeader>
        <RadioGroup value={selected} onValueChange={setSelected}>
          {activePlans.map((plan) => (
            <label
              key={plan.id}
              htmlFor={`plan-${plan.id}`}
              className="flex cursor-pointer items-center gap-3 rounded-2xl border p-3 has-data-[state=checked]:border-primary"
            >
              <RadioGroupItem value={plan.id} id={`plan-${plan.id}`} />
              <span className="flex-1 font-medium">
                {plan.name}
                {plan.id === currentPlanId ? (
                  <span className="ml-2 text-xs font-normal text-muted-foreground">Current</span>
                ) : null}
              </span>
              <span className="text-muted-foreground">
                {formatMoney(plan.price)}
                {intervalLabel(plan.interval)}
              </span>
            </label>
          ))}
        </RadioGroup>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            disabled={selected === currentPlanId}
            onClick={() => {
              onConfirm(selected);
              onOpenChange(false);
            }}
          >
            Confirm
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
