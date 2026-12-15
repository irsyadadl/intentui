"use client"

import { CalendarDateRangeIcon } from "@heroicons/react/24/outline"
import { Button as PrimitiveButton } from "react-aria-components/Button"
import { type DateValue } from "react-aria-components/DatePicker"
import {
  DateRangePicker as DateRangePickerPrimitive,
  type DateRangePickerProps as DateRangePickerPrimitiveProps,
} from "react-aria-components/DateRangePicker"
import { Popover, type PopoverProps } from "@/components/ui/popover"
import { twJoin } from "cn"
import { DateInput as PrimitiveDateInput } from "@/components/ui/date-field"
import { InputGroup } from "@/components/ui/input"
import { cx } from "@/lib/primitive"
import { fieldStyles } from "./field"
import { useIsMobile } from "@/hooks/use-mobile"
import { Dialog } from "@/components/ui/dialog"
import { RangeCalendar } from "@/components/ui/range-calendar"

export interface DateRangePickerProps<
  T extends DateValue,
> extends DateRangePickerPrimitiveProps<T> {
  popover?: Omit<PopoverProps, "children">
  rangeCalendar?: React.ComponentProps<typeof RangeCalendar>
}

export function DateRangePicker<T extends DateValue>({
  className,
  popover,
  children,
  rangeCalendar,
  ...props
}: DateRangePickerProps<T>) {
  const isMobile = useIsMobile()

  return (
    <DateRangePickerPrimitive
      data-slot="control"
      className={cx(fieldStyles({ className: "group/date-range-picker" }), className)}
      {...props}
    >
      {(values) => (
        <>
          {typeof children === "function" ? children(values) : children}
          {isMobile ? (
            <Dialog aria-label="Date picker" closeButton={false}>
              <div
                className={twJoin(
                  "flex  overflow-auto p-6",
                  (rangeCalendar?.numberOfMonths ?? 1) > 1 ? "justify-start" : "justify-center"
                )}
              >
                <RangeCalendar {...rangeCalendar} />
              </div>
            </Dialog>
          ) : (
            <Popover
              placement={popover?.placement ?? "bottom"}
              className={twJoin(
                "min-w-0 w-fit *:data-[slot=popover-inner]:p-2",
                (rangeCalendar?.numberOfMonths ?? 1) > 1 ? "max-w-150" : "max-w-xs"
              )}
            >
              <RangeCalendar {...rangeCalendar} />
            </Popover>
          )}
        </>
      )}
    </DateRangePickerPrimitive>
  )
}

export function DateRangePickerTrigger({
  className,
  ...props
}: React.ComponentProps<typeof InputGroup>) {
  return (
    <InputGroup
      className={cx(
        "flex w-fit items-center overflow-hidden rounded-lg pe-6",
        "border-input hover:enabled:border-muted-foreground/30 border",
        "group-open/date-range-picker:border-ring/80 group-open/date-range-picker:bg-primary-subtle/5 group-open/date-range-picker:ring-ring/20 group-open/date-range-picker:hover:border-ring group-open/date-range-picker:ring-3 group-open/date-range-picker:outline-hidden",
        "focus-within:border-ring/80 focus-within:bg-primary-subtle/5 focus-within:ring-ring/20 focus-within:enabled:hover:border-ring focus-within:ring-3 focus-within:outline-hidden",
        "invalid:border-danger-subtle-foreground/80 invalid:bg-danger-subtle/5 focus-within:invalid:border-danger-subtle-foreground/80 focus-within:invalid:bg-danger-subtle/5 focus-within:invalid:ring-danger-subtle-foreground/20 invalid:hover:border-danger-subtle-foreground/80 focus-within:invalid:hover:border-danger-subtle-foreground/80",
        "disabled:bg-muted",
        className
      )}
      {...props}
    >
      <DateInput slot="start" />
      <span
        aria-hidden="true"
        className="bg-foreground group-disabled/date-range-picker:text-opacity-50 pointer-events-none z-10 -mx-3 block h-0.5 w-2 shrink-0 self-center rounded-full sm:-mx-2 forced-colors:text-[ButtonText] forced-colors:group-disabled/date-range-picker:text-[GrayText]"
      />
      <DateInput slot="end" />
      <PrimitiveButton
        data-slot="date-picker-trigger"
        className="touch-target focus-visible:text-foreground pressed:text-foreground text-muted-foreground hover:text-foreground focus-visible:text-foreground grid place-content-center px-[calc(--spacing(3.5)-1px)] py-[calc(--spacing(2.5)-1px)] outline-hidden *:-me-px *:-mt-0.5 *:size-5 sm:px-[calc(--spacing(3)-1px)] sm:py-[calc(--spacing(1.5)-1px)] sm:*:size-4"
      >
        <CalendarDateRangeIcon />
      </PrimitiveButton>
    </InputGroup>
  )
}

export function DateInput({
  className,
  ...props
}: React.ComponentProps<typeof PrimitiveDateInput>) {
  return (
    <PrimitiveDateInput
      className={cx("rounded-none border-none whitespace-nowrap focus-within:ring-0", className)}
      {...props}
    />
  )
}
