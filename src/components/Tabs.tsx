"use client";

import { useId, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type Option<T> = { id: T; label: string; icon?: LucideIcon; count?: number };

export function Tabs<T extends string>({ label, options, value, onChange, children }: {
  label: string;
  options: readonly Option<T>[];
  value: T;
  onChange: (value: T) => void;
  children: ReactNode;
}) {
  const id = useId();
  const tabId = (key: string) => `${id}-${key}`;
  return (
    <>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={(event) => {
          const i = options.findIndex((option) => option.id === value);
          const n = options.length;
          let next;
          switch (event.key) {
            case "ArrowRight": next = (i + 1) % n; break;
            case "ArrowLeft": next = (i - 1 + n) % n; break;
            case "Home": next = 0; break;
            case "End": next = n - 1; break;
            default: return;
          }
          event.preventDefault();
          onChange(options[next].id);
          event.currentTarget.querySelectorAll("button")[next]?.focus();
        }}
      >
        {options.map(({ id: key, label, icon: Icon, count }) => (
          <button
            key={key}
            id={tabId(key)}
            type="button"
            role="tab"
            aria-selected={key === value}
            aria-controls={`${id}-panel`}
            tabIndex={key === value ? 0 : -1}
            onClick={() => onChange(key)}
          >
            {Icon && <Icon size={16} />}
            {label}
            {count !== undefined && <span>{count}</span>}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={tabId(value)} tabIndex={0}>
        {children}
      </div>
    </>
  );
}
