import type { ReactNode } from "react";
import { COVER_CLASSES, CATEGORIES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { EventItem } from "@/types/event";

interface EventCoverProps {
  event: Pick<EventItem, "id" | "category">;
  className?: string;
  iconClassName?: string;
  grayscale?: boolean;
  hideIcon?: boolean;
  children?: ReactNode;
}

const COVERS = Object.values(COVER_CLASSES) as string[];

/**
 * EventItem has no `cover` field, so pick a gradient deterministically from
 * the event id. The same event always gets the same cover.
 */
function coverFor(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return COVERS[hash % COVERS.length];
}

/** Gradient cover with the category icon centred. Overlays go in children. */
export function EventCover({
  event,
  className,
  iconClassName = "h-16 w-16 text-white/40",
  grayscale,
  hideIcon,
  children,
}: EventCoverProps) {
  const Icon = CATEGORIES[event.category].icon;
  return (
    <div
      className={cn(
        "relative flex items-center justify-center",
        coverFor(event.id),
        grayscale && "grayscale",
        className,
      )}
    >
      {!hideIcon && <Icon className={iconClassName} aria-hidden="true" />}
      {children}
    </div>
  );
}