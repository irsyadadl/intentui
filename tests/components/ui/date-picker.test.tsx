import { expect, it } from "vitest"
import { screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { DatePicker, DatePickerTrigger } from "@/components/ui/date-picker"
import { CalendarDate } from "@internationalized/date"
import { Label } from "@/components/ui/field"

it("opens its calendar and dismisses with Escape", async () => {
  const user = userEvent.setup()
  render(
    <DatePicker defaultValue={new CalendarDate(2026, 9, 18)}>
      <Label>Schedule</Label>
      <DatePickerTrigger />
    </DatePicker>
  )

  await user.click(screen.getByRole("button", { name: /calendar/i }))

  expect(screen.getByRole("grid")).toBeInTheDocument()
  await user.keyboard("{Escape}")
  await waitFor(() => expect(screen.queryByRole("grid")).not.toBeInTheDocument())
})
