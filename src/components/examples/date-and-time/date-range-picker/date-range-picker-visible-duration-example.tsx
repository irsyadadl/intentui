"use client"

import { DateRangePicker, DateRangePickerTrigger } from "@/components/ui/date-range-picker"
import { Label } from "@/components/ui/field"

export default function DateRangePickerVisibleDurationDemo() {
  return (
    <DateRangePicker
      rangeCalendar={{
        numberOfMonths: 2,
      }}
    >
      <Label>Event date</Label>
      <DateRangePickerTrigger />
    </DateRangePicker>
  )
}
