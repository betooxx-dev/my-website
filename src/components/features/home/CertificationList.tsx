"use client";

import { Children, type ReactNode, useRef, useState } from "react";

const MOBILE_LIMIT = 5;

interface CertificationListProps {
  children: ReactNode;
  moreLabel: string;
}

/** Below `sm` it shows the first five items until the visitor asks for the rest. */
export default function CertificationList({
  children,
  moreLabel,
}: CertificationListProps) {
  const [expanded, setExpanded] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const items = Children.toArray(children);

  const expand = () => {
    setExpanded(true);
    // The button goes away, so hand the keyboard focus to the first new item.
    requestAnimationFrame(() => {
      listRef.current?.children[MOBILE_LIMIT]
        ?.querySelector("a")
        ?.focus({ preventScroll: true });
    });
  };

  return (
    <>
      <ul
        ref={listRef}
        className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((item, index) => (
          <li
            // biome-ignore lint/suspicious/noArrayIndexKey: the list is static and never reorders
            key={index}
            className={`border-t border-border ${
              index >= MOBILE_LIMIT && !expanded
                ? "max-sm:hidden [@media(scripting:none)]:block"
                : ""
            }`}
          >
            {item}
          </li>
        ))}
      </ul>
      {items.length > MOBILE_LIMIT && !expanded && (
        <button
          type="button"
          onClick={expand}
          className="mt-4 min-h-12 w-full rounded-2xl border border-border px-6 text-sm font-medium text-foreground transition-colors hover:border-primary/50 focus:outline-none focus:ring-2 focus:ring-ring/50 sm:hidden [@media(scripting:none)]:hidden"
        >
          {moreLabel}
        </button>
      )}
    </>
  );
}
