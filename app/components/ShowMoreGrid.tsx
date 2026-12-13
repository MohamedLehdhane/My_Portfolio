"use client";

import { Children, useId, useState } from "react";
import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

const INITIAL_VISIBLE_COUNT = 3;

export default function ShowMoreGrid({
  children,
  itemLabel,
  className,
}: {
  children: ReactNode;
  itemLabel: string;
  className: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const gridId = useId();
  const items = Children.toArray(children);

  return (
    <>
      <div id={gridId} className={className}>
        {items.map((item, index) => (
          <div
            key={index}
            className={index >= INITIAL_VISIBLE_COUNT && !expanded ? "hidden h-full md:block" : "h-full"}
          >
            {item}
          </div>
        ))}
      </div>

      {items.length > INITIAL_VISIBLE_COUNT && !expanded && (
        <div className="mt-6 flex justify-center md:hidden">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={gridId}
            onClick={() => setExpanded(true)}
            className="button-secondary min-h-12 gap-2 px-6 active:scale-[0.98]"
          >
            Show More {itemLabel}
            <ChevronDown aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      )}
    </>
  );
}
