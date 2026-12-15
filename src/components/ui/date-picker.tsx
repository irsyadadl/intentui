"use client"

import { CalendarDaysIcon } from "@heroicons/react/24/outline"
import { Button as PrimitiveButton } from "react-aria-components/Button"
import {
  DatePicker as DatePickerPrimitive,
  type DatePickerProps as DatePickerPrimitiveProps,
  type DateValue,
} from "react-aria-components/DatePicker"
import { type GroupProps } from "react-aria-components/Group"
import { Popover, type PopoverProps } from "@/components/ui/popover"
import { DateInput } from "@/components/ui/date-field"
import { fieldStyles } from "@/components/ui/field"
import { InputGroup } from "@/components/ui/input"
import { useIsMobile } from "@/hooks/use-mobile"
import { cx } from "@/lib/primitive"
import { Calendar } from "./calendar"
import { Dialog } from "./dialog"

export interface DatePickerProps<T extends DateValue> extends DatePickerPrimitiveProps<T> {
  popover?: Omit<PopoverProps, "children">
  calendar?: React.ComponentProps<typeof Calendar>
}

export function DatePicker<T extends DateValue>({
  className,
  children,
  popover,
  calendar,
  ...props
}: DatePickerProps<T>) {
  const isMobile = useIsMobile()

  return (
    <DatePickerPrimitive
      data-slot="control"
      className={cx(fieldStyles({ className: "group" }), className)}
      {...props}
    >
      {(values) => (
        <>
          {typeof children === "function" ? children(values) : children}
          {isMobile ? (
            <Dialog aria-label="Date picker" closeButton={false}>
              <div className="flex justify-center p-6">
                <Calendar {...calendar} />
              </div>
            </Dialog>
          ) : (
            <Popover
              placement={popover?.placement ?? "bottom"}
              {...popover}
              className={cx("min-w-0 w-fit *:data-[slot=popover-inner]:p-2", popover?.className)}
            >
              <Calendar {...calendar} />
            </Popover>
          )}
        </>
      )}
    </DatePickerPrimitive>
  )
}

export function DatePickerTrigger({ className, ...props }: GroupProps) {
  return (
    <InputGroup className={cx("min-w-40 *:data-[slot=control]:w-full", className)} {...props}>
      <DateInput />
      <PrimitiveButton
        data-slot="date-picker-trigger"
        className="touch-target pressed:text-foreground text-muted-foreground hover:text-foreground focus-visible:text-foreground grid place-content-center px-[calc(--spacing(3.5)-1px)] py-[calc(--spacing(2.5)-1px)] outline-hidden *:size-5 sm:px-[calc(--spacing(3)-1px)] sm:py-[calc(--spacing(1.5)-1px)] sm:*:size-4"
      >
        <CalendarDaysIcon />
      </PrimitiveButton>
    </InputGroup>
  )
}
