import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import "./sample.css";

export function SampleWindow({ icon: Icon, title, className = "", children }: {
  icon: LucideIcon;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={`sample-window ${className}`} aria-label={`${title} example`}>
      <div className="sample-bar">
        <span className="tm-dots" aria-hidden><i /><i /><i /></span>
        <h3><Icon size={17} />{title}</h3>
        <span>Sample</span>
      </div>
      <div className="sample-body">{children}</div>
    </section>
  );
}

export function Choices<T extends string>({ label, options, value, onChange }: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (option: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="sample-choices">
      {options.map((option) => (
        <button key={option} aria-pressed={value === option} onClick={() => onChange(option)}>
          {option}
        </button>
      ))}
    </div>
  );
}
