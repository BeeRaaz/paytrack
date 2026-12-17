"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import type { Plan } from "@/lib/types";

export type PlanInput = Omit<Plan, "id">;

type Errors = { name?: string; price?: string };

const textareaClass =
  "min-h-24 w-full rounded-3xl border border-transparent bg-input/50 px-3 py-2 text-sm outline-none transition-[color,box-shadow,background-color] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30";

export function PlanDialog({
  open,
  onOpenChange,
  plan,
  plans,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The plan being edited, or null to create a new one. */
  plan: Plan | null;
  /** All plans, used for the unique-name check. */
  plans: Plan[];
  onSubmit: (input: PlanInput) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{plan ? "Edit plan" : "New plan"}</DialogTitle>
          <DialogDescription>
            {plan
              ? "Changes apply to the plan right away."
              : "Add a plan customers can subscribe to."}
          </DialogDescription>
        </DialogHeader>
        {/* DialogContent unmounts when closed, so the form state starts fresh on every open. */}
        <PlanForm
          plan={plan}
          plans={plans}
          onCancel={() => onOpenChange(false)}
          onSubmit={(input) => {
            onSubmit(input);
            onOpenChange(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}

function PlanForm({
  plan,
  plans,
  onCancel,
  onSubmit,
}: {
  plan: Plan | null;
  plans: Plan[];
  onCancel: () => void;
  onSubmit: (input: PlanInput) => void;
}) {
  const [name, setName] = useState(plan?.name ?? "");
  const [price, setPrice] = useState(plan ? String(plan.price) : "");
  const [interval, setInterval] = useState<Plan["interval"]>(
    plan?.interval ?? "monthly",
  );
  const [features, setFeatures] = useState(plan?.features.join("\n") ?? "");
  const [active, setActive] = useState(plan?.active ?? true);
  const [errors, setErrors] = useState<Errors>({});

  function validate(): Errors {
    const next: Errors = {};
    const trimmed = name.trim();
    if (!trimmed) {
      next.name = "Name is required.";
    } else if (
      plans.some(
        (other) =>
          other.id !== plan?.id &&
          other.name.trim().toLowerCase() === trimmed.toLowerCase(),
      )
    ) {
      next.name = "A plan with this name already exists.";
    }
    // Number("") is 0, so an empty field fails the > 0 check too.
    const amount = Number(price);
    if (!Number.isFinite(amount) || amount <= 0) {
      next.price = "Price must be greater than 0.";
    }
    return next;
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onSubmit({
      name: name.trim(),
      price: Number(price),
      interval,
      // One feature per line; blank lines are dropped.
      features: features
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      active,
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4">
      <div className="grid gap-1.5">
        <label htmlFor="plan-name" className="font-medium">
          Name
        </label>
        <Input
          id="plan-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "plan-name-error" : undefined}
          autoFocus
        />
        {errors.name ? (
          <p id="plan-name-error" className="text-xs text-destructive">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-1.5">
          <label htmlFor="plan-price" className="font-medium">
            Price (USD)
          </label>
          <Input
            id="plan-price"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            aria-invalid={!!errors.price}
            aria-describedby={errors.price ? "plan-price-error" : undefined}
          />
          {errors.price ? (
            <p id="plan-price-error" className="text-xs text-destructive">
              {errors.price}
            </p>
          ) : null}
        </div>
        <div className="grid gap-1.5">
          <label htmlFor="plan-interval" className="font-medium">
            Interval
          </label>
          <Select
            value={interval}
            onValueChange={(value) => setInterval(value as Plan["interval"])}
          >
            <SelectTrigger id="plan-interval" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-1.5">
        <label htmlFor="plan-features" className="font-medium">
          Features
        </label>
        <textarea
          id="plan-features"
          className={textareaClass}
          value={features}
          onChange={(event) => setFeatures(event.target.value)}
          placeholder="One feature per line"
        />
      </div>

      <div className="flex items-center gap-3">
        <Switch id="plan-active" checked={active} onCheckedChange={setActive} />
        <label htmlFor="plan-active" className="font-medium">
          Active
        </label>
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{plan ? "Save changes" : "Create plan"}</Button>
      </DialogFooter>
    </form>
  );
}
