import { calculatePricing, cn, formatCurrency } from "@/lib/utils";

interface PriceSummaryProps {
  unitPrice: number;
  quantity: number;
  className?: string;
  /** Visual variant: "plain" has a top border, "boxed" is a grey panel. */
  variant?: "plain" | "boxed";
}

export function PriceSummary({ unitPrice, quantity, className, variant = "plain" }: PriceSummaryProps) {
  const { subtotal, fee, total } = calculatePricing(unitPrice, quantity);
  const boxed = variant === "boxed";

  return (
    <div
      className={cn(
        "space-y-2",
        boxed ? "rounded-xl bg-gray-50 p-4" : "border-t border-gray-100 pt-4",
        className,
      )}
    >
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">
          {quantity} × {formatCurrency(unitPrice)}
        </span>
        <span className="font-medium text-gray-700">{formatCurrency(subtotal)}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Service fee</span>
        <span className="font-medium text-gray-700">{formatCurrency(fee)}</span>
      </div>
      <div className={cn("flex justify-between border-t pt-2 text-lg font-bold", boxed ? "border-gray-200" : "border-gray-100")}>
        <span className="text-gray-900">Total</span>
        <span className="text-brand-600">{formatCurrency(total)}</span>
      </div>
    </div>
  );
}
