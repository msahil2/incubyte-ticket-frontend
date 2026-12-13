"use client";

import { Minus, Plus } from "lucide-react";
import { cn, clamp, MAX_TICKETS_PER_BOOKING } from "@/lib/utils";

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: "md" | "lg";
  label?: string;
  disabled?: boolean;
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = MAX_TICKETS_PER_BOOKING,
  size = "md",
  label = "Number of tickets",
  disabled = false,
}: QuantityStepperProps) {
  const set = (next: number) => onChange(clamp(Number.isNaN(next) ? min : next, min, max));
  const large = size === "lg";

  const buttonClass = cn(
    "flex items-center justify-center text-gray-600 transition-all",
    large
      ? "h-12 w-12 rounded-xl border-2 border-gray-200 hover:border-brand-500 hover:text-brand-600"
      : "h-10 w-10 rounded-xl border border-gray-200 hover:bg-gray-50",
  );

  return (
    <div className={cn("flex items-center", large ? "justify-center gap-4" : "gap-3")}>
      <button type="button" aria-label="Decrease quantity" className={buttonClass} onClick={() => set(value - 1)} disabled={disabled || value <= min}>
        <Minus className="h-5 w-5" />
      </button>
      <input
        type="number"
        aria-label={label}
        value={value}
        min={min}
        max={max}
        disabled={disabled}
        onChange={(e) => set(parseInt(e.target.value, 10))}
        className={cn(
          "text-center focus:border-brand-500",
          large
            ? "h-12 w-20 rounded-xl border-2 border-gray-200 text-xl font-bold"
            : "h-10 w-16 rounded-xl border border-gray-200 text-sm font-semibold",
        )}
      />
      <button type="button" aria-label="Increase quantity" className={buttonClass} onClick={() => set(value + 1)} disabled={disabled || value >= max}>
        <Plus className="h-5 w-5" />
      </button>
    </div>
  );
}
