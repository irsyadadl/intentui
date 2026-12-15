"use client"

import { getLocalTimeZone, today } from "@internationalized/date"
import { createContext, useContext, useState } from "react"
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
import { Calendar, type CalendarProps } from "./calendar"
import { Dialog } from "./dialog"

const MultipleDates = createContext<readonly (DateValue | null)[] | null>(null)

export interface DatePickerProps<T extends DateValue> extends DatePickerPrimitiveProps<T> {
  popover?: Omit<PopoverProps, "children">
  calendar?:
    | CalendarProps<DateValue>
    | (CalendarProps<DateValue, "multiple"> & { selectionMode: "multiple" })
}

export function DatePicker<T extends DateValue>({
  className,
  children,
  popover,
  calendar,
  ...props
}: DatePickerProps<T>) {
  const isMobile = useIsMobile()
  const multiple = calendar?.selectionMode === "multiple" ? calendar : null
  const [selection, setSelection] = useState(() => multiple?.defaultValue ?? [])
  const dates = multiple?.value ?? selection
  // The picker context supplies a scalar value and onChange. Keep array selection independent.
  const calendarView =
    calendar?.selectionMode === "multiple" ? (
      <Calendar
        autoFocus
        defaultFocusedValue={dates[0] ?? props.placeholderValue ?? today(getLocalTimeZone())}
        minValue={props.minValue}
        maxValue={props.maxValue}
        isReadOnly={props.isReadOnly}
        isDisabled={props.isDisabled}
        isDateUnavailable={props.isDateUnavailable}
        firstDayOfWeek={props.firstDayOfWeek}
        {...calendar}
        slot={null}
        defaultValue={undefined}
        value={dates}
        onChange={(next) => {
          setSelection(next)
          calendar.onChange?.(next)
        }}
      />
    ) : (
      <Calendar {...calendar} />
    )

  return (
    <DatePickerPrimitive
      data-slot="control"
      className={cx(fieldStyles({ className: "group" }), className)}
      {...props}
    >
      {(values) => (
        <>
          <MultipleDates.Provider value={multiple ? dates : null}>
            {typeof children === "function" ? children(values) : children}
          </MultipleDates.Provider>
          {isMobile ? (
            <Dialog aria-label="Date picker" closeButton={false}>
              <div className="flex justify-center p-6">{calendarView}</div>
            </Dialog>
          ) : (
            <Popover
              placement={popover?.placement ?? "bottom"}
              {...popover}
              className={cx("min-w-0 w-fit *:data-[slot=popover-inner]:p-2", popover?.className)}
            >
              {calendarView}
            </Popover>
          )}
        </>
      )}
    </DatePickerPrimitive>
  )
}

export function DatePickerTrigger({ className, ...props }: GroupProps) {
  const dates = useContext(MultipleDates)
  if (dates) {
    const summary = dates
      .filter((date) => date != null)
      .map((date) => date.toString())
      .join(", ")
    return (
      <InputGroup className={cx("min-w-40", className)} {...props}>
        <PrimitiveButton
          data-slot="date-picker-trigger"
          className="flex w-full items-center justify-between gap-2 px-3 py-2 text-start outline-hidden sm:py-1.5 sm:text-sm/6"
        >
          <span className="truncate" title={summary}>
            {summary || "Select dates"}
          </span>
          <CalendarDaysIcon className="size-4 shrink-0 text-muted-foreground" />
        </PrimitiveButton>
      </InputGroup>
    )
  }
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
