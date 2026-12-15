"use client"

import { DatePicker, DatePickerTrigger } from "@/components/ui/date-picker"
import { Label } from "@/components/ui/field"

export default function DatePickerMultipleExample() {
  return (
    <DatePicker calendar={{ selectionMode: "multiple" }}>
      <Label>Event dates</Label>
      <DatePickerTrigger />
    </DatePicker>
  )
}
