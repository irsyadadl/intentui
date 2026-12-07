"use client"

import { Calendar } from "@/components/ui/calendar"
import { Text } from "@/components/ui/text"
import { parseDate, getLocalTimeZone } from "@internationalized/date"
import { useDateFormatter } from "react-aria/useDateFormatter"
import { useState } from "react"

export default function CalendarControlledExample() {
  let [date, setDate] = useState(parseDate("2020-02-03"))
  let formatter = useDateFormatter({ dateStyle: "full" })
  return (
    <div>
      <Calendar value={date} onChange={setDate} aria-label="Event date" />

      <Text className="mt-6 text-center">{formatter.format(date.toDate(getLocalTimeZone()))}</Text>
    </div>
  )
}
