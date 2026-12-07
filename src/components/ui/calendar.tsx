"use client"

import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid"
import {
  CalendarCell,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHeader as CalendarGridHeaderPrimitive,
  CalendarHeaderCell,
  CalendarMonthPicker,
  Calendar as CalendarPrimitive,
  type CalendarProps as CalendarPrimitiveProps,
  CalendarYearPicker,
  type DateValue,
  type CalendarSelectionMode,
} from "react-aria-components/Calendar"
import { Heading } from "react-aria-components/Heading"
import { useLocale } from "react-aria-components/I18nProvider"
import { cn } from "cn"
import { Button } from "./button"
import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger } from "./select"

export interface CalendarProps<
  T extends DateValue,
  M extends CalendarSelectionMode = "single",
> extends CalendarPrimitiveProps<T, M> {
  captionLayout?: "label" | "dropdown"
  headerFormat?: Intl.DateTimeFormatOptions
}

export function Calendar<T extends DateValue, M extends CalendarSelectionMode = "single">({
  captionLayout,
  headerFormat,
  ...props
}: CalendarProps<T, M>) {
  return (
    <CalendarPrimitive data-slot="calendar" {...props}>
      <CalendarHeader {...{ captionLayout, headerFormat }} />
      <CalendarGrid>
        <CalendarGridHeader />
        <CalendarGridBody>
          {(date) => (
            <CalendarCell
              date={date}
              className={({ isSelected, isToday, isDisabled }) =>
                cn(
                  "relative flex size-11 cursor-default items-center justify-center rounded-lg text-foreground tabular-nums outline-hidden hover:bg-secondary-foreground/15 sm:size-9 sm:text-sm/6 forced-colors:text-[ButtonText] forced-colors:outline-0",
                  isSelected &&
                    "bg-primary pressed:bg-primary text-primary-foreground hover:bg-primary/90 data-invalid:bg-danger data-invalid:text-danger-foreground forced-colors:bg-[Highlight] forced-colors:text-[Highlight] forced-colors:data-invalid:bg-[Mark]",
                  isDisabled && "text-muted-foreground forced-colors:text-[GrayText]",
                  isToday &&
                    "after:pointer-events-none after:absolute after:bottom-1 after:left-1/2 after:z-10 after:size-0.75 after:-translate-x-1/2 after:rounded-full after:bg-primary selected:after:bg-primary-foreground focus-visible:after:bg-primary-foreground"
                )
              }
            />
          )}
        </CalendarGridBody>
      </CalendarGrid>
    </CalendarPrimitive>
  )
}

export interface CalendarHeaderProps extends React.ComponentProps<"header"> {
  captionLayout?: "label" | "dropdown"
  headerFormat?: Intl.DateTimeFormatOptions
}
export function CalendarHeader({
  className,
  captionLayout = "dropdown",
  headerFormat,
  ...props
}: CalendarHeaderProps) {
  const { direction } = useLocale()
  return (
    <header
      data-slot="calendar-header"
      className={cn("flex w-full justify-between gap-1.5 ps-1.5 pe-1 pt-1 pb-5 sm:pb-4", className)}
      {...props}
    >
      {captionLayout === "label" ? (
        <Heading />
      ) : (
        <div className="flex items-center gap-1.5">
          <CalendarMonthPicker format={headerFormat?.month}>
            {({ items, ...props }) => (
              <Select {...props}>
                <SelectTrigger />
                <SelectContent items={items}>
                  {(item) => (
                    <SelectItem textValue={item.formatted}>
                      <SelectLabel>{item.formatted}</SelectLabel>
                    </SelectItem>
                  )}
                </SelectContent>
              </Select>
            )}
          </CalendarMonthPicker>
          <CalendarYearPicker format={headerFormat}>
            {({ items, ...props }) => (
              <Select {...props}>
                <SelectTrigger />
                <SelectContent items={items}>
                  {(item) => (
                    <SelectItem textValue={item.formatted}>
                      <SelectLabel>{item.formatted}</SelectLabel>
                    </SelectItem>
                  )}
                </SelectContent>
              </Select>
            )}
          </CalendarYearPicker>
          <Heading className="sr-only" />
        </div>
      )}
      <div className="flex items-center gap-1">
        <Button
          size="sq-sm"
          className="**:[svg]:text-foreground size-8 sm:size-7"
          isCircle
          intent="plain"
          slot="previous"
        >
          {direction === "rtl" ? <ChevronRightIcon /> : <ChevronLeftIcon />}
        </Button>
        <Button
          size="sq-sm"
          className="**:[svg]:text-foreground size-8 sm:size-7"
          isCircle
          intent="plain"
          slot="next"
        >
          {direction === "rtl" ? <ChevronLeftIcon /> : <ChevronRightIcon />}
        </Button>
      </div>
    </header>
  )
}

export function CalendarGridHeader() {
  return (
    <CalendarGridHeaderPrimitive>
      {(day) => (
        <CalendarHeaderCell className="text-muted-foreground pb-2 text-center text-sm/6 font-semibold sm:px-0 sm:py-0.5 lg:text-xs">
          {day}
        </CalendarHeaderCell>
      )}
    </CalendarGridHeaderPrimitive>
  )
}
