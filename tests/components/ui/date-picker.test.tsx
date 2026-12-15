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

  const popover = screen.getByRole("grid").closest(".group\\/popover")
  expect(popover).toHaveClass("min-w-0", "w-fit")
  expect(popover).not.toHaveClass("min-w-(--trigger-width)")
  await user.keyboard("{Escape}")
  await waitFor(() => expect(screen.queryByRole("grid")).not.toBeInTheDocument())
})

it("retains separate dates when reopening a multiple selection calendar", async () => {
  const user = userEvent.setup()
  render(
    <DatePicker
      calendar={{ selectionMode: "multiple", defaultValue: [new CalendarDate(2026, 9, 18)] }}
    >
      <Label>Event dates</Label>
      <DatePickerTrigger />
    </DatePicker>
  )
  await user.click(screen.getByText("2026-09-18"))
  await user.click(await screen.findByText("21"))
  expect(screen.getByRole("grid")).toBeVisible()
  await user.keyboard("{Escape}")
  await user.click(screen.getByText("2026-09-18, 2026-09-21"))
  await user.click(await screen.findByText("18"))
  expect(screen.getByText("2026-09-21")).toBeVisible()
})
