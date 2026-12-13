import { formatCurrency } from "@/lib/utils";

interface PriceSummaryProps {
  unitPrice: number;
  quantity: number;
  className?: string;
  /** Visual variant: "plain" has a top border, "boxed" is a grey panel. */
  variant?: "plain" | "boxed";
}

export function PriceSummary({ unitPrice, quantity, className, variant = "plain" }: PriceSummaryProps) {
  const subtotal = unitPrice * quantity;
  const boxed = variant === "boxed";

  return (
    <div
      className={[
        "space-y-2",
        boxed ? "rounded-xl bg-gray-50 p-4" : "border-t border-gray-100 pt-4",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">
          {quantity} {quantity === 1 ? "ticket" : "tickets"} × {formatCurrency(unitPrice)}
        </span>
        <span className="font-medium text-gray-700">{formatCurrency(subtotal)}</span>
      </div>
      <div className="flex justify-between border-t border-gray-100 pt-2 text-lg font-bold">
        <span className="text-gray-900">Total</span>
        <span className="text-brand-600">{formatCurrency(subtotal)}</span>
      </div>
    </div>
  );
}
