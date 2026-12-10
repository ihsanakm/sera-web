"use client";

import { MinusIcon, PlusIcon } from "@/components/icons";
import { MAX_QTY } from "@/lib/pricing";
import ui from "./ui.module.css";

export function QtyStepper({
  value,
  onChange,
  label,
  small,
}: {
  value: number;
  onChange: (qty: number) => void;
  /** Product name, so screen readers hear which quantity this is. */
  label: string;
  small?: boolean;
}) {
  return (
    <div
      role="group"
      aria-label={`Quantity of ${label}`}
      className={small ? `${ui.stepper} ${ui.stepperSm}` : ui.stepper}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        <MinusIcon size={small ? 14 : 16} />
      </button>
      <span className={ui.stepperValue} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= MAX_QTY}
        onClick={() => onChange(value + 1)}
      >
        <PlusIcon size={small ? 14 : 16} />
      </button>
    </div>
  );
}
