"use client"

import { CalendarCell, CalendarGrid, CalendarGridBody } from "react-aria-components/Calendar"
import {
  type DateValue,
  RangeCalendar as RangeCalendarPrimitive,
  type RangeCalendarProps as RangeCalendarPrimitiveProps,
} from "react-aria-components/RangeCalendar"
import { twJoin, cn } from "cn"
import { CalendarGridHeader, CalendarHeader } from "./calendar"

export interface RangeCalendarProps<T extends DateValue> extends RangeCalendarPrimitiveProps<T> {
  captionLayout?: "label" | "dropdown"
  headerFormat?: Intl.DateTimeFormatOptions
  numberOfMonths?: number
}
export function RangeCalendar<T extends DateValue>({
  numberOfMonths,
  captionLayout = "dropdown",
  ...props
}: RangeCalendarProps<T>) {
  return (
    <RangeCalendarPrimitive
      data-slot="calendar"
      visibleDuration={{ months: numberOfMonths || 1 }}
      {...props}
    >
      <CalendarHeader captionLayout={captionLayout} />
      <div className="flex snap-x items-start justify-stretch gap-6 overflow-auto sm:gap-4">
        {Array.from({ length: numberOfMonths ?? 1 }).map((_, index) => {
          const id = index + 1
          return (
            <CalendarGrid
              key={index}
              offset={id >= 2 ? { months: id - 1 } : undefined}
              className="[&_td]:border-collapse [&_td]:px-0 [&_td]:py-0.5"
            >
              <CalendarGridHeader />
              <CalendarGridBody className="snap-start">
                {(date) => (
                  <CalendarCell
                    date={date}
                    className={({ isToday }) =>
                      twJoin(
                        "shrink-0 [--cell-foreground:var(--color-primary-subtle-foreground)] [--cell:var(--color-primary-subtle)]",
                        "group/calendar-cell selection-start:rounded-s-lg data-outside-month:text-muted-foreground relative size-11 cursor-default leading-[2.286rem] outline-hidden data-selection-end:rounded-e-lg sm:size-9 sm:text-sm",
                        "selected:bg-(--cell) selected:text-(--cell-foreground)",
                        "selected:after:bg-primary-foreground focus-visible:after:bg-primary-foreground",
                        "invalid:selected:bg-danger-subtle",
                        "[td:first-child_&]:rounded-s-lg [td:last-child_&]:rounded-e-lg",
                        "forced-colors:selected:bg-[Highlight] forced-colors:selected:text-[HighlightText] forced-colors:invalid:selected:bg-[Mark]",
                        isToday &&
                          "after:bg-primary selected:after:bg-primary-foreground after:pointer-events-none after:absolute after:bottom-1 after:left-1/2 after:z-10 after:size-0.75 after:-translate-x-1/2 after:rounded-full"
                      )
                    }
                  >
                    {({
                      formattedDate,
                      isSelected,
                      isSelectionStart,
                      isSelectionEnd,
                      isDisabled,
                    }) => (
                      <span
                        className={cn(
                          "flex size-full items-center justify-center rounded-lg tabular-nums forced-color-adjust-none",
                          isSelected && (isSelectionStart || isSelectionEnd)
                            ? "bg-primary text-primary-foreground group-invalid/calendar-cell:bg-danger group-invalid/calendar-cell:text-danger-foreground forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:group-invalid/calendar-cell:bg-[Mark]"
                            : isSelected
                              ? [
                                  // hover
                                  "group-hover/calendar-cell:bg-primary/15",
                                  // pressed
                                  "group-pressed/calendar-cell:bg-(--cell)",
                                  // invalid
                                  "group-invalid/calendar-cell:text-danger-subtle-foreground group-invalid/calendar-cell:group-hover/calendar-cell:bg-danger/15 group-invalid/calendar-cell:group-pressed/calendar-cell:bg-danger/30",
                                  // forced-colors
                                  "forced-colors:text-[HighlightText] forced-colors:group-pressed/calendar-cell:bg-[Highlight] forced-colors:group-hover/calendar-cell:bg-[Highlight] forced-colors:group-invalid/calendar-cell:group-pressed/calendar-cell:bg-[Mark] forced-colors:group-invalid:group-hover/calendar-cell:bg-[Mark]",
                                ]
                              : "group-hover/calendar-cell:bg-secondary-foreground/15 group-pressed/calendar-cell:bg-secondary-foreground/20 forced-colors:group-pressed/calendar-cell:bg-[Highlight]",
                          isDisabled && "opacity-50 forced-colors:text-[GrayText]"
                        )}
                      >
                        {formattedDate}
                      </span>
                    )}
                  </CalendarCell>
                )}
              </CalendarGridBody>
            </CalendarGrid>
          )
        })}
      </div>
    </RangeCalendarPrimitive>
  )
}
