"use client";

import { Container } from "@/components/ui/Container";
import { Select } from "@/components/ui/Field";
import { CATEGORIES, CATEGORY_KEYS, PRICE_OPTIONS, SORT_OPTIONS, type PriceValue, type SortValue } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { EventCategory } from "@/types/event";

interface EventFiltersProps {
  category: EventCategory | "all";
  sort: SortValue;
  price: PriceValue;
  onCategoryChange: (value: EventCategory | "all") => void;
  onSortChange: (value: SortValue) => void;
  onPriceChange: (value: PriceValue) => void;
}

export function EventFilters({ category, sort, price, onCategoryChange, onSortChange, onPriceChange }: EventFiltersProps) {
  const pills: { key: EventCategory | "all"; label: string }[] = [
    { key: "all", label: "All Events" },
    ...CATEGORY_KEYS.map((key) => ({ key, label: `${CATEGORIES[key].emoji} ${CATEGORIES[key].pluralLabel}` })),
  ];

  return (
    <Container className="relative z-10 -mt-6">
      <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-lg sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-1 flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
            {pills.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                onClick={() => onCategoryChange(key)}
                aria-pressed={category === key}
                className={cn(
                  "rounded-xl px-4 py-2 text-sm font-medium transition-all",
                  category === key
                    ? "bg-brand-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-brand-50 hover:text-brand-600",
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Select aria-label="Sort events" value={sort} onChange={(e) => onSortChange(e.target.value as SortValue)}>
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </Select>
            <Select aria-label="Filter by price" value={price} onChange={(e) => onPriceChange(e.target.value as PriceValue)}>
              {PRICE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </Select>
          </div>
        </div>
      </div>
    </Container>
  );
}
