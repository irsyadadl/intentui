"use client"

import { getLocalTimeZone, today } from "@internationalized/date"
import { useState } from "react"

import { DateRangePicker, DateRangePickerTrigger } from "@/components/ui/date-range-picker"
import { Label } from "@/components/ui/field"
import { Text } from "@/components/ui/text"

export default function DateRangePickerControlledDemo() {
  const now = today(getLocalTimeZone())
  const tomorrowWeek = today(getLocalTimeZone()).add({ days: 12 })

  const [value, setValue] = useState({
    start: now,
    end: tomorrowWeek,
  })

  return (
    <span>
      <DateRangePicker value={value} onChange={(newValue) => setValue(newValue!)}>
        <Label>Event date</Label>
        <DateRangePickerTrigger />
      </DateRangePicker>

      <Text className="mt-6 text-center">
        {value ? `${value.start.toString()} to ${value.end.toString()}` : "-- to --"}
      </Text>
    </span>
  )
}
