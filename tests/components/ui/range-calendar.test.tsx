import { expect, it, vi } from "vitest"
import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { render } from "@/test/render"
import { RangeCalendar } from "@/components/ui/range-calendar"
import { CalendarDate } from "@internationalized/date"

it("reports both selected range endpoints", async () => {
  const user = userEvent.setup()
  const onChange = vi.fn()
  render(
    <RangeCalendar
      aria-label="Stay"
      defaultFocusedValue={new CalendarDate(2026, 9, 18)}
      onChange={onChange}
    />
  )

  await user.click(screen.getByRole("button", { name: /September 20, 2026/ }))
  await user.click(screen.getByRole("button", { name: /September 23, 2026/ }))

  expect(onChange.mock.lastCall?.[0].start.toString()).toBe("2026-09-20")
  expect(onChange.mock.lastCall?.[0].end.toString()).toBe("2026-09-23")
})
