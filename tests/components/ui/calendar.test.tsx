import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { Calendar } from "@/components/ui/calendar"
import { CalendarDate } from "@internationalized/date"

it("selects a date and navigates months", async () => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  render(
    <Calendar
      aria-label="Schedule"
      defaultFocusedValue={new CalendarDate(2026, 9, 18)}
      onChange={onChange}
    />
  )

  await user.click(screen.getByRole("button", { name: /September 20, 2026/ }))

  expect(onChange.mock.lastCall?.[0].toString()).toBe("2026-09-20")
  await user.click(
    screen
      .getAllByRole("button", { name: "Next" })
      .find((button) => button.getAttribute("slot") === "next")!
  )
  expect(screen.getByRole("heading")).toHaveTextContent("October 2026")
})
