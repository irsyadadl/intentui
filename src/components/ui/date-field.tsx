"use client"

import {
  DateField as DateFieldPrimitive,
  type DateFieldProps,
} from "react-aria-components/DateField"
import type { DateInputProps, DateValue } from "react-aria-components/DatePicker"
import { DateInput as DateInputPrimitive, DateSegment } from "react-aria-components/DatePicker"
import { cx } from "@/lib/primitive"
import { fieldStyles } from "./field"

export function DateField<T extends DateValue>({ className, ...props }: DateFieldProps<T>) {
  return (
    <DateFieldPrimitive
      {...props}
      data-slot="control"
      className={cx(fieldStyles({ className: "w-fit" }), className)}
    />
  )
}

export function DateInput({ className, ...props }: Omit<DateInputProps, "children">) {
  return (
    <span data-slot="control" className="relative block">
      <DateInputPrimitive
        className={cx(
          "relative block appearance-none rounded-lg bg-(--control-background,transparent) px-[calc(--spacing(3.5)-1px)] py-[calc(--spacing(2.5)-1px)] sm:px-[calc(--spacing(3)-1px)] sm:py-[calc(--spacing(1.5)-1px)]",
          "text-foreground placeholder:text-muted-foreground text-base/6 sm:text-sm/6",
          "border-input enabled:hover:border-muted-foreground/30 border",
          "focus-within:border-ring/80 focus-within:bg-primary-subtle/5 focus-within:ring-ring/20 focus-within:hover:border-ring focus-within:ring-3 focus-within:outline-hidden",
          "group-open:border-ring/80 group-open:bg-primary-subtle/5 group-open:ring-ring/20 group-open:enabled:hover:border-ring group-open:ring-3 group-open:outline-hidden",
          "invalid:border-danger-subtle-foreground/80 invalid:bg-danger-subtle/5 focus-within:invalid:border-danger-subtle-foreground/80 focus-within:invalid:bg-danger-subtle/5 focus-within:invalid:ring-danger-subtle-foreground/20 focus-within:invalid:hover:border-danger-subtle-foreground/80 invalid:enabled:hover:border-danger-subtle-foreground/80",
          "in-disabled:bg-muted disabled:bg-muted forced-colors:disabled:text-[GrayText] forced-colors:in-disabled:text-[GrayText]",
          "dark:scheme-dark",
          className
        )}
        {...props}
      >
        {(segment) => (
          <DateSegment
            segment={segment}
            className="type-literal:px-0 text-foreground data-placeholder:not-data-focused:text-muted-foreground focus:bg-primary-subtle focus:text-primary-subtle-foreground focus:data-invalid:bg-danger-subtle focus:data-invalid:text-danger-subtle-foreground in-disabled:bg-muted disabled:bg-muted inline shrink-0 rounded px-1 py-0.5 tracking-wider caret-transparent outline-0 forced-color-adjust-none sm:text-sm forced-colors:text-[ButtonText] forced-colors:focus:bg-[Highlight] forced-colors:focus:text-[HighlightText] forced-colors:disabled:text-[GrayText]"
          />
        )}
      </DateInputPrimitive>
    </span>
  )
}
